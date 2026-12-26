#!/usr/bin/env node
// The new-owner end-to-end test.
//
//   node tests/new-owner.e2e.mjs            or: npm run test:e2e
//
// Why it exists: the kit's other tests each look at one tool. None of them
// walks the road a brand-new owner walks, and that road is the one that
// quietly breaks when a design's sample text moves, a skill changes a step,
// or the checker learns a new rule. So this does the journey for two invented
// businesses, in a throwaway folder, with no accounts and no network (npx
// fetching html-validate is the one exception):
//
//   1 fresh copy of the kit      6 html-validate on site/
//   2 start (own git history)    7 the checker refuses what it should
//   3 discover (the brief)       8 preview in a real browser, two widths
//   4 build (fill a design)      9 commit the build
//   5 review (the checker)      10 update-kit, against a local fake upstream
//
// What it does not do: touch this repository, use the real GitHub or
// Cloudflare, or judge how a page looks. Screenshots are kept so a person can.
//
// Flags: --fixture <slug> (repeatable), --out <dir>, --keep,
//        --skip-html-validate, --strict-warnings, --help
// Exit:  0 passed, 1 a test failed, 2 this machine cannot run it.

import crypto from "node:crypto";
import fs from "node:fs";
import http from "node:http";
import os from "node:os";
import path from "node:path";
import process from "node:process";
import { spawnSync } from "node:child_process";
import { fileURLToPath, pathToFileURL } from "node:url";

const REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const FIXTURES = path.join(REPO, "tests", "fixtures", "new-owner");
const NODE = process.execPath;
// Git for Windows understands /dev/null but rejects Node's \\.\nul path.
const EMPTY_CONFIG = process.platform === "win32" ? "/dev/null" : os.devNull;

// A synthetic identity that only ever lives in the throwaway folders.
const IDENTITY = { name: "Kit E2E", email: "e2e@kit-test.localdomain" };
const GIT_ENV = {
  ...process.env,
  GIT_CONFIG_GLOBAL: EMPTY_CONFIG,
  GIT_CONFIG_SYSTEM: EMPTY_CONFIG,
  GIT_TERMINAL_PROMPT: "0",
  GIT_AUTHOR_NAME: IDENTITY.name,
  GIT_AUTHOR_EMAIL: IDENTITY.email,
  GIT_COMMITTER_NAME: IDENTITY.name,
  GIT_COMMITTER_EMAIL: IDENTITY.email,
};
for (const k of ["GIT_DIR", "GIT_WORK_TREE", "GIT_INDEX_FILE"]) delete GIT_ENV[k];

// ---------------------------------------------------------------------------
// Arguments
// ---------------------------------------------------------------------------

const USAGE = `New-owner end-to-end test for the Directive Website Kit

  node tests/new-owner.e2e.mjs [flags]       or: npm run test:e2e

  --fixture <slug>        run only this fixture (repeatable). Default: all of
                          them, from tests/fixtures/new-owner/
  --out <dir>             keep the screenshots here (default: inside the
                          temp folder, which is removed at the end)
  --keep                  keep the temp folder and print where it is
  --skip-html-validate    skip step 6 (it needs the network once, for npx).
                          E2E_SKIP_HTML_VALIDATE=1 does the same
  --strict-warnings       fail on a checker warning the fixture does not list
                          in allowedWarnings (default: list them, do not fail)
  --help                  this text

Exit codes: 0 passed, 1 a test failed, 2 this machine cannot run it.
`;

const parseArgs = (argv) => {
  const o = { fixtures: [], out: null, keep: false, skipValidate: process.env.E2E_SKIP_HTML_VALIDATE === "1", strictWarnings: false, help: false };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--help" || a === "-h") o.help = true;
    else if (a === "--keep") o.keep = true;
    else if (a === "--skip-html-validate") o.skipValidate = true;
    else if (a === "--strict-warnings") o.strictWarnings = true;
    else if (a === "--fixture" || a === "--out") {
      const v = argv[++i];
      if (!v || v.startsWith("--")) usageError(`${a} needs a value`);
      if (a === "--fixture") o.fixtures.push(v);
      else o.out = path.resolve(v);
    } else usageError(`unknown flag ${a}`);
  }
  return o;
};

const usageError = (msg) => {
  console.error(`${msg}\n\n${USAGE}`);
  process.exit(2);
};

// ---------------------------------------------------------------------------
// Small helpers
// ---------------------------------------------------------------------------

const readText = (f) => fs.readFileSync(f, "utf8");
const writeText = (f, s) => {
  fs.mkdirSync(path.dirname(f), { recursive: true });
  fs.writeFileSync(f, s); // UTF-8, no byte-order mark
};
const exists = (f) => fs.existsSync(f);

/** The last lines of some output, trimmed, for a failure message. */
const tail = (text, lines = 18, chars = 1800) => {
  const t = String(text || "").trim().split(/\r?\n/).slice(-lines).join("\n");
  return t.length > chars ? `...${t.slice(-chars)}` : t;
};

/** The checker's own list of blockers, from its human output, or the tail if there is none. */
const blockersOf = (out) => {
  const i = out.search(/\n\s*\d+ BLOCKERS?\b/);
  return i === -1 ? tail(out, 25, 2500) : tail(out.slice(i), 30, 2500);
};

/** Run a child process in `cwd` and wait. Never throws. */
const run = (cmd, args, { cwd, env = process.env, timeout = 240000 } = {}) => {
  const r = spawnSync(cmd, args, { cwd, env, encoding: "utf8", maxBuffer: 64 * 1024 * 1024, timeout, windowsHide: true });
  const out = `${r.stdout || ""}${r.stderr || ""}`;
  return { code: r.status ?? (r.error ? 127 : 1), stdout: r.stdout || "", stderr: r.stderr || "", out, error: r.error };
};

const git = (cwd, ...args) => run("git", ["-c", "commit.gpgsign=false", ...args], { cwd, env: GIT_ENV });
const node = (cwd, ...args) => run(NODE, args, { cwd, env: GIT_ENV });

const sha = (buf) => crypto.createHash("sha256").update(buf).digest("hex");

/** Every file under `dir` (relative, forward slashes), sorted. */
const walk = (dir, base = dir) => {
  const out = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...walk(p, base));
    else out.push(path.relative(base, p).split(path.sep).join("/"));
  }
  return out.sort();
};

const hashTree = (root, rels) => Object.fromEntries(rels.map((r) => [r, sha(fs.readFileSync(path.join(root, r)))]));

const NAMED_ENTITIES = { amp: "&", lt: "<", gt: ">", quot: '"' };
// One pass, so "&amp;lt;" becomes "&lt;" and is never decoded a second time.
const decodeEntities = (s) =>
  s.replace(/&(?:#(\d+)|#[xX]([0-9a-fA-F]+)|(amp|lt|gt|quot));/g, (_, dec, hex, name) =>
    dec !== undefined
      ? String.fromCodePoint(Number(dec))
      : hex !== undefined
        ? String.fromCodePoint(parseInt(hex, 16))
        : NAMED_ENTITIES[name],
  );

const escapeRegExp = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const squash = (s) => s.replace(/\s+/g, " ").trim();

const pngSize = (buf) => {
  const sig = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
  if (buf.length < 24 || !buf.subarray(0, 8).equals(sig)) return null;
  return { w: buf.readUInt32BE(16), h: buf.readUInt32BE(20) };
};

// ---------------------------------------------------------------------------
// Fixtures
// ---------------------------------------------------------------------------

const loadFixtures = (wanted) => {
  const all = fs
    .readdirSync(FIXTURES, { withFileTypes: true })
    .filter((e) => e.isDirectory() && exists(path.join(FIXTURES, e.name, "fixture.json")))
    .map((e) => e.name)
    .sort();
  for (const w of wanted) if (!all.includes(w)) usageError(`no fixture called "${w}". Fixtures here: ${all.join(", ") || "none"}`);
  return (wanted.length ? wanted : all).map((slug) => {
    const fx = JSON.parse(readText(path.join(FIXTURES, slug, "fixture.json")));
    const need = ["design", "approach", "accent", "business", "title", "h1", "h1404", "brief", "neverPublish", "replacements", "sample"];
    const missing = need.filter((k) => !(k in fx));
    if (missing.length) usageError(`fixture ${slug} is missing: ${missing.join(", ")}`);
    if (fx.slug !== slug) usageError(`fixture folder ${slug} says slug "${fx.slug}"`);
    return fx;
  });
};

// ---------------------------------------------------------------------------
// Step 1: a fresh copy of the kit
// ---------------------------------------------------------------------------

/** The kit as this checkout has it: tracked files plus anything new, minus what git ignores. */
const kitFiles = () => {
  const r = run("git", ["ls-files", "-z", "--cached", "--others", "--exclude-standard"], { cwd: REPO, env: GIT_ENV });
  if (r.code !== 0) throw new Error(`could not list the kit's files with git: ${tail(r.out)}`);
  return r.stdout.split("\0").filter((f) => f && exists(path.join(REPO, f)));
};

const copyKit = (dest, files) => {
  for (const rel of files) {
    const to = path.join(dest, rel);
    fs.mkdirSync(path.dirname(to), { recursive: true });
    fs.copyFileSync(path.join(REPO, rel), to);
  }
  // node_modules is a real folder of links back to this checkout's, so the
  // copy's own .gitignore line (node_modules/) is what keeps it out of git.
  const nm = path.join(dest, "node_modules");
  fs.mkdirSync(nm);
  for (const e of fs.readdirSync(path.join(REPO, "node_modules"))) {
    const source = path.join(REPO, "node_modules", e);
    const target = path.join(nm, e);
    if (process.platform !== "win32") fs.symlinkSync(source, target);
    else if (fs.statSync(source).isDirectory()) fs.symlinkSync(source, target, "junction");
    else fs.copyFileSync(source, target);
  }
};

// ---------------------------------------------------------------------------
// Steps 3 and 4: the brief, PROGRESS.md and filling the design
// ---------------------------------------------------------------------------

const setLine = (md, key, value) => {
  const re = new RegExp(`^${key}:.*$`, "m");
  if (!re.test(md)) throw new Error(`PROGRESS.md has no "${key}:" line any more`);
  return md.replace(re, `${key}: ${value}`);
};

const tick = (md, n) => {
  const re = new RegExp(`^- \\[ \\] ${n}\\.`, "m");
  if (!re.test(md)) throw new Error(`PROGRESS.md has no unticked step ${n} any more`);
  return md.replace(re, `- [x] ${n}.`);
};

/** The kit's own brief.md with each heading's placeholder comment replaced by the fixture's words. */
const fillBrief = (md, fx) => {
  const b = fx.brief;
  const body = {
    "Business name": fx.business,
    "One-line promise": b.promise,
    "Who it's for": b.whoFor,
    "The problem": b.problem,
    Services: b.services,
    "How it works": b.how,
    Proof: b.proof,
    About: b.about,
    "Primary action": b.primaryAction,
    Contact: b.contact,
    Brand: b.brand,
    "Existing website": b.existing,
    Closures: b.closures,
    "Never publish": `${b.neverPublishKinds}. The real values are in content/never-publish.local.md.`,
    Decisions: [
      `- Template: ${fx.design}`,
      `- Approach: ${fx.approach}`,
      `- Accent: ${fx.accent} (${fx.accentSource || "from the fixture"})`,
      `- Primary action: ${b.primaryAction}`,
    ].join("\n"),
  };
  const parts = md.split(/^(?=## )/m);
  const seen = new Set();
  const out = parts.map((part) => {
    const m = /^## (.+)\n/.exec(part);
    if (!m || !(m[1].trim() in body)) return part;
    seen.add(m[1].trim());
    return `## ${m[1].trim()}\n${body[m[1].trim()]}\n\n`;
  });
  const lost = Object.keys(body).filter((h) => !seen.has(h));
  if (lost.length) throw new Error(`the kit's content/brief.md no longer has the heading(s): ${lost.map((h) => `"## ${h}"`).join(", ")}. Update the heading list in fillBrief() in tests/new-owner.e2e.mjs`);
  return out.join("");
};

const TEXT_FILE = /\.(html|css|svg|txt|json|webmanifest)$/i;

/** Text files under site/ as [relative path, text]. */
const siteTexts = (site) => walk(site).filter((r) => TEXT_FILE.test(r)).map((r) => [r, readText(path.join(site, r))]);

const initial = (name) => (name.match(/[A-Za-z]/) || ["K"])[0].toUpperCase();

const favicon = (fx, inkHex) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" role="img" aria-label="${fx.business}">\n` +
  `  <rect width="32" height="32" fill="${fx.accent}"/>\n` +
  `  <text x="16" y="23.5" text-anchor="middle" font-family="Georgia, serif" font-size="21" font-weight="700" fill="${inkHex}">${initial(fx.business)}</text>\n` +
  `</svg>\n`;

/** Build section 3 of the build skill, and "Filling a template" in templates/README.md, in order. */
const fillDesign = (owner, fx) => {
  const design = path.join(owner, "templates", fx.design);
  const site = path.join(owner, "site");
  if (!exists(design)) throw new Error(`design ${fx.design} is not in templates/`);
  if (fx.approach !== "fill") throw new Error(`approach "${fx.approach}" is not supported by this runner yet; only "fill" is`);
  if (fx.dropSamplePage === false) throw new Error("keeping the design's sample second page is not supported by this runner yet");

  // 1. Copy the design's files, its fonts with their licence text, and robots.txt.
  const wanted = ["index.html", "styles.css", "favicon.svg", "apple-touch-icon.png", "404.html"];
  for (const f of fs.readdirSync(design)) if (/\.(woff2?|ttf|otf)$/i.test(f) || /OFL.*\.txt$/i.test(f)) wanted.push(f);
  for (const f of wanted) if (exists(path.join(design, f))) fs.copyFileSync(path.join(design, f), path.join(site, f));
  if (exists(path.join(design, "images"))) fs.cpSync(path.join(design, "images"), path.join(site, "images"), { recursive: true });
  writeText(path.join(site, "robots.txt"), "User-agent: *\nAllow: /\n");
  fs.rmSync(path.join(site, ".gitkeep"), { force: true });

  // ...and the one nav item that points at the sample page, which is not copied.
  for (const f of ["index.html", "404.html"]) {
    const p = path.join(site, f);
    const before = readText(p);
    const after = before.replace(/[ \t]*<a [^>]*\bdata-sample-page\b[^>]*>[^<]*<\/a>[ \t]*\r?\n?/, "");
    if (after === before) throw new Error(`design ${fx.design} no longer has a data-sample-page nav item in ${f}, which the fill step removes. Update templates/README.md step 1 or this runner`);
    writeText(p, after);
  }

  // 2. Replace every sample string. A string that matches nothing is a stale fixture.
  const files = walk(site).filter((r) => /\.(html|css)$/.test(r)).map((r) => path.join(site, r));
  const texts = new Map(files.map((f) => [f, readText(f)]));
  const stale = [];
  for (const [from, to] of fx.replacements) {
    let hits = 0;
    for (const [f, t] of texts) {
      const n = t.split(from).length - 1;
      if (n) {
        hits += n;
        texts.set(f, t.split(from).join(to));
      }
    }
    if (!hits) stale.push(`fixture is stale: design ${fx.design} no longer contains ${JSON.stringify(from)}`);
  }
  for (const [f, t] of texts) writeText(f, t);
  if (stale.length) throw new Error(`${stale.join("\n")}\nUpdate "replacements" in tests/fixtures/new-owner/${fx.slug}/fixture.json to match the design's new sample text (see templates/${fx.design}/README.md, "Replace these").`);

  // 3. Drop the optional sections the brief skips, with their nav links; keep the rest.
  for (const id of fx.dropSections || []) {
    for (const f of ["index.html", "404.html"]) {
      const p = path.join(site, f);
      let t = readText(p);
      if (f === "index.html") {
        const section = new RegExp(`[ \\t]*<section id="${id}"[^>]*\\bdata-optional\\b[^>]*>[\\s\\S]*?</section>[ \\t]*\\r?\\n(?:[ \\t]*\\r?\\n)?`);
        if (!section.test(t)) throw new Error(`design ${fx.design} has no data-optional section "${id}" in index.html any more. Update dropSections in the fixture`);
        t = t.replace(section, "");
      }
      t = t.replace(new RegExp(`[ \\t]*<a href="/?#${id}"[^>]*>[^<]*</a>[ \\t]*\\r?\\n?`), "");
      writeText(p, t);
    }
  }
  const index = path.join(site, "index.html");
  writeText(index, readText(index).replace(/ data-optional(?==|\s|>)/g, ""));

  // 4. The accent.
  const cssPath = path.join(site, "styles.css");
  let css = readText(cssPath);
  const accent = /(--accent:\s*)#[0-9a-fA-F]{3,8}/;
  if (!accent.test(css)) throw new Error(`design ${fx.design}'s styles.css has no "--accent: #hex" token any more`);
  css = css.replace(accent, `$1${fx.accent}`);
  writeText(cssPath, css);
  const ink = /--accent-ink:\s*(#[0-9a-fA-F]{3,8})/.exec(css)?.[1] || "#ffffff";

  // 6. The favicon in the accent, then the card and the icon drawn from the finished page.
  writeText(path.join(site, "favicon.svg"), favicon(fx, ink));
  return { ink };
};

// ---------------------------------------------------------------------------
// Step 7: the checker, JSON
// ---------------------------------------------------------------------------

const checkJson = (owner, ...extra) => {
  const r = node(owner, "tools/check.mjs", "--json", ...extra);
  let data = null;
  try {
    data = JSON.parse(r.stdout);
  } catch {
    /* handled by the caller through data === null */
  }
  return { ...r, data };
};

const blockerIds = (data) => (data?.checks || []).filter((c) => c.status === "block").map((c) => c.id);

// ---------------------------------------------------------------------------
// Step 8: a tiny static server, like a real host
// ---------------------------------------------------------------------------

const MIME = { ".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8", ".svg": "image/svg+xml", ".png": "image/png", ".woff2": "font/woff2", ".txt": "text/plain; charset=utf-8", ".xml": "application/xml", ".json": "application/json" };

/** Serve `dir` on 127.0.0.1 and a port the OS picks. Unknown paths get 404.html with a 404. */
const serveSite = async (dir) => {
  const root = path.resolve(dir);
  const server = http.createServer((req, res) => {
    let rel;
    try {
      rel = decodeURIComponent(new URL(req.url, "http://x").pathname);
    } catch {
      rel = "/\0";
    }
    const target = path.resolve(root, `.${rel}`);
    const inside = !rel.includes("\0") && (target === root || target.startsWith(root + path.sep));
    const send = (status, file) => {
      const body = fs.readFileSync(file);
      res.writeHead(status, { "content-type": MIME[path.extname(file)] || "application/octet-stream", "content-length": body.length });
      res.end(req.method === "HEAD" ? undefined : body);
    };
    if (inside && exists(target) && fs.statSync(target).isDirectory()) {
      if (!rel.endsWith("/")) {
        res.writeHead(301, { location: `${rel}/` });
        return res.end();
      }
      const idx = path.join(target, "index.html");
      if (exists(idx)) return send(200, idx);
    } else if (inside && exists(target)) return send(200, target);
    const nf = path.join(root, "404.html");
    if (exists(nf)) return send(404, nf);
    res.writeHead(404, { "content-type": "text/plain" });
    res.end("not found");
  });
  await new Promise((resolve, reject) => {
    server.once("error", reject);
    server.listen(0, "127.0.0.1", resolve);
  });
  const origin = `http://127.0.0.1:${server.address().port}`;
  return { origin, close: () => new Promise((r) => server.close(r)) };
};

const VIEWPORTS = [
  { w: 1280, h: 800, mobile: false },
  { w: 375, h: 812, mobile: true },
];

/** The sideways-scroll detector: how many pixels wider than the window the page is. */
const overflowOf = (page) => page.evaluate(() => Math.max(document.documentElement.scrollWidth, document.body.scrollWidth) - window.innerWidth);

const newViewport = (browser, v) => browser.newContext({ viewport: { width: v.w, height: v.h }, isMobile: v.mobile, hasTouch: v.mobile, deviceScaleFactor: 1 });

// ---------------------------------------------------------------------------
// One fixture, start to finish
// ---------------------------------------------------------------------------

const runFixture = async (fx, opts, shared) => {
  const rec = { slug: fx.slug, steps: [], failures: [], notes: [], shots: [], warnings: [] };
  const root = fs.mkdtempSync(path.join(os.tmpdir(), `kit-e2e-${fx.slug}-`));
  const owner = path.join(root, "owner");
  const upstream = path.join(root, "upstream");
  const shotDir = opts.out || path.join(root, "shots");
  rec.root = root;
  rec.shotDir = shotDir;
  let aborted = null;

  const step = async (name, fn, { prereq = false } = {}) => {
    if (aborted) {
      rec.steps.push({ name, status: "SKIP", ms: 0 });
      return;
    }
    const t0 = performance.now();
    const fails = [];
    const t = {
      ok: (cond, msg) => {
        if (!cond) fails.push(msg);
        return Boolean(cond);
      },
      fail: (msg) => fails.push(msg),
      note: (msg) => rec.notes.push(`${name}: ${msg}`),
      skip: (why) => {
        t.skipped = why;
      },
    };
    process.stdout.write(`  ${name} ... `);
    try {
      await fn(t);
    } catch (e) {
      fails.push(String(e?.message || e));
    }
    const ms = Math.round(performance.now() - t0);
    const status = fails.length ? "FAIL" : t.skipped ? "SKIP" : "PASS";
    rec.steps.push({ name, status, ms, why: t.skipped });
    console.log(`${status.toLowerCase()} (${ms} ms)${t.skipped ? ` - ${t.skipped}` : ""}`);
    for (const f of fails) {
      rec.failures.push(`[${fx.slug}] ${name}: ${f}`);
      console.log(`      ${f.split("\n").join("\n      ")}`);
    }
    if (fails.length && prereq) {
      aborted = name;
      console.log(`  "${name}" is a prerequisite, so the rest of ${fx.slug} is skipped.`);
    }
  };

  const gitOk = (t, label, r) => t.ok(r.code === 0, `${label} failed:\n${tail(r.out)}`);
  let kitVersion = "0.0.0";

  console.log(`\n== ${fx.slug} (${fx.design}) ==`);
  try {
    await step(
      "1 fresh copy",
      (t) => {
        if (!exists(path.join(REPO, "node_modules"))) throw new Error('node_modules is missing here. Run "npm install" first.');
        fs.mkdirSync(owner);
        const files = kitFiles();
        copyKit(owner, files);
        kitVersion = /(\d+\.\d+\.\d+)/.exec(readText(path.join(owner, "KIT-VERSION")))?.[1] || kitVersion;
        t.ok(!exists(path.join(owner, ".git")), "the copy should not carry a .git folder");
        t.ok(exists(path.join(owner, "tools", "check.mjs")) && exists(path.join(owner, "templates", fx.design, "index.html")), "the copy is missing tools/check.mjs or the design folder");
        t.ok(fs.lstatSync(path.join(owner, "node_modules")).isDirectory() && !fs.lstatSync(path.join(owner, "node_modules")).isSymbolicLink(), "node_modules in the copy should be a real folder of links");
        rec.kitFiles = files;
      },
      { prereq: true },
    );

    await step(
      "2 start",
      (t) => {
        // The start skill: a fresh history so the owner starts with none of the kit's.
        gitOk(t, "git init", git(owner, "init", "-b", "main"));
        writeText(path.join(owner, ".env"), "E2E_NOT_A_SECRET=1\n");
        writeText(path.join(owner, "content", "never-publish.local.md"), `# Never publish: the real values\n\n${fx.neverPublish.map((v) => `- ${v}`).join("\n")}\n`);
        gitOk(t, "git add -A", git(owner, "add", "-A"));
        gitOk(t, "git commit", git(owner, "commit", "-m", "Start from the Directive Website Kit"));
        t.ok(git(owner, "rev-list", "--count", "HEAD").stdout.trim() === "1", "there should be exactly one commit");
        const who = new Set(git(owner, "log", "--format=%an <%ae>|%cn <%ce>").stdout.trim().split(/[|\n]/).filter(Boolean));
        t.ok(who.size === 1 && who.has(`${IDENTITY.name} <${IDENTITY.email}>`), `the only author and committer should be ${IDENTITY.email}, got: ${[...who].join("; ")}`);
        t.ok(git(owner, "symbolic-ref", "--short", "HEAD").stdout.trim() === "main", "the branch should be main");
        const tracked = git(owner, "ls-files").stdout.split("\n");
        t.ok(!tracked.some((f) => f.startsWith("node_modules/")), "node_modules/ must not be tracked");
        t.ok(!tracked.includes(".env"), ".env must not be tracked");
        t.ok(!tracked.includes("content/never-publish.local.md"), "content/never-publish.local.md must not be tracked");
        t.ok(git(owner, "status", "--porcelain").stdout.trim() === "", "the tree should be clean after the first commit");
      },
      { prereq: true },
    );

    await step(
      "3 discover",
      (t) => {
        const briefPath = path.join(owner, "content", "brief.md");
        writeText(briefPath, fillBrief(readText(briefPath), fx));
        let p = readText(path.join(owner, "PROGRESS.md"));
        p = setLine(p, "Business", fx.business);
        p = setLine(p, "Assistant", "Claude Code");
        p = setLine(p, "Mode", "browser");
        p = setLine(p, "Familiarity", "some");
        p = tick(tick(p, 1), 2);
        writeText(path.join(owner, "PROGRESS.md"), p);
        const brief = readText(briefPath);
        t.ok(new RegExp(`^- Template: ${fx.design}$`, "m").test(brief), "the brief should name the Template under ## Decisions");
        t.ok(/^- Approach: fill$/m.test(brief) && /^- Accent: #[0-9a-f]{6}/im.test(brief), "the brief should carry the Approach and Accent lines");
      },
      { prereq: true },
    );

    await step(
      "4 build",
      (t) => {
        fillDesign(owner, fx);
        const site = path.join(owner, "site");
        const card = node(owner, "tools/social-card.mjs");
        t.ok(card.code === 0, `tools/social-card.mjs exited ${card.code}:\n${tail(card.out)}`);
        const cardPng = path.join(site, "images", "social-card.png");
        const size = exists(cardPng) ? pngSize(fs.readFileSync(cardPng)) : null;
        t.ok(size && size.w === 1200 && size.h === 630, `site/images/social-card.png should be a 1200x630 PNG, got ${size ? `${size.w}x${size.h}` : "nothing"}`);
        const icon = exists(path.join(site, "apple-touch-icon.png")) ? pngSize(fs.readFileSync(path.join(site, "apple-touch-icon.png"))) : null;
        t.ok(icon && icon.w === 180 && icon.h === 180, `site/apple-touch-icon.png should be 180x180, got ${icon ? `${icon.w}x${icon.h}` : "nothing"}`);
        t.ok(!exists(path.join(site, ".gitkeep")), "site/.gitkeep should have been deleted");
        // Nothing of the sample business may be left in the pages, the icon or robots.txt.
        // styles.css is left out: its comments name the design's own sections
        // ("Lena and Marco, beside the sign", "the Dave field") and nobody sees
        // them. The checker also skips comments as of the sample-details change.
        for (const word of fx.sampleWords || []) {
          const where = siteTexts(site).filter(([r, text]) => !r.endsWith(".css") && text.toLowerCase().includes(word.toLowerCase())).map(([r]) => r);
          t.ok(!where.length, `the sample text ${JSON.stringify(word)} is still in site/ (${where.join(", ")}). Add a replacement for it to the fixture`);
        }
        writeText(path.join(owner, "PROGRESS.md"), tick(readText(path.join(owner, "PROGRESS.md")), 3));
      },
      { prereq: true },
    );

    await step("5 checker", (t) => {
      const human = node(owner, "tools/check.mjs");
      t.ok(human.code === 0, `node tools/check.mjs exited ${human.code}:\n${blockersOf(human.out)}`);
      if (human.code === 0) t.ok(/SITE READY/.test(human.stdout), `the output has no SITE READY line:\n${tail(human.out, 20)}`);
      t.ok(!/\(browser checks not run\)/.test(human.stdout), "the browser checks did not run (Playwright or Chromium is missing or unusable), so this run proved less than it should");
      const j = checkJson(owner);
      if (!t.ok(j.data, `check.mjs --json printed no JSON:\n${tail(j.out)}`)) return;
      const d = j.data;
      t.ok(d.ready === true && d.blockers === 0, `--json says ready=${d.ready}, blockers=${d.blockers}: ${blockerIds(d).join(", ")}`);
      t.ok(d.browserChecked === true, "--json says the browser checks did not run");
      const pages = (d.pages || []).map((p) => p.site).sort();
      t.ok(JSON.stringify(pages) === JSON.stringify(["/", "/404.html"]), `the checker should have walked / and /404.html, got ${JSON.stringify(pages)}`);
      for (const id of ["leftovers", "replace-these", "never-publish"]) {
        const c = (d.checks || []).find((x) => x.id === id);
        t.ok(c && c.status === "pass", `the "${id}" check should have passed, it was ${c ? c.status : "not run"}${c?.detail ? `: ${c.detail}` : ""}`);
      }
      const warns = (d.checks || []).filter((c) => c.status === "warn");
      rec.warnings = warns.map((c) => c.id);
      const allowed = new Set(fx.allowedWarnings || []);
      const unexpected = warns.filter((c) => !allowed.has(c.id));
      t.note(`${warns.length} warning${warns.length === 1 ? "" : "s"}${warns.length ? `: ${[...new Set(warns.map((c) => c.id))].join(", ")}` : ""}`);
      if (opts.strictWarnings) t.ok(!unexpected.length, `warnings not listed in allowedWarnings: ${unexpected.map((c) => `${c.id} (${c.detail})`).join("; ")}`);
    });

    await step("6 html-validate", (t) => {
      if (opts.skipValidate) return t.skip("skipped on request (offline run)");
      // Execute the CLI directly on Windows, where npx.cmd needs a shell.
      const npx = process.platform === "win32"
        ? [NODE, path.join(process.env.npm_execpath ? path.dirname(process.env.npm_execpath) : path.join(path.dirname(NODE), "node_modules/npm/bin"), "npx-cli.js")]
        : ["npx"];
      const r = run(npx[0], [...npx.slice(1), "--yes", "html-validate@11", "site/**/*.html"], { cwd: owner, env: process.env, timeout: 300000 });
      t.ok(r.code === 0, `html-validate exited ${r.code}:\n${tail(r.out, 30, 3000)}`);
    });

    await step("7 negative cases", async (t) => {
      const site = path.join(owner, "site");
      const indexPath = path.join(site, "index.html");
      const original = fs.readFileSync(indexPath);
      const baseline = (label) => {
        const j = checkJson(owner, "--no-browser");
        t.ok(j.data && j.data.blockers === 0 && j.code === 0, `${label}: after restoring the file the checker still has blockers: ${blockerIds(j.data).join(", ") || tail(j.out)}`);
        t.ok(Buffer.compare(fs.readFileSync(indexPath), original) === 0, `${label}: the file was not restored byte for byte`);
      };
      const refuses = (label, injected, expectId, { human = false } = {}) => {
        const html = original.toString("utf8");
        t.ok(html.includes("</main>"), "index.html has no </main> to put the test text before");
        fs.writeFileSync(indexPath, html.replace("</main>", `${injected}\n</main>`));
        try {
          const j = checkJson(owner, "--no-browser");
          t.ok(j.code === 1, `${label}: the checker should exit 1, it exited ${j.code}`);
          t.ok(blockerIds(j.data).includes(expectId), `${label}: expected a "${expectId}" blocker, got [${blockerIds(j.data).join(", ")}]`);
          if (human) {
            const h = node(owner, "tools/check.mjs", "--no-browser");
            t.ok(h.code === 1 && !/SITE READY/.test(h.stdout), `${label}: the human output should not say SITE READY (exit ${h.code})`);
          }
        } finally {
          fs.writeFileSync(indexPath, original);
        }
        baseline(label);
      };
      refuses("never-publish", `<p>You can find us at ${fx.neverPublish[0]}.</p>`, "never-publish", { human: true });
      refuses("sample business name", `<p>${fx.sample.business}</p>`, "replace-these");
      refuses("sample phone number", `<p>${fx.sample.phone}</p>`, "replace-these");
      refuses("lorem ipsum", "<p>Lorem ipsum dolor sit amet.</p>", "leftovers");
      refuses("example-style domain", '<p><a href="mailto:owner@somebody.example">Email us</a></p>', "leftovers");

      // The stale-fixture guard has to be real too: prove the design still carries the sample words used above.
      const readme = readText(path.join(owner, "templates", fx.design, "README.md"));
      for (const s of [fx.sample.business, fx.sample.phone]) t.ok(readme.includes(s), `fixture is stale: templates/${fx.design}/README.md no longer contains ${JSON.stringify(s)}, which the negative cases use`);

      // The sideways-scroll detector is not vacuous: a wide element must make it report overflow at 375.
      const wide = path.join(root, "wide-site");
      fs.cpSync(site, wide, { recursive: true });
      const widePath = path.join(wide, "index.html");
      writeText(widePath, readText(widePath).replace("</body>", '<div style="width:2000px;height:10px;background:#000"></div></body>'));
      const srv = await serveSite(wide);
      const ctx = await newViewport(await shared.browser(), VIEWPORTS[1]);
      try {
        const page = await ctx.newPage();
        await page.goto(`${srv.origin}/`, { waitUntil: "load" });
        const over = await overflowOf(page);
        t.ok(over > 0, `the sideways-scroll detector reported ${over}px of overflow on a page with a 2000px element at 375px: it cannot catch anything`);
      } finally {
        await ctx.close();
        await srv.close();
      }
    });

    await step("8 preview", async (t) => {
      const site = path.join(owner, "site");
      fs.mkdirSync(shotDir, { recursive: true });
      const srv = await serveSite(site);
      try {
        const res = await fetch(`${srv.origin}/`);
        const html = await res.text();
        const title = decodeEntities(/<title>([^<]*)<\/title>/i.exec(html)?.[1] || "");
        t.ok(res.status === 200, `GET / answered ${res.status}`);
        t.ok(title === fx.title, `the <title> at ${srv.origin}/ is ${JSON.stringify(title)}, expected ${JSON.stringify(fx.title)}`);
        const browser = await shared.browser();
        const pages = [
          { name: "home", url: "/", status: 200, h1: fx.h1 },
          { name: "404", url: "/definitely-not-here/", status: 404, h1: fx.h1404 },
        ];
        for (const v of VIEWPORTS) {
          const ctx = await newViewport(browser, v);
          try {
            for (const pg of pages) {
              const label = `${pg.name} at ${v.w}px`;
              const page = await ctx.newPage();
              const problems = [];
              const foreign = new Set();
              // Chromium logs "Failed to load resource ... 404" for a 404 page itself.
              // That is the page doing its job, so only that one line is let through.
              page.on("console", (m) => {
                if (m.type() !== "error") return;
                if (pg.status === 404 && m.location().url === `${srv.origin}${pg.url}` && /status of 404/.test(m.text())) return;
                problems.push(`console error: ${m.text()}`);
              });
              page.on("pageerror", (e) => problems.push(`script error: ${e.message}`));
              page.on("requestfailed", (r) => problems.push(`request failed: ${r.url()} (${r.failure()?.errorText})`));
              page.on("request", (r) => {
                const u = r.url();
                if (!/^(data|blob|about):/.test(u) && !u.startsWith(srv.origin)) foreign.add(u);
              });
              const resp = await page.goto(`${srv.origin}${pg.url}`, { waitUntil: "load" });
              await page.evaluate(() => document.fonts.ready.then(() => true));
              t.ok(resp && resp.status() === pg.status, `${label}: the status was ${resp?.status()}, expected ${pg.status}`);
              const h1 = squash(await page.locator("h1").first().evaluate((e) => e.textContent));
              t.ok(h1 === pg.h1, `${label}: the h1 is ${JSON.stringify(h1)}, expected ${JSON.stringify(pg.h1)}`);
              t.ok(!foreign.size, `${label}: requests to another origin: ${[...foreign].join(", ")}`);
              t.ok(!problems.length, `${label}: ${problems.join("; ")}`);
              const over = await overflowOf(page);
              t.ok(over <= 0, `${label}: the page scrolls sideways by ${over}px`);
              const shot = path.join(shotDir, `${fx.slug}-${pg.name}-${v.w}.png`);
              await page.screenshot({ path: shot, fullPage: true });
              const bytes = exists(shot) ? fs.statSync(shot).size : 0;
              t.ok(bytes > 8192, `${label}: the screenshot is ${bytes} bytes, which looks blank`);
              rec.shots.push(shot);
              await page.close();
            }
          } finally {
            await ctx.close();
          }
        }
      } finally {
        await srv.close();
      }
    });

    await step("9 commit the build", (t) => {
      gitOk(t, "git add -A", git(owner, "add", "-A"));
      const staged = git(owner, "diff", "--cached", "--name-only").stdout.split("\n");
      t.ok(!staged.some((f) => f.startsWith("node_modules/") || f === ".env" || f === "content/never-publish.local.md"), "node_modules, .env or the never-publish file got staged");
      t.ok(staged.includes("site/index.html") && staged.includes("site/404.html"), "the built pages are not in the commit");
      gitOk(t, "git commit", git(owner, "commit", "-m", `Build ${fx.business} site`));
      t.ok(git(owner, "rev-list", "--count", "HEAD").stdout.trim() === "2", "there should be two commits now");
      t.ok(git(owner, "status", "--porcelain").stdout.trim() === "", "the tree should be clean after the commit");
    });

    await step("10 update-kit", (t) => {
      updateKitJourney(t, fx, { owner, upstream, files: rec.kitFiles, kitVersion });
    });
  } catch (e) {
    rec.failures.push(`[${fx.slug}] runner error: ${e?.stack || e}`);
  } finally {
    if (opts.keep) console.log(`  kept: ${root}`);
    else fs.rmSync(root, { recursive: true, force: true });
  }
  return rec;
};

// ---------------------------------------------------------------------------
// Step 10: update-kit against a fake upstream on disk
// ---------------------------------------------------------------------------

const nextPatch = (v) => v.replace(/(\d+)$/, (n) => String(Number(n) + 1));

const setVersion = (dir, v) => {
  writeText(path.join(dir, "KIT-VERSION"), readText(path.join(dir, "KIT-VERSION")).replace(/\d+\.\d+\.\d+/, v));
  for (const f of ["kit-manifest.json", "package.json"]) {
    const j = JSON.parse(readText(path.join(dir, f)));
    j.version = v;
    if (f === "kit-manifest.json") j.tag = `${j.tagPrefix || "v"}${v}`;
    writeText(path.join(dir, f), `${JSON.stringify(j, null, 2)}\n`);
  }
};

const updateKitJourney = (t, fx, { owner, upstream, files, kitVersion }) => {
  const tweak = fx.upstreamTweak || { engineFile: "CHANGELOG.md", append: "\n- fake upstream\n", newDoc: "docs/e2e-fake-upstream.md" };
  const head = () => git(owner, "rev-parse", "HEAD").stdout.trim();
  const clean = (label) => t.ok(git(owner, "status", "--porcelain").stdout.trim() === "", `${label}: the working tree should be clean:\n${git(owner, "status", "--short").stdout}`);
  const update = (...args) => node(owner, "tools/update-kit.mjs", ...args);

  // The fake upstream: the kit as it is now, committed and tagged with its own version.
  fs.mkdirSync(upstream);
  copyFilesOnly(upstream, files);
  gitOk2(t, "git init for the fake upstream", git(upstream, "init", "-b", "main"));
  git(upstream, "add", "-A");
  gitOk2(t, "fake upstream commit", git(upstream, "commit", "-m", `Kit ${kitVersion}`));
  gitOk2(t, "fake upstream tag", git(upstream, "tag", `v${kitVersion}`));

  // With no upstream remote the updater has to refuse and say what to type.
  const before = head();
  const none = update();
  t.ok(none.code !== 0, `with no upstream remote the updater should refuse, it exited ${none.code}`);
  t.ok(/git remote add upstream/.test(none.out), `the refusal should print the "git remote add upstream" command:\n${tail(none.out)}`);
  clean("after the refusal with no remote");
  t.ok(head() === before, "the refusal changed HEAD");

  gitOk2(t, "git remote add upstream", git(owner, "remote", "add", "upstream", upstream));

  // (a) on the newest version already.
  const same = update();
  t.ok(same.code === 0 && /Up to date/.test(same.out), `with the newest version the updater should say "Up to date" and exit 0 (exit ${same.code}):\n${tail(same.out)}`);
  clean("after 'Up to date'");

  // (b) a newer version appears upstream.
  const v1 = nextPatch(kitVersion);
  setVersion(upstream, v1);
  writeText(path.join(upstream, tweak.newDoc), `# A new guide\n\nAdded by the fake upstream of the end-to-end test.\n`);
  fs.appendFileSync(path.join(upstream, tweak.engineFile), tweak.append);
  git(upstream, "add", "-A");
  gitOk2(t, "fake upstream second commit", git(upstream, "commit", "-m", `Kit ${v1}`));
  gitOk2(t, "fake upstream second tag", git(upstream, "tag", `v${v1}`));

  const kitVersionFile = readText(path.join(owner, "KIT-VERSION"));
  const dry = update("--dry-run");
  t.ok(dry.code === 0, `--dry-run exited ${dry.code}:\n${tail(dry.out)}`);
  t.ok(dry.out.includes(tweak.newDoc), `--dry-run should list the new doc ${tweak.newDoc}:\n${tail(dry.out, 30)}`);
  t.ok(/Nothing was written/.test(dry.out), "--dry-run should say \"Nothing was written\"");
  clean("after --dry-run");
  t.ok(readText(path.join(owner, "KIT-VERSION")) === kitVersionFile, "--dry-run changed KIT-VERSION");
  t.ok(!exists(path.join(owner, tweak.newDoc)), "--dry-run wrote the new doc");

  const ownerFiles = walk(owner).filter((r) => r.startsWith("site/") || r.startsWith("content/") || r === "PROGRESS.md");
  t.ok(ownerFiles.some((r) => r.startsWith("site/")) && ownerFiles.includes("content/brief.md") && ownerFiles.includes("content/never-publish.local.md"), "the owner's files are missing before the update");
  const ownedBefore = hashTree(owner, ownerFiles);
  const engineBefore = readText(path.join(owner, tweak.engineFile));

  const real = update();
  t.ok(real.code === 0, `the update exited ${real.code}:\n${tail(real.out, 30, 3000)}`);
  t.ok(new RegExp(`\\b${escapeRegExp(v1)}\\b`).test(readText(path.join(owner, "KIT-VERSION"))), `KIT-VERSION should now say ${v1}, it says ${readText(path.join(owner, "KIT-VERSION")).trim()}`);
  t.ok(exists(path.join(owner, tweak.newDoc)), `the new doc ${tweak.newDoc} should exist after the update`);
  t.ok(readText(path.join(owner, tweak.engineFile)) !== engineBefore && readText(path.join(owner, tweak.engineFile)).includes(tweak.append.trim()), `${tweak.engineFile} should have changed to the upstream's`);
  const ownedAfter = hashTree(owner, ownerFiles);
  const changed = ownerFiles.filter((r) => ownedBefore[r] !== ownedAfter[r]);
  t.ok(!changed.length, `the update changed files the owner owns: ${changed.join(", ")}`);
  t.ok(JSON.stringify(walk(owner).filter((r) => r.startsWith("site/") || r.startsWith("content/") || r === "PROGRESS.md")) === JSON.stringify(ownerFiles), "the update added or removed files under site/, content/ or PROGRESS.md");
  const after = node(owner, "tools/check.mjs");
  t.ok(after.code === 0 && /SITE READY/.test(after.stdout) && !/\(browser checks not run\)/.test(after.stdout), `after the update the checker should still say SITE READY with the browser run (exit ${after.code}):\n${blockersOf(after.out)}`);

  // Refuses over uncommitted work. Save the update as a commit, then dirty a tracked file.
  git(owner, "add", "-A");
  gitOk2(t, "commit the update", git(owner, "commit", "-m", `Update the kit to ${v1}`));
  const v2 = nextPatch(v1);
  setVersion(upstream, v2);
  git(upstream, "add", "-A");
  gitOk2(t, "fake upstream third commit", git(upstream, "commit", "-m", `Kit ${v2}`));
  gitOk2(t, "fake upstream third tag", git(upstream, "tag", `v${v2}`));
  const probe = path.join(owner, "site", "404.html");
  const probeOriginal = fs.readFileSync(probe);
  fs.appendFileSync(probe, "\n");
  try {
    const refused = update();
    t.ok(refused.code !== 0, `the updater should refuse over uncommitted work, it exited ${refused.code}`);
    t.ok(/uncommitted/i.test(refused.out), `the refusal should say "uncommitted":\n${tail(refused.out)}`);
    t.ok(readText(path.join(owner, "KIT-VERSION")).includes(v1) && !readText(path.join(owner, "KIT-VERSION")).includes(v2), "the refused update still changed KIT-VERSION");
  } finally {
    fs.writeFileSync(probe, probeOriginal);
  }
  clean("after restoring the file the refusal touched");
};

/** Copy only the listed files (no node_modules) into `dest`. */
const copyFilesOnly = (dest, files) => {
  for (const rel of files) {
    const to = path.join(dest, rel);
    fs.mkdirSync(path.dirname(to), { recursive: true });
    fs.copyFileSync(path.join(REPO, rel), to);
  }
};

const gitOk2 = (t, label, r) => t.ok(r.code === 0, `${label} failed:\n${tail(r.out)}`);

// ---------------------------------------------------------------------------
// Main
// ---------------------------------------------------------------------------

const table = (rows) => {
  const widths = rows[0].map((_, i) => Math.max(...rows.map((r) => String(r[i]).length)));
  return rows.map((r) => r.map((c, i) => (i === 0 ? String(c).padEnd(widths[i]) : String(c).padStart(widths[i]))).join("  ")).join("\n");
};

const main = async () => {
  const opts = parseArgs(process.argv.slice(2));
  if (opts.help) {
    process.stdout.write(USAGE);
    return 0;
  }
  const [maj, min] = process.versions.node.split(".").map(Number);
  if (maj < 20 || (maj === 20 && min < 19)) {
    console.error(`Node 20.19 or newer is needed, this is ${process.versions.node}.`);
    return 2;
  }
  if (!exists(path.join(REPO, "node_modules"))) {
    console.error('node_modules is missing. Run "npm install" in the kit folder first, then "npx playwright install chromium".');
    return 2;
  }
  const fixtures = loadFixtures(opts.fixtures);

  // One browser for the whole run, started the first time a step needs it.
  let browserPromise = null;
  let browserRef = null;
  const shared = {
    browser: () => {
      browserPromise ??= (async () => {
        const { loadPlaywright, launch } = await import(pathToFileURL(path.join(REPO, "tools", "check-browser.mjs")).href);
        const { chromium } = await loadPlaywright();
        browserRef = await launch(chromium);
        return browserRef;
      })();
      return browserPromise;
    },
  };

  // Fail early, and with the right exit code, when there is no browser at all.
  try {
    await shared.browser();
  } catch (e) {
    console.error(`${e.message}\nThe end-to-end test needs a browser to look at the pages.`);
    return 2;
  }

  const t0 = performance.now();
  const results = [];
  try {
    for (const fx of fixtures) results.push(await runFixture(fx, opts, shared));
  } finally {
    await browserRef?.close().catch(() => {});
  }
  const total = Math.round(performance.now() - t0);

  console.log("\n== Summary ==");
  for (const r of results) {
    const rows = [["step", "result", "ms"], ...r.steps.map((s) => [s.name, s.status, s.ms])];
    const sum = r.steps.reduce((a, s) => a + s.ms, 0);
    rows.push(["total", "", sum]);
    console.log(`\n${r.slug}\n${table(rows)}`);
    for (const n of r.notes) console.log(`  note: ${n}`);
  }
  const skipped = results.some((r) => r.steps.some((s) => s.name.includes("html-validate") && s.status === "SKIP" && s.why));
  if (skipped) console.log("\nHTML validity (step 6) was SKIPPED on request. Run without --skip-html-validate before relying on this result.");
  const shots = results.flatMap((r) => r.shots);
  if (shots.length) console.log(`\nScreenshots (${shots.length}): ${opts.out || (opts.keep ? results.map((r) => r.shotDir).join(", ") : "inside the temp folder, removed at the end. Use --out <dir> to keep them")}`);
  console.log(`\nTotal: ${(total / 1000).toFixed(1)} s for ${results.length} fixture${results.length === 1 ? "" : "s"}`);

  const failures = results.flatMap((r) => r.failures);
  if (failures.length) {
    console.log(`\nFAILED: ${failures.length} problem${failures.length === 1 ? "" : "s"}`);
    for (const f of failures) console.log(`\n- ${f.split("\n").join("\n  ")}`);
    return 1;
  }
  console.log("\nPASSED: a new owner can get from a fresh copy to a checked, committed, updatable site.");
  return 0;
};

main().then(
  (code) => process.exit(code),
  (e) => {
    console.error(e?.stack || e);
    process.exit(1);
  },
);
