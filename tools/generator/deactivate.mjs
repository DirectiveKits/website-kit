#!/usr/bin/env node
// Turn the generator off, and get a plain folder of HTML back.
//
//   node tools/generator/deactivate.mjs [--force] [--dry-run]
//
// The built pages are plain HTML, so the reverse path is a copy: dist/ goes
// back over site/, the scaffold comes out, Astro and its two scripts come out
// of package.json, the Build line says static again, and the two fields on the
// host's build screen go back to exit 0 and site.
// This is why compressHTML is false in astro.config.mjs: the files an owner
// falls back to should be files they can read.
//
// It refuses to run when the generator is not on, when there is no build to
// copy back, and when site/ has uncommitted changes, because it replaces what
// is in there.

import fs from "node:fs";
import path from "node:path";
import process from "node:process";
import { fileURLToPath } from "node:url";
import { execSync, execFileSync } from "node:child_process";

// fileURLToPath, and not the URL's pathname, because a pathname is
// percent-encoded and a project in "My Café Site" would not be found.
const HERE = path.dirname(fileURLToPath(import.meta.url));
const JOURNAL = path.join(HERE, ".activation-journal.json");
const ROOT = process.cwd();
const args = process.argv.slice(2);
const FORCE = args.includes("--force");
const DRY = args.includes("--dry-run");

const done = [];

main();

function main() {
  mustBeProjectRoot();

  const build = readBuildLine();
  if (!/^astro\b/i.test(build)) {
    const left = halfDone();
    if (left) return clearHalfDone(left, build);
    die(
      `The Build line in PROGRESS.md says "${build || "nothing"}".\n` +
        "The generator is not on, so there is nothing to turn off.",
    );
  }
  const wasVersion = (build.match(/^astro\s+(\S+)/i) || [, "?"])[1];

  const dist = path.join(ROOT, "dist");
  if (!fs.existsSync(path.join(dist, "index.html"))) {
    die(
      "There is no dist/index.html to copy back.\n" +
        "The built pages are the reverse path, so build once first:\n\n" +
        "  npm run build\n\n" +
        "Then run this again. If the build will not pass, the site in your history is\n" +
        "the other way back: git log, then git revert.",
    );
  }

  guardUncommitted();

  // 1. The built pages become the site again.
  emptySite();
  const copied = copyTree(dist, path.join(ROOT, "site"));

  // 2. The scaffold comes out.
  const removed = [];
  for (const f of ["astro.config.mjs", "src", "public", "dist", ".astro", ".node-version"]) {
    const p = path.join(ROOT, f);
    if (!fs.existsSync(p)) continue;
    if (!DRY) fs.rmSync(p, { recursive: true, force: true });
    removed.push(f);
  }

  // 3. Astro itself, and the two scripts activation added. The kit's
  // package.json carries the checker and nothing else, and this puts it back
  // the way it was.
  removeScripts();
  uninstallAstro();

  // 4. The recorded choice, which is the only switch there is.
  writeBuildLine();
  writeDecision(wasVersion);

  report(copied, removed, wasVersion);
}

function mustBeProjectRoot() {
  for (const f of ["PROGRESS.md", "kit-manifest.json", "package.json"]) {
    if (!fs.existsSync(path.join(ROOT, f))) die(`Run this from the project root: ${f} is not here.`);
  }
}

// ---------------------------------------------------------------- half done

// The Build line is the switch, and nothing reads the file system to decide
// which way it is set. That is deliberate and it stays. But a run of
// activate.mjs that was killed partway leaves files at the project root with
// the switch still saying static, and an undo that reads only the switch tells
// that owner there is nothing to undo while a half-written scaffold sits in
// front of them. So when the switch says off, this looks at the floor as well.
//
// Two ways of knowing what to take out. activate.mjs leaves a journal while it
// writes, naming every file it is about to make and keeping what it is about to
// change; that is the exact answer. Without one — a project left half done by an
// older copy of the kit — it goes on what activation is known to put there, and
// leaves anything it cannot be sure of.
function halfDone() {
  const journal = readJournal();
  if (journal) {
    const files = journal.create.filter((f) => fs.existsSync(path.join(ROOT, f)));
    const dirs = (journal.dirs || []).filter((d) => fs.existsSync(path.join(ROOT, d)));
    // Activation writes the new files first and changes PROGRESS.md and
    // package.json last, so if none of the new files is there, that run wrote
    // nothing or somebody has already cleared up. An old journal is then a note
    // about a run that is over, and putting files back from it would undo
    // months of work. It goes in the bin instead.
    if (files.length || dirs.length) return { files, dirs, restore: journal.restore || {}, journal: true };
    if (!DRY) fs.rmSync(JOURNAL, { force: true });
  }

  const signature = ["astro.config.mjs", ".node-version", path.join("src", "layouts", "Base.astro")];
  if (!signature.some((f) => fs.existsSync(path.join(ROOT, f)))) return null;

  const files = ["astro.config.mjs", ".node-version", "src", "dist", ".astro"].filter((f) =>
    fs.existsSync(path.join(ROOT, f)),
  );
  // public/ is only ever a copy of site/, so it comes out when that is what it
  // still is. Anything else in there is somebody's, and it stays.
  if (publicIsACopyOfSite()) files.push("public");
  return { files, dirs: [], restore: {}, journal: false };
}

function readJournal() {
  if (!fs.existsSync(JOURNAL)) return null;
  try {
    const j = JSON.parse(fs.readFileSync(JOURNAL, "utf8"));
    if (!j || !Array.isArray(j.create)) return null;
    if (j.root && path.resolve(j.root) !== path.resolve(ROOT)) return null; // another project's
    return j;
  } catch {
    return null; // unreadable: fall back to what is on disk
  }
}

function publicIsACopyOfSite() {
  const pub = path.join(ROOT, "public");
  if (!fs.existsSync(pub)) return false;
  const site = path.join(ROOT, "site");
  const sameAsSite = (dir, rel) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const r = rel ? `${rel}/${entry.name}` : entry.name;
      if (entry.isDirectory()) {
        if (!sameAsSite(path.join(dir, entry.name), r)) return false;
      } else if (!fs.existsSync(path.join(site, r))) {
        return false;
      }
    }
    return true;
  };
  return sameAsSite(pub, "");
}

function clearHalfDone(left, build) {
  const l = console.log;
  const removed = [];
  const putBack = [];

  for (const f of left.files) {
    if (!DRY) fs.rmSync(path.join(ROOT, f), { recursive: true, force: true });
    removed.push(f);
  }
  for (const [f, text] of Object.entries(left.restore)) {
    const p = path.join(ROOT, f);
    if (!fs.existsSync(p) || fs.readFileSync(p, "utf8") === text) continue;
    if (!DRY) fs.writeFileSync(p, text, "utf8");
    putBack.push(f);
  }
  for (const d of [...left.dirs].reverse()) {
    const p = path.join(ROOT, d);
    if (!fs.existsSync(p)) continue;
    if (!DRY) fs.rmSync(p, { recursive: true, force: true });
    if (!removed.includes(d)) removed.push(d);
  }
  // Astro and the two scripts, if that run got as far as putting them in.
  removeScripts();
  uninstallAstro();
  if (!DRY) fs.rmSync(JOURNAL, { force: true });

  // A folder and everything in it is one thing removed, not fifteen.
  const top = removed.filter((f) => !removed.some((other) => other !== f && f.startsWith(other + "/")));

  l("");
  if (DRY) l("Dry run. Nothing was removed. This is what it would do:\n");
  l(`The Build line in PROGRESS.md says "${build || "nothing"}", so the generator is not on.`);
  l("But a run of activate.mjs stopped partway and left this behind:");
  l("");
  for (const f of top) l(`  removed   ${f}`);
  for (const f of putBack) l(`  put back  ${f}, as it was before that run`);
  for (const d of done) l(`  ${d}`);
  l("");
  l("Nothing in there was doing anything: the Build line is the switch, and it still");
  l("says static. site/ is your site and that run never touched it.");
  l("");
  l("Next:");
  l("");
  l("  node tools/check.mjs                     reads the Build line, so it checks site/");
  l("  node tools/generator/activate.mjs        to try turning the generator on again");
  l("");
}

function guardUncommitted() {
  if (FORCE) return;
  let dirty = "";
  try {
    // stderr is thrown away: a folder that is not a repository is a fine thing
    // to be, and "fatal: not a git repository" on screen reads like a failure.
    dirty = execSync("git status --porcelain -- site", {
      cwd: ROOT,
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
    }).trim();
  } catch {
    return; // not a git repository, or no git: nothing to check against
  }
  if (dirty) {
    die(
      "site/ has changes that are not saved:\n\n" +
        dirty +
        "\n\nThis step replaces what is in site/ with the built pages, so save first:\n" +
        "  git add site && git commit -m \"Save site/ before going back to plain HTML\"\n\n" +
        "Then run this again, or pass --force if those changes are not wanted.",
    );
  }
}

function emptySite() {
  const site = path.join(ROOT, "site");
  if (!fs.existsSync(site)) return;
  for (const entry of fs.readdirSync(site)) {
    if (entry === ".gitkeep") continue;
    if (!DRY) fs.rmSync(path.join(site, entry), { recursive: true, force: true });
  }
}

function copyTree(from, to, rel = "") {
  const copied = [];
  for (const entry of fs.readdirSync(from, { withFileTypes: true })) {
    const f = path.join(from, entry.name);
    const t = path.join(to, entry.name);
    const r = rel ? `${rel}/${entry.name}` : entry.name;
    if (entry.isDirectory()) {
      copied.push(...copyTree(f, t, r));
    } else {
      if (!DRY) {
        fs.mkdirSync(path.dirname(t), { recursive: true });
        fs.copyFileSync(f, t);
      }
      copied.push(r);
    }
  }
  return copied;
}

function removeScripts() {
  const p = path.join(ROOT, "package.json");
  const pkg = JSON.parse(fs.readFileSync(p, "utf8"));
  let changed = false;
  for (const k of ["build", "dev"]) {
    if (pkg.scripts && pkg.scripts[k]) {
      delete pkg.scripts[k];
      changed = true;
    }
  }
  if (!changed) return;
  if (!DRY) fs.writeFileSync(p, JSON.stringify(pkg, null, 2) + "\n", "utf8");
  done.push("package.json: the build and dev scripts removed");
}

function uninstallAstro() {
  const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, "package.json"), "utf8"));
  const has = pkg.devDependencies && pkg.devDependencies.astro;
  if (!has) return;
  if (DRY) {
    done.push("would run: npm uninstall astro");
    return;
  }
  console.log("\n  removing astro from package.json\n");
  try {
    execFileSync("npm", ["uninstall", "astro", "--no-audit", "--no-fund"], {
      cwd: ROOT,
      stdio: "inherit",
      shell: process.platform === "win32",
    });
    done.push("package.json: astro removed");
  } catch {
    done.push("npm could not remove astro; run \"npm uninstall astro\" yourself");
  }
}

function readBuildLine() {
  const m = fs.readFileSync(path.join(ROOT, "PROGRESS.md"), "utf8").match(/^Build:[ \t]*(.*)$/m);
  return m ? m[1].trim() : "";
}

function writeBuildLine() {
  const p = path.join(ROOT, "PROGRESS.md");
  const text = fs.readFileSync(p, "utf8").replace(/^Build:.*$/m, "Build: static");
  if (!DRY) fs.writeFileSync(p, text, "utf8");
  done.push("PROGRESS.md: Build: static");
}

function writeDecision(wasVersion) {
  const p = path.join(ROOT, "content", "brief.md");
  if (!fs.existsSync(p)) return;
  let text = fs.readFileSync(p, "utf8");
  const old = text.match(/^Build: astro .*$/m);
  const since = old ? (old[0].match(/since (\S+)/) || [, "?"])[1] : "?";
  const line = `Build: static, since ${today()}. Astro ${wasVersion} was on from ${since}; the pages in site/ are that build.`;
  if (old) text = text.replace(/^Build: astro .*$/m, line);
  else if (/^## Decisions[ \t]*$/m.test(text)) text = text.replace(/^(## Decisions[ \t]*\n)/m, `$1\n${line}\n`);
  else text = text.trimEnd() + `\n\n## Decisions\n\n${line}\n`;
  if (!DRY) fs.writeFileSync(p, text, "utf8");
  done.push("content/brief.md: the reversal recorded under ## Decisions");
}

function report(copied, removed, wasVersion) {
  const l = console.log;
  l("");
  l(DRY ? "Dry run. Nothing was written. This is what it would do:" : `The generator is off. Astro ${wasVersion} is no longer building this site.`);
  l("");
  l(`  ${copied.length} file${copied.length === 1 ? "" : "s"} copied from dist/ into site/`);
  const pages = copied.filter((f) => f.endsWith(".html"));
  for (const p of pages) l(`    ${p}`);
  l(`  removed  ${removed.join(", ")}`);
  for (const d of done) l(`  ${d}`);
  l("");
  l("site/ is the site again: plain HTML, one stylesheet, the pictures. No build step,");
  l("no Node, nothing to keep up to date. The pages came out of the build with");
  l("root-relative links (/styles.css, /about/), which is what the checker and both");
  l("hosts take; they are served at the root either way.");
  l("");
  l("On the host, put the two fields back on one screen:");
  l("");
  l("  Build command            npm run build   becomes   exit 0");
  l("  Build output directory   dist            becomes   site");
  l("");
  l("On Cloudflare Pages: the project, Settings, Builds. On Netlify: the project,");
  l("Build and deploy, Build settings. Save, then deploy once and read the live page.");
  l("Fetch the host's own page from the docs index in AGENTS.md first, in case those");
  l("labels have moved.");
  l("");
  l("Next:");
  l("");
  l("  node tools/check.mjs      reads the Build line, so it checks site/ again");
  l("  tools/serve.ps1           the preview on 8787, as it was before (python3 on a Mac)");
  l("");
  l("dist/ and .astro/ are still named in .gitignore. They do nothing now and cost");
  l("nothing; leave them, and they are ready if the generator ever goes back on.");
  l("");
  l("To turn it on again: node tools/generator/activate.mjs");
  l("");
}

function today() {
  return new Date().toISOString().slice(0, 10);
}

function die(message) {
  console.error("\n" + message + "\n");
  process.exit(1);
}
