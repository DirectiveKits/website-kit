#!/usr/bin/env node
// The deterministic checker. Everything the review skill used to ask the
// assistant to promise, run as a program instead.
//
//   node tools/check.mjs                     check site/ (or dist/, when the
//                                            Build line in PROGRESS.md says astro)
//   node tools/check.mjs --design templates/bold-trade
//   node tools/check.mjs --json              the same run, for a machine
//   node tools/check.mjs --no-browser        the file checks only
//   node tools/check.mjs --fixes             the blockers and warnings as a short fix list
//   node tools/check.mjs --shots <dir>       also save each page's 390 and 1440 pictures
//   node tools/check.mjs --today 2026-12-14  pretend it is that day (YYYY-MM-DD), for the
//                                            dated-notice checks; CHECK_TODAY does the same
//
// "Today" is the calendar date on the machine running the checker, in its own
// time zone, so a Perth owner at 9am on the 2nd is not told it is still the 1st.
// --today wins over CHECK_TODAY; a date that is not a real YYYY-MM-DD stops the run.
//
// Every *.html under the folder is checked: the home page to the whole
// one-page contract, each sub-page to the second-page shape, the 404 as a
// sub-page at the root, and then the site as a whole (links between pages,
// the sitemap, the redirects, the boilerplate that has to match).
//
// One verdict line at the end: SITE READY, or the number of blockers. Exit
// code 1 when there is a blocker, so a commit, a push or a CI run can stop.
//
// tools/README.md explains every check in plain words and says why it exists.

import fs from "node:fs";
import path from "node:path";
import process from "node:process";
import zlib from "node:zlib";
import { fileURLToPath } from "node:url";
import { locationIn } from "./strip-exif.mjs";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, "..");

// ---------------------------------------------------------------------------
// The report. One line per check, warnings kept apart from blockers.
// ---------------------------------------------------------------------------

const BLOCK = "block";
const WARN = "warn";
const PASS = "pass";
const SKIP = "skip";

class Report {
  constructor() {
    this.items = [];
  }
  add(item) {
    this.items.push({ findings: [], ...item });
    return this.items[this.items.length - 1];
  }
  addAll(items) {
    for (const i of items) this.add(i);
  }
  get blockers() {
    return this.items.filter((i) => i.status === BLOCK);
  }
  get warnings() {
    return this.items.filter((i) => i.status === WARN);
  }
}

const MAX_SHOWN = 8;

/**
 * Items in reading order: every check for the home page, then each sub-page
 * in turn, then the 404, then the checks that look across the site. The
 * static and the rendered checks arrive in two batches, and an owner reads
 * one page at a time.
 */
const ordered = (report, pages) => {
  const rank = new Map(pages.map((p, i) => [p.site, i]));
  const key = (i) => (i.page == null ? pages.length : (rank.get(i.page) ?? pages.length));
  return report.items.map((i, n) => ({ i, n })).sort((a, b) => key(a.i) - key(b.i) || a.n - b.n).map((x) => x.i);
};

// ---------------------------------------------------------------------------
// The fix list: every blocker and warning as one line an assistant can act on.
// Nothing is written twice. A check's findings already say what is wrong and,
// after the first "; ", what to do about it, so the list is read off them
// rather than kept in a table that would drift from the checks.
// ---------------------------------------------------------------------------

const TAGS = "html|body|header|nav|main|section|article|aside|footer|div|span|p|a|img|picture|figure|button|ul|ol|li|h[1-6]|form|input|label|link|meta";
const SEL_TOKEN = `(?:${TAGS})(?:[#.][\\w-]+)*`;
const SELECTOR = new RegExp(`(?<![\\w./-])${SEL_TOKEN}(?: ${SEL_TOKEN})*(?![\\w-])`, "g");

/** The selector a finding names, when it names one: `section#hero div.hold img`. */
export const selectorIn = (text) => {
  for (const m of text.matchAll(SELECTOR)) if (/[#.]/.test(m[0])) return m[0];
  return null;
};

export const fixList = (report, pages) => {
  const out = [];
  for (const i of ordered(report, pages)) {
    if (i.status !== BLOCK && i.status !== WARN) continue;
    const texts = i.findings.length ? i.findings : [i.detail || i.name];
    for (const t of texts) {
      const cut = t.indexOf("; ");
      // The part after "; " is the advice, unless it is too short to stand alone.
      const advice = cut !== -1 && t.length - cut - 2 >= 40;
      const line = /\bat line (\d+)/.exec(t);
      const entry = {
        severity: i.status === BLOCK ? "blocker" : "warning",
        check: i.id,
        page: i.page ?? null,
        selector: selectorIn(t),
        line: line ? Number(line[1]) : null,
        problem: advice ? t.slice(0, cut) : t,
        fix: (advice ? t.slice(cut + 2) : t).replace(/\s+/g, " ").trim(),
      };
      if (!out.some((o) => o.check === entry.check && o.page === entry.page && o.fix === entry.fix && o.line === entry.line)) out.push(entry);
    }
  }
  return out;
};

const printFixes = (fixes, report) => {
  const b = report.blockers.length;
  const w = report.warnings.length;
  console.log(b === 0 ? `SITE READY${w ? `, ${w} warning${w === 1 ? "" : "s"}` : ""}` : `${b} BLOCKER${b === 1 ? "" : "S"}, ${w} warning${w === 1 ? "" : "s"}`);
  const seen = new Map();
  for (const f of fixes) {
    const key = `${f.severity === "blocker" ? "BLOCK" : "warn"} ${f.check} ${f.page ?? ""}`.trim();
    const n = (seen.get(key) || 0) + 1;
    seen.set(key, n);
    if (n > MAX_SHOWN) continue;
    const where = [f.page, f.selector, f.line ? `line ${f.line}` : null].filter(Boolean).join(" ");
    console.log(`${f.severity === "blocker" ? "BLOCK" : "warn "} ${f.check}${where ? ` [${where}]` : ""} ${f.fix}`);
  }
  for (const [key, n] of seen) if (n > MAX_SHOWN) console.log(`      ${key}: and ${n - MAX_SHOWN} more`);
};

const print = (report, { folder, mode, pages, tier }) => {
  const many = pages.length > 1;
  console.log(`\nChecking ${folder} as ${mode === "design" ? "a design" : "a website"}${tier && tier !== "brochure" ? `, ${tier} tier` : ""}${many ? `, ${pages.length} pages: ${pages.map((p) => p.site).join(", ")}` : ""}`);
  let group = null;
  let page;
  for (const i of ordered(report, pages)) {
    if (many && i.page !== page) {
      page = i.page;
      const p = pages.find((x) => x.site === page);
      console.log(`\n${p ? `Page ${p.site} (${p.rel})` : "Across the site"}`);
      console.log("=".repeat(p ? `Page ${p.site} (${p.rel})`.length : 15));
      group = null;
    }
    if (i.group !== group) {
      group = i.group;
      console.log(`\n${group}`);
    }
    const mark = i.status === PASS ? "  ok  " : i.status === WARN ? "  warn" : i.status === SKIP ? "  --  " : "  FAIL";
    console.log(`${mark} ${i.name}${i.detail ? `: ${i.detail}` : ""}`);
    const shown = i.findings.slice(0, MAX_SHOWN);
    for (const f of shown) console.log(`         ${f}`);
    if (i.findings.length > shown.length) console.log(`         and ${i.findings.length - shown.length} more`);
  }
  const where = (i) => (many && i.page ? `${i.page}: ` : "");
  const b = report.blockers;
  // A browser check that could not run is not a warning. It is an absence of
  // evidence about the two things this kit sells hardest -- measured colour
  // and phone layout. It used to print under "nothing stopping you" and then
  // be followed by SITE READY, which told an owner their colours had been
  // measured when nobody had looked at them.
  const notRun = report.items.find(
    (i) => i.id === "browser" && (i.status === WARN || i.status === SKIP),
  );
  const w = report.warnings.filter((i) => i !== notRun);
  if (w.length) {
    console.log(`\nWorth a look, nothing stopping you:`);
    for (const i of w) console.log(`  - ${where(i)}${i.name}${i.detail ? `: ${i.detail}` : ""}`);
  }
  if (notRun) {
    console.log(`\nNOT CHECKED: ${notRun.name}${notRun.detail ? `: ${notRun.detail}` : ""}`);
    console.log(`  Colour contrast and phone layout are measured in a real browser.`);
    console.log(`  Until that runs nobody has looked at them: not this program, not your assistant.`);
  }
  if (b.length === 0) {
    console.log(`\nSITE READY${notRun ? " (browser checks not run)" : ""}`);
    return 0;
  }
  console.log(`\n${b.length} BLOCKER${b.length === 1 ? "" : "S"}`);
  for (const i of b) console.log(`  - ${where(i)}${i.name}${i.detail ? `: ${i.detail}` : ""}`);
  return 1;
};

// ---------------------------------------------------------------------------
// A small tolerant HTML reader. Enough for the kit's own contract: one file,
// semantic markup, no templating. It never pretends to be a browser; the
// rendered checks use a real one.
// ---------------------------------------------------------------------------

const VOID = new Set(["area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "param", "source", "track", "wbr"]);
const RAW_TEXT = new Set(["script", "style"]);

const parseAttrs = (s) => {
  const attrs = {};
  const re = /([a-zA-Z_:@][-a-zA-Z0-9_:.]*)(\s*=\s*("([^"]*)"|'([^']*)'|([^\s"'>]+)))?/g;
  let m;
  while ((m = re.exec(s))) {
    const name = m[1].toLowerCase();
    const value = m[4] ?? m[5] ?? m[6] ?? "";
    if (!(name in attrs)) attrs[name] = value;
  }
  return attrs;
};

/** Tokens in source order: open tags, close tags and the text between them. */
const tokenise = (html) => {
  const tokens = [];
  const re = /<!--[\s\S]*?-->|<!\[CDATA\[[\s\S]*?\]\]>|<!([a-zA-Z][^>]*)>|<\/([a-zA-Z][-a-zA-Z0-9]*)\s*>|<([a-zA-Z][-a-zA-Z0-9]*)((?:"[^"]*"|'[^']*'|[^>"'])*?)(\/?)>/g;
  let last = 0;
  let m;
  while ((m = re.exec(html))) {
    if (m.index > last) tokens.push({ type: "text", text: html.slice(last, m.index), index: last });
    last = re.lastIndex;
    if (m[0].startsWith("<!--") || m[0].startsWith("<![")) continue;
    if (m[1] !== undefined) {
      tokens.push({ type: "doctype", text: m[0], index: m.index });
      continue;
    }
    if (m[2] !== undefined) {
      tokens.push({ type: "close", name: m[2].toLowerCase(), index: m.index });
      continue;
    }
    const name = m[3].toLowerCase();
    const token = { type: "open", name, attrs: parseAttrs(m[4] || ""), selfClose: m[5] === "/" || VOID.has(name), index: m.index, raw: m[0] };
    tokens.push(token);
    if (RAW_TEXT.has(name) && !token.selfClose) {
      const end = html.toLowerCase().indexOf(`</${name}`, re.lastIndex);
      const stop = end === -1 ? html.length : end;
      token.rawText = html.slice(re.lastIndex, stop);
      tokens.push({ type: "text", text: "", index: re.lastIndex, inside: name });
      re.lastIndex = stop;
      last = stop;
    }
  }
  if (last < html.length) tokens.push({ type: "text", text: html.slice(last), index: last });
  return tokens;
};

/**
 * A strict calendar day: exactly YYYY-MM-DD and a day that exists. Returns the
 * same string, or null. Days compare as strings because the shape is fixed.
 */
export const calendarDay = (s) => {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(s ?? ""));
  if (!m) return null;
  const d = new Date(Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3])));
  return d.getUTCFullYear() === Number(m[1]) && d.getUTCMonth() === Number(m[2]) - 1 && d.getUTCDate() === Number(m[3]) ? m[0] : null;
};

/** The machine's own calendar date, not UTC's, as YYYY-MM-DD. */
export const localToday = (now = new Date()) => `${String(now.getFullYear()).padStart(4, "0")}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;

const lineOf = (html, index) => html.slice(0, index).split(/\r?\n/).length;

/** Where an element's closing tag sits in the source, or the end of the file. */
const closeIndex = (tokens, open) => {
  let depth = 0;
  for (let i = tokens.indexOf(open) + 1; i < tokens.length; i++) {
    const t = tokens[i];
    if (t.type === "open" && t.name === open.name && !t.selfClose) depth++;
    if (t.type === "close" && t.name === open.name) {
      if (depth === 0) return t.index;
      depth--;
    }
  }
  return Infinity;
};

/** The tokens between an element's open tag and its close tag. */
const tokensInside = (tokens, open) => {
  const end = closeIndex(tokens, open);
  const start = tokens.indexOf(open) + 1;
  const out = [];
  for (let i = start; i < tokens.length && tokens[i].index < end; i++) out.push(tokens[i]);
  return out;
};

const ENTITIES = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ", hellip: "…", mdash: "—", ndash: "–", rsquo: "’", lsquo: "‘", ldquo: "“", rdquo: "”" };
const decode = (s) =>
  String(s ?? "")
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(Number(d)))
    .replace(/&([a-z]+);/gi, (m, n) => ENTITIES[n.toLowerCase()] ?? m);

/** The text inside an element, tags removed, entities decoded, spaces collapsed. */
const textBetween = (tokens, startIdx) => {
  const name = tokens[startIdx].name;
  let depth = 0;
  const out = [];
  for (let i = startIdx + 1; i < tokens.length; i++) {
    const t = tokens[i];
    if (t.type === "open" && t.name === name && !t.selfClose) depth++;
    if (t.type === "close" && t.name === name) {
      if (depth === 0) break;
      depth--;
    }
    if (t.type === "text") out.push(t.text);
  }
  return decode(out.join(" ")).replace(/\s+/g, " ").trim();
};

// ---------------------------------------------------------------------------
// Files
// ---------------------------------------------------------------------------

const read = (p) => fs.readFileSync(p, "utf8");
const exists = (p) => fs.existsSync(p);

// ---------------------------------------------------------------------------
// What a file is really called. This laptop finds styles.css when the page
// asks for Styles.CSS: Windows and macOS ignore capital letters in a file
// name. Cloudflare Pages and Netlify serve from Linux, where those are two
// different files and the second one is a 404, so a site that passed here
// goes live without its stylesheet. Every resolved path is therefore read
// back out of its own directory listing and compared letter for letter.
// ---------------------------------------------------------------------------

const dirEntries = new Map();
const entriesOf = (dir) => {
  if (!dirEntries.has(dir)) {
    let list = null;
    try {
      list = fs.readdirSync(dir);
    } catch {
      list = null;
    }
    dirEntries.set(dir, list);
  }
  return dirEntries.get(dir);
};

/**
 * The path as the disk spells it, when the spelling asked for differs; null
 * when every segment already matches, and null when the file is not there at
 * all, because then the missing-file message is the right one.
 */
const onDiskPath = (folder, abs) => {
  const rel = path.relative(folder, abs);
  if (!rel || rel.startsWith("..") || path.isAbsolute(rel)) return null;
  let dir = path.resolve(folder);
  let differs = false;
  const real = [];
  for (const seg of rel.split(path.sep)) {
    const list = entriesOf(dir);
    if (!list) return null;
    const same = list.includes(seg) ? seg : list.find((e) => e.toLowerCase() === seg.toLowerCase());
    if (!same) return null;
    if (same !== seg) differs = true;
    real.push(same);
    dir = path.join(dir, same);
  }
  return differs ? real.join("/") : null;
};

const listFiles = (dir, base = dir) => {
  const out = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (e.name.startsWith(".")) continue;
    const full = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...listFiles(full, base));
    else out.push({ path: full, rel: path.relative(base, full).split(path.sep).join("/"), size: fs.statSync(full).size });
  }
  return out;
};

const IMAGE_EXT = new Set([".jpg", ".jpeg", ".png", ".webp", ".avif", ".gif", ".svg"]);
const SHARE_EXT = new Set([".png", ".jpg", ".jpeg", ".webp"]);

/**
 * What tools/social-card.mjs wrote into the card it drew: the words it drew
 * and the h1 that was on the page at the time, as an iTXt chunk. Null for
 * any other picture, which is every picture the owner brought themselves.
 */
export const cardWords = (file) => {
  let buf;
  try {
    buf = fs.readFileSync(file);
  } catch {
    return null;
  }
  if (buf.length < 24 || buf.toString("ascii", 1, 4) !== "PNG") return null;
  let at = 8;
  while (at + 8 <= buf.length) {
    const len = buf.readUInt32BE(at);
    const type = buf.toString("ascii", at + 4, at + 8);
    if (type === "IEND") break;
    if (type === "iTXt") {
      const data = buf.subarray(at + 8, at + 8 + len);
      const nul = data.indexOf(0);
      if (nul > 0 && data.toString("latin1", 0, nul) === "Description") {
        // keyword NUL, compression flag, compression method, language NUL,
        // translated keyword NUL, then the text itself.
        let p = nul + 3;
        p = data.indexOf(0, p) + 1;
        p = data.indexOf(0, p) + 1;
        try {
          return JSON.parse(data.toString("utf8", p));
        } catch {
          return null;
        }
      }
    }
    at += 12 + len;
  }
  return null;
};

/**
 * How big a picture is, read out of its header rather than decoded. Only the
 * two formats a share card is ever written in; anything else answers null and
 * is judged on its extension alone.
 */
export const imagePixels = (file) => {
  let buf;
  try {
    buf = fs.readFileSync(file);
  } catch {
    return null;
  }
  if (buf.length > 24 && buf.toString("ascii", 1, 4) === "PNG") return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
  if (buf.length > 4 && buf[0] === 0xff && buf[1] === 0xd8) {
    let at = 2;
    while (at + 9 < buf.length) {
      if (buf[at] !== 0xff) {
        at++;
        continue;
      }
      const marker = buf[at + 1];
      if (marker === 0xd8 || marker === 0x01 || (marker >= 0xd0 && marker <= 0xd7)) {
        at += 2;
        continue;
      }
      if (marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc) return { height: buf.readUInt16BE(at + 5), width: buf.readUInt16BE(at + 7) };
      at += 2 + buf.readUInt16BE(at + 2);
    }
  }
  return null;
};
const FONT_EXT = new Set([".woff2", ".woff", ".ttf", ".otf"]);

// ---------------------------------------------------------------------------
// What PROGRESS.md says about the site: how it is built, where it is hosted,
// and its live address. The Build line decides which folder is checked; the
// Host line decides which redirect codes are believed; the Live URL line is
// what every canonical has to match.
// ---------------------------------------------------------------------------

/** The value of a `Name: value` line, or null when it is missing or `_not yet_`. */
const progressLine = (md, name) => {
  const m = new RegExp(`^\\s*(?:[-*]\\s*)?\\**${name}\\**\\s*:\\s*(.+?)\\s*$`, "im").exec(md || "");
  if (!m) return null;
  const v = m[1].replace(/`/g, "").trim();
  return !v || /^_?not yet_?$/i.test(v) ? null : v;
};

// ---------------------------------------------------------------------------
// Tiers. A site is a brochure unless it says otherwise, and a brochure is held
// to exactly what it always was. A showcase may ship a budgeted amount of its
// own JavaScript and a longer scroll; an interactive site, a larger budget
// still. Nothing else loosens: no third-party request, no page that is blank
// without JavaScript, no motion that ignores prefers-reduced-motion.
// ---------------------------------------------------------------------------

export const TIERS = ["brochure", "showcase", "interactive"];
const KB = 1024;
// Weights in bytes, heights in px. The warn number is where a budget starts to
// feel tight; the other is where the build stops.
export const TIER_BUDGETS = {
  showcase: { jsGzWarn: 45 * KB, jsGz: 60 * KB, jsRaw: 180 * KB, cssWarn: 48 * KB, css: 64 * KB, phoneWarn: 6500, phoneBlock: 8500 },
  interactive: { jsGzWarn: 120 * KB, jsGz: 150 * KB, jsRaw: 450 * KB, cssWarn: 60 * KB, css: 80 * KB, phoneWarn: 6500, phoneBlock: 8500 },
};

/** The tier a name stands for, or null when it is not one of the three. */
export const tierName = (v) => {
  const t = String(v ?? "").trim().toLowerCase();
  return TIERS.includes(t) ? t : null;
};

export const readProgress = (root = ROOT) => {
  const p = path.join(root, "PROGRESS.md");
  const md = exists(p) ? read(p) : "";
  const build = progressLine(md, "Build") || "static";
  const bm = /^astro(?:\s+([0-9][^,\s]*))?/i.exec(build);
  const hostLine = (progressLine(md, "Host") || "").toLowerCase();
  const host = /netlify/.test(hostLine) ? "netlify" : /github/.test(hostLine) ? "github" : "cloudflare";
  const liveRaw = progressLine(md, "Live URL");
  const lm = liveRaw && /https:\/\/[^\s)>"]+/.exec(liveRaw);
  return {
    build: bm ? "astro" : "static",
    astroVersion: bm ? bm[1] || "" : "",
    host,
    hostSaid: Boolean(hostLine),
    live: lm ? lm[0].replace(/\/+$/, "") : null,
    tier: progressLine(md, "Tier"),
  };
};

// A missing tier can inherit the owner's choice. A damaged declaration must
// never quietly remove the extra browser checks from an interactive site.
const readSiteConfig = (folder) => {
  const p = path.join(folder, "site.json");
  let config;
  try {
    config = JSON.parse(read(p).replace(/^\uFEFF/, ""));
  } catch (err) {
    if (err.code === "ENOENT") return {};
    throw new Error('Cannot read site.json. Check the file and its JSON syntax, for example {"tier":"interactive"}.');
  }
  if (!config || typeof config !== "object" || Array.isArray(config)) {
    throw new Error('site.json must be a JSON object, for example {"tier":"showcase"}.');
  }
  return config;
};

// ---------------------------------------------------------------------------
// The pages. Every *.html under the folder is a page: index.html at the root
// is the home page, any other index.html is a sub-page, 404.html at the root
// is the not-found page, and anything else is a page in the wrong place,
// which the folder-URL check says so about. A search-engine verification file
// at the root is not a page at all and is left alone.
//
// getting-found tells the owner to put Google's file in site/ exactly as
// named, and the name is whatever token Google hands them: this used to ask
// for hex digits only, so googlehzt4k9wq2m8x1y0.html was walked as a page and
// raised eight blockers, with a suggested fix -- move it into its own folder
// -- that breaks the verification it was downloaded for. review, update and
// deploy all refuse on a blocker, so the documented fallback was a dead end.
// The tail still has to look like a token, so an owner's own page called
// google-reviews.html is still a page in the wrong place.
// ---------------------------------------------------------------------------

const VERIFICATION_FILE = /^(google[0-9a-z]{8,}\.html|BingSiteAuth\.xml)$/i;

export const findPages = (folder, files) => {
  const pages = [];
  for (const f of files) {
    if (!/\.html?$/i.test(f.rel)) continue;
    if (VERIFICATION_FILE.test(f.rel)) continue;
    const base = path.posix.basename(f.rel);
    const dir = path.posix.dirname(f.rel);
    const isIndex = /^index\.html?$/i.test(base);
    const isHome = isIndex && dir === ".";
    const is404 = /^404\.html$/i.test(base) && dir === ".";
    const site = isIndex ? (dir === "." ? "/" : `/${dir}/`) : `/${f.rel}`;
    const html = read(f.path);
    const tokens = tokenise(html);
    const opens = tokens.filter((t) => t.type === "open");
    pages.push({
      rel: f.rel,
      path: f.path,
      dir: path.dirname(f.path),
      site,
      isHome,
      is404,
      isIndex,
      isContent: isIndex,
      html,
      tokens,
      opens,
      ids: new Set(opens.map((t) => t.attrs.id).filter(Boolean)),
    });
  }
  const order = (p) => (p.isHome ? 0 : p.is404 ? 2 : p.isIndex ? 1 : 3);
  pages.sort((a, b) => order(a) - order(b) || a.rel.localeCompare(b.rel));
  return pages;
};

/**
 * Where a link or a src actually lands, resolved from the page it is written
 * on: `../styles.css` from `/about/` is the root stylesheet, `/images/x.jpg`
 * is the same file from anywhere, and `../#services` is an id on the home
 * page. Everything the link checks need to know comes out of this one place.
 */
export const resolveRef = (page, raw, ctx) => {
  const href = decode(raw ?? "").trim();
  if (!href) return { kind: "empty", href };
  if (href.startsWith("#")) return { kind: "fragment", href, frag: href.slice(1), target: page };
  if (/^(tel|sms):/i.test(href)) return { kind: "tel", href };
  if (/^mailto:/i.test(href)) return { kind: "mail", href };
  if (/^https:\/\//i.test(href)) return { kind: "external", href };
  if (/^http:\/\//i.test(href)) return { kind: "http", href };
  if (href.startsWith("//")) return { kind: "scheme", href, scheme: "//" };
  const sm = /^([a-z][a-z0-9+.-]*):/i.exec(href);
  if (sm) return { kind: "scheme", href, scheme: sm[1].toLowerCase() };
  const [beforeFrag, ...fragParts] = href.split("#");
  const frag = fragParts.length ? fragParts.join("#") : null;
  const pathPart = beforeFrag.split("?")[0];
  const rootRel = pathPart.startsWith("/");
  const abs = rootRel ? path.join(ctx.folder, pathPart) : path.resolve(page.dir, pathPart || ".");
  const inside = path.relative(ctx.folder, abs);
  if (inside.startsWith("..") || path.isAbsolute(inside)) return { kind: "escapes", href };
  const endsSlash = pathPart === "" || pathPart.endsWith("/") || pathPart === ".";
  const isDir = exists(abs) && fs.statSync(abs).isDirectory();
  const file = isDir ? path.join(abs, "index.html") : abs;
  const isFile = exists(file) && fs.statSync(file).isFile();
  const target = ctx.pagesByPath?.get(path.resolve(file)) ?? null;
  return {
    kind: "local",
    href,
    rootRel,
    pathPart,
    frag,
    file,
    exists: isFile,
    isPage: /\.html?$/i.test(file),
    target,
    // The spelling on disk, when it is not the spelling in the markup. A
    // host that serves from Linux calls this a 404; this laptop does not.
    onDisk: isFile ? onDiskPath(ctx.folder, file) : null,
    // A link to a folder written without its slash, or to a page written as
    // name.html: both are the folder-URL rule's business.
    needsSlash: isDir && !endsSlash && !/(^|\/)index\.html?$/i.test(pathPart),
  };
};

/**
 * What an owner is told when a link asks for a file by a spelling the disk
 * does not use. Both spellings go in the message, because the difference is
 * one capital letter and nobody sees it by looking.
 */
const casedWrong = (ref, where) =>
  `${ref.href} at ${where} is not how the file is spelled: on disk it is ${ref.onDisk}. This laptop finds a file whatever its capital letters, and Cloudflare Pages and Netlify serve from Linux, where the two are different files and the page goes live without this one. Write the link letter for letter as the file is named, or rename the file to match`;

/** The published address of a local target, as a path: "/", "/about/", "/styles.css". */
const sitePathOf = (file, folder) => {
  const rel = path.relative(folder, file).split(path.sep).join("/");
  return /(^|\/)index\.html?$/i.test(rel) ? `/${rel.replace(/index\.html?$/i, "")}`.replace(/\/+$/, "/") : `/${rel}`;
};

// ---------------------------------------------------------------------------
// What a self-hosted font can actually draw. The file says so, in its cmap,
// and Node can read it without installing anything: woff2 is brotli, which
// zlib already does, and the cmap is never one of the two tables woff2
// transforms. A subset that is missing a character the page uses draws that
// character in the fallback face, mid-word, which is the defect three of the
// library designs shipped while the checker printed the file size and stopped.
// ---------------------------------------------------------------------------

// The 63 tags woff2 stores as an index instead of four bytes.
const WOFF2_TAGS = [
  "cmap", "head", "hhea", "hmtx", "maxp", "name", "OS/2", "post", "cvt ", "fpgm", "glyf", "loca", "prep", "CFF ", "VORG", "EBDT",
  "EBLC", "gasp", "hdmx", "kern", "LTSH", "PCLT", "VDMX", "vhea", "vmtx", "BASE", "GDEF", "GPOS", "GSUB", "EBSC", "JSTF", "MATH",
  "CBDT", "CBLC", "COLR", "CPAL", "SVG ", "sbix", "acnt", "avar", "bdat", "bloc", "bsln", "cvar", "fdsc", "feat", "fmtx", "fvar",
  "gvar", "hsty", "just", "lcar", "mort", "morx", "opbd", "prop", "trak", "Zapf", "Silf", "Glat", "Gloc", "Feat", "Sill",
];

const u16 = (b, o) => b.readUInt16BE(o);
const u32 = (b, o) => b.readUInt32BE(o);

/** Every code point the cmap maps to a real glyph. Formats 4, 12, 6 and 0. */
export const cmapCodepoints = (cmap) => {
  const out = new Set();
  if (!cmap || cmap.length < 4) return out;
  const n = u16(cmap, 2);
  let best = -1;
  let bestScore = -1;
  for (let i = 0; i < n; i++) {
    const pid = u16(cmap, 4 + i * 8);
    const eid = u16(cmap, 6 + i * 8);
    const off = u32(cmap, 8 + i * 8);
    const score = pid === 3 && eid === 10 ? 5 : pid === 0 && eid >= 4 ? 4 : pid === 3 && eid === 1 ? 3 : pid === 0 ? 2 : 1;
    if (score > bestScore) {
      bestScore = score;
      best = off;
    }
  }
  if (best < 0 || best >= cmap.length) return out;
  const t = cmap.subarray(best);
  const format = u16(t, 0);
  if (format === 4) {
    const segX2 = u16(t, 6);
    const ends = 14;
    const starts = ends + segX2 + 2;
    const deltas = starts + segX2;
    const ranges = deltas + segX2;
    for (let s = 0; s < segX2 / 2; s++) {
      const end = u16(t, ends + s * 2);
      const start = u16(t, starts + s * 2);
      const delta = u16(t, deltas + s * 2);
      const ro = u16(t, ranges + s * 2);
      if (start > end) continue;
      for (let c = start; c <= end && c !== 0xffff; c++) {
        let gid;
        if (ro === 0) gid = (c + delta) & 0xffff;
        else {
          const gi = ranges + s * 2 + ro + (c - start) * 2;
          if (gi + 1 >= t.length) continue;
          gid = u16(t, gi);
          if (gid) gid = (gid + delta) & 0xffff;
        }
        if (gid) out.add(c);
      }
    }
  } else if (format === 12) {
    const groups = u32(t, 12);
    for (let g = 0; g < groups; g++) {
      const o = 16 + g * 12;
      if (o + 12 > t.length) break;
      const start = u32(t, o);
      const end = u32(t, o + 4);
      const gid = u32(t, o + 8);
      if (!gid && start === 0) continue;
      for (let c = start; c <= end && c - start < 0x10000; c++) out.add(c);
    }
  } else if (format === 6) {
    const first = u16(t, 6);
    const count = u16(t, 8);
    for (let i = 0; i < count; i++) if (u16(t, 10 + i * 2)) out.add(first + i);
  } else if (format === 0) {
    for (let c = 0; c < 256; c++) if (t[6 + c]) out.add(c);
  }
  return out;
};

const base128 = (buf, pos) => {
  let v = 0;
  for (let i = 0; i < 5; i++) {
    const b = buf[pos.i++];
    v = v * 128 + (b & 0x7f);
    if (!(b & 0x80)) return v;
  }
  throw new Error("a length field in the font directory does not end");
};

/** The cmap table out of a woff2, a woff, a ttf or an otf. */
export const cmapTable = (buf) => {
  const sig = buf.toString("ascii", 0, 4);
  if (sig === "wOF2") {
    const numTables = u16(buf, 12);
    const compressed = u32(buf, 20);
    const pos = { i: 48 };
    const entries = [];
    for (let i = 0; i < numTables; i++) {
      const flags = buf[pos.i++];
      const idx = flags & 0x3f;
      let tag;
      if (idx === 0x3f) {
        tag = buf.toString("ascii", pos.i, pos.i + 4);
        pos.i += 4;
      } else tag = WOFF2_TAGS[idx];
      const version = (flags >> 6) & 3;
      const origLength = base128(buf, pos);
      const transformed = tag === "glyf" || tag === "loca" ? version === 0 : version !== 0;
      const length = transformed ? base128(buf, pos) : origLength;
      entries.push({ tag, length });
    }
    const data = zlib.brotliDecompressSync(buf.subarray(pos.i, compressed ? pos.i + compressed : undefined));
    let off = 0;
    for (const e of entries) {
      e.offset = off;
      off += e.length;
    }
    const cm = entries.find((e) => e.tag === "cmap");
    return cm ? data.subarray(cm.offset, cm.offset + cm.length) : null;
  }
  if (sig === "wOFF") {
    const numTables = u16(buf, 12);
    for (let i = 0; i < numTables; i++) {
      const o = 44 + i * 20;
      if (buf.toString("ascii", o, o + 4) !== "cmap") continue;
      const offset = u32(buf, o + 4);
      const comp = u32(buf, o + 8);
      const orig = u32(buf, o + 12);
      const raw = buf.subarray(offset, offset + comp);
      return comp < orig ? zlib.inflateSync(raw) : raw;
    }
    return null;
  }
  // A plain sfnt: ttf, otf or the same with a version tag in front.
  const numTables = u16(buf, 4);
  for (let i = 0; i < numTables; i++) {
    const o = 12 + i * 16;
    if (o + 16 > buf.length) break;
    if (buf.toString("ascii", o, o + 4) !== "cmap") continue;
    const offset = u32(buf, o + 8);
    const length = u32(buf, o + 12);
    return buf.subarray(offset, offset + length);
  }
  return null;
};

/** Every @font-face in the folder: the family it names and the file it loads. */
export const fontFaces = (files, folder) => {
  const out = [];
  for (const f of files.filter((x) => x.rel.endsWith(".css"))) {
    const text = read(f.path).replace(/\/\*[\s\S]*?\*\//g, " ");
    for (const m of text.matchAll(/@font-face\s*\{([^}]*)\}/g)) {
      const body = m[1];
      const fam = /font-family\s*:\s*([^;]+)/.exec(body);
      if (!fam) continue;
      const family = fam[1].trim().replace(/^["']|["']$/g, "").trim();
      for (const u of body.matchAll(/url\(\s*["']?([^)"']+)/g)) {
        const file = u[1].split(/[?#]/)[0];
        if (/^https?:|^\/\/|^data:/.test(file)) continue;
        const abs = path.join(path.dirname(f.path), file);
        if (!exists(abs)) continue;
        out.push({ family, file: path.relative(folder, abs).split(path.sep).join("/"), path: abs });
      }
    }
  }
  return out;
};

/** Those faces with their code points read out of the file, once per run. */
export const fontCoverage = (files, folder) => {
  const seen = new Map();
  for (const face of fontFaces(files, folder)) {
    if (seen.has(face.path)) {
      const e = seen.get(face.path);
      if (!e.families.includes(face.family)) e.families.push(face.family);
      continue;
    }
    const e = { ...face, families: [face.family], codepoints: new Set(), error: null };
    try {
      e.codepoints = cmapCodepoints(cmapTable(fs.readFileSync(face.path)));
      if (!e.codepoints.size) e.error = "the file has no character map this tool can read";
    } catch (err) {
      e.error = String(err?.message || err).slice(0, 80);
    }
    seen.set(face.path, e);
  }
  return [...seen.values()];
};

// ---------------------------------------------------------------------------
// Static checks
// ---------------------------------------------------------------------------

const REQUIRED_SECTION = "hero";
const KNOWN_SECTIONS = new Set(["hero", "problem", "services", "how", "proof", "about", "cta", "contact"]);

const BANNED_HEADINGS = ["what we do", "how it works", "what people say", "who we are", "contact", "find us"];
// The headings AGENTS.md names in "The site" as the good kind. They are never
// a hit, whatever the matching above them ever becomes: a checker that flags
// the house style is telling the owner their own kit is wrong.
const RECOMMENDED_HEADINGS = ["reviews", "what clients say", "how we work"];

const LEFTOVERS = [
  { re: /\blorem\b/i, what: "lorem" },
  { re: /\bTODO\b/, what: "TODO" },
  // The word in prose, not the attribute and not the pseudo-element. An
  // <input placeholder="Ana Novak"> is a real hint on a real form, and
  // ::placeholder is how any design colours it; neither is sample content.
  { re: /(?<![:\w-])placeholder\b(?!\s*=)/i, what: "placeholder" },
  { re: /\bYour Business\b/i, what: "Your Business" },
  { re: /\bxxx\b/i, what: "xxx" },
  // The US filler exchange, 555-0100 and its neighbours. With no boundary in
  // front of it this matched inside real Australian numbers: Sydney's 9555
  // and 8555 exchanges are real, and (02) 9555-1234 blocked a real business.
  { re: /(?<![\d-])555-\d{4}(?!\d)/, what: "555-" },
];
const SAMPLE_LEFTOVERS = [
  { re: /example\.com/i, what: "example.com" },
  { re: /[a-z0-9]\.example\b/i, what: ".example" },
  { re: /[a-z0-9]\.test\b/i, what: ".test" },
  { re: /[a-z0-9]\.invalid\b/i, what: ".invalid" },
];

const tokenDistance = (a, b) => {
  // Levenshtein over words, so "within two words of" is a number, not a feeling.
  const m = a.length;
  const n = b.length;
  const d = Array.from({ length: m + 1 }, (_, i) => [i, ...Array(n).fill(0)]);
  for (let j = 0; j <= n; j++) d[0][j] = j;
  for (let i = 1; i <= m; i++)
    for (let j = 1; j <= n; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return d[m][n];
};
const words = (s) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter(Boolean);

/** The selector list of the rule a declaration sits inside, as written. */
export const ruleSelector = (css, index) => {
  let depth = 0;
  for (let i = index; i >= 0; i--) {
    const c = css[i];
    if (c === "}") depth++;
    else if (c === "{") {
      if (depth === 0) {
        let j = i - 1;
        while (j >= 0 && css[j] !== "}" && css[j] !== "{" && css[j] !== ";") j--;
        return css
          .slice(j + 1, i)
          .replace(/\/\*[\s\S]*?\*\//g, " ")
          .trim()
          .replace(/\s+/g, " ");
      }
      depth--;
    }
  }
  return "";
};

/** The words on the page that a selector list actually lands on, a few of them. */
export const matchedText = (selectorList, tokens) => {
  const compound = (s) => ({
    tag: (/^([a-zA-Z][\w-]*)/.exec(s) || [])[1]?.toLowerCase() || null,
    id: (/#([\w-]+)/.exec(s) || [])[1] || null,
    classes: [...s.matchAll(/\.([\w-]+)/g)].map((m) => m[1]),
  });
  const fits = (c, t) => (!c.tag || c.tag === t.name) && (!c.id || c.id === t.attrs.id) && c.classes.every((x) => ((t.attrs.class || "").trim().split(/\s+/)).includes(x)) && (c.tag || c.id || c.classes.length);
  const wanted = [];
  for (const part of selectorList.split(",")) {
    const parts = part
      .trim()
      .replace(/::?[a-zA-Z-]+(\([^)]*\))?/g, "")
      .replace(/\[[^\]]*\]/g, "")
      .split(/[\s>+~]+/)
      .filter(Boolean)
      .map(compound);
    if (parts.length) wanted.push({ self: parts.pop(), ancestors: parts });
  }
  const out = [];
  const stack = [];
  for (let i = 0; i < tokens.length && out.length < 3; i++) {
    const t = tokens[i];
    if (t.type === "close") {
      const k = [...stack].reverse().findIndex((s) => s.name === t.name);
      if (k !== -1) stack.length = stack.length - 1 - k;
      continue;
    }
    if (t.type !== "open") continue;
    // Ancestors, in order but not necessarily adjacent, so ".door__num a"
    // finds the links inside that block and not every link on the page.
    const hit = wanted.some((w) => {
      if (!fits(w.self, t)) return false;
      let at = 0;
      for (const a of w.ancestors) {
        while (at < stack.length && !fits(a, stack[at])) at++;
        if (at >= stack.length) return false;
        at++;
      }
      return true;
    });
    if (hit) {
      const text = textBetween(tokens, i).slice(0, 40);
      if (text && !out.includes(text)) out.push(text);
    }
    if (!t.selfClose) stack.push(t);
  }
  return out;
};

/** A count of transition or animation declarations as the README states it. */
const NUMBER_WORDS = { none: 0, no: 0, zero: 0, one: 1, two: 2, three: 3, four: 4, five: 5, six: 6 };
export const declaredMotionCount = (section) => {
  const plain = String(section || "").replace(/[*_`]/g, "");
  const m = /\b(none|no|zero|one|two|three|four|five|six|\d{1,2})\b\s+(?:more\s+)?(?:transition|animation)/i.exec(plain);
  if (m) return NUMBER_WORDS[m[1].toLowerCase()] ?? Number(m[1]);
  if (/^\s*none\b/i.test(plain)) return 0;
  return null;
};

/** A file as three haystacks: as written, decoded, and with the spacing out. */
const haystack = (text) => {
  const decoded = decode(text).replace(/%[0-9a-fA-F]{2}/g, (m) => {
    try {
      return decodeURIComponent(m);
    } catch {
      return m;
    }
  });
  return { raw: text, decoded, flat: decoded.replace(/[\s()\-.]/g, "") };
};

/** Is this string somewhere in the folder, however it was written down? */
const somewhereIn = (hay, needle) => {
  const n = needle.toLowerCase();
  const flat = n.replace(/[\s()\-.]/g, "");
  for (const h of hay) {
    if (h.raw.toLowerCase().includes(n) || h.decoded.toLowerCase().includes(n)) return h;
    if (flat.length > 5 && h.flat.toLowerCase().includes(flat)) return h;
  }
  return null;
};

/**
 * A stylesheet with its /* comments *\/ taken out, for the leftover-sample
 * search only. A comment is not on the page: nobody reads it, and a design's
 * first comment line names the sample business, so a site whose visible copy
 * is clean was being blocked for a line only the owner's own editor shows.
 * The walk keeps quoted strings and an unquoted url( ... ) whole, so a comment
 * opener inside `content: "/*"` or a web address is not mistaken for one, and
 * a comment that is never closed is left in, because stripping it would hide
 * everything after it from the search.
 */
export const withoutCssComments = (css) => {
  const s = String(css ?? "");
  let out = "";
  let i = 0;
  while (i < s.length) {
    const c = s[i];
    if (c === "/" && s[i + 1] === "*") {
      const end = s.indexOf("*/", i + 2);
      if (end === -1) return out + s.slice(i);
      out += " ";
      i = end + 2;
    } else if (c === '"' || c === "'") {
      let j = i + 1;
      while (j < s.length && s[j] !== c && s[j] !== "\n") j += s[j] === "\\" ? 2 : 1;
      out += s.slice(i, j + 1);
      i = j + 1;
    } else if (/^url\(\s*[^\s"')]/i.test(s.slice(i, i + 40))) {
      const end = s.indexOf(")", i);
      const j = end === -1 ? s.length : end + 1;
      out += s.slice(i, j);
      i = j;
    } else {
      out += c;
      i++;
    }
  }
  return out;
};

/**
 * A page or an SVG with its <!-- comments --> taken out, for the same search.
 * Text inside a tag (an alt or a title written "<!-- like this -->") and the
 * inside of a script or a style are copied through untouched, and a comment
 * with no end is left in.
 */
export const withoutHtmlComments = (html) => {
  const s = String(html ?? "");
  let out = "";
  let i = 0;
  while (i < s.length) {
    if (s.startsWith("<!--", i)) {
      const end = s.indexOf("-->", i + 4);
      if (end === -1) return out + s.slice(i);
      out += " ";
      i = end + 3;
    } else if (s[i] === "<" && /[a-z/]/i.test(s[i + 1] ?? "")) {
      let j = i + 1;
      let quote = "";
      while (j < s.length && (quote || s[j] !== ">")) {
        if (quote) {
          if (s[j] === quote) quote = "";
        } else if (s[j] === '"' || s[j] === "'") quote = s[j];
        j++;
      }
      const tag = s.slice(i, j + 1);
      out += tag;
      i = j + 1;
      const raw = /^<(script|style)\b/i.exec(tag);
      if (raw) {
        const close = s.toLowerCase().indexOf(`</${raw[1].toLowerCase()}`, i);
        const stop = close === -1 ? s.length : close;
        out += s.slice(i, stop);
        i = stop;
      }
    } else {
      out += s[i];
      i++;
    }
  }
  return out;
};

/** What a person can read of a file: the same text, less the comments only an editor shows. */
const withoutComments = (rel, text) => (/\.css$/i.test(rel) ? withoutCssComments(text) : /\.(html|svg)$/i.test(rel) ? withoutHtmlComments(text) : text);

const kb = (n) => `${(n / KB).toFixed(n < 10 * KB ? 1 : 0)} KB`;

/** Every infinite animation in a stylesheet that repeats faster than three times a second. */
export const fastLoops = (css) => {
  const seconds = (v) => {
    const m = /(^|[\s,])(-?\d*\.?\d+)(ms|s)(?![\w-])/.exec(` ${v}`);
    return m ? Number(m[2]) * (m[3] === "ms" ? 0.001 : 1) : null;
  };
  const out = [];
  for (const block of css.matchAll(/([^{}]*)\{([^{}]*)\}/g)) {
    const decls = new Map();
    for (const d of block[2].split(";")) {
      const i = d.indexOf(":");
      if (i !== -1) decls.set(d.slice(0, i).trim().toLowerCase(), d.slice(i + 1).trim());
    }
    const selector = block[1].trim().split(/\s*\n\s*/).pop().replace(/\s+/g, " ");
    const loops = [];
    if (decls.has("animation")) {
      for (const one of decls.get("animation").split(/,(?![^(]*\))/)) loops.push({ infinite: /\binfinite\b/i.test(one), time: seconds(one) });
    } else if (decls.has("animation-iteration-count") && decls.has("animation-duration")) {
      const counts = decls.get("animation-iteration-count").split(",");
      decls.get("animation-duration").split(",").forEach((d, n) => loops.push({ infinite: /infinite/i.test(counts[n % counts.length]), time: seconds(d.trim()) }));
    }
    for (const l of loops) if (l.infinite && l.time !== null && l.time < 0.34) out.push({ selector, time: l.time });
  }
  return out;
};

/**
 * The checks a showcase and an interactive site add, across the whole site:
 * the script and stylesheet budgets, motion that respects prefers-reduced-
 * motion, and an interactive site's off-screen pause. Brochure runs none of it.
 */
const tierChecks = (ctx) => {
  const { files, pages, tier } = ctx;
  const budget = TIER_BUDGETS[tier];
  const out = [];
  const add = (group, id, name, status, detail = "", findings = []) => out.push({ group, id, name, status, detail, findings, page: null });

  // Everything the site ships as script: its own .js and .mjs files, and every
  // inline script that is not data.
  const scripts = files.filter((f) => /\.m?js$/i.test(f.rel)).map((f) => ({ name: f.rel, text: read(f.path) }));
  for (const p of pages) {
    p.opens.filter((t) => t.name === "script" && !t.attrs.src && !/ld\+json|importmap|speculationrules/i.test(t.attrs.type || "") && (t.rawText || "").trim()).forEach((t, n) => scripts.push({ name: `${p.rel} inline script ${n + 1}`, text: t.rawText }));
  }
  const raw = scripts.reduce((n, x) => n + Buffer.byteLength(x.text), 0);
  const gz = scripts.reduce((n, x) => n + zlib.gzipSync(x.text, { level: 9 }).length, 0);
  {
    const problems = [];
    if (gz > budget.jsGz) problems.push(`the script is ${kb(gz)} gzipped and the ${tier} tier stops at ${kb(budget.jsGz)}; cut what the page does not need, or split the rarely used part out so it is not shipped at all`);
    if (raw > budget.jsRaw) problems.push(`the script is ${kb(raw)} raw and the ${tier} tier stops at ${kb(budget.jsRaw)}; cut what the page does not need, or split the rarely used part out so it is not shipped at all`);
    const status = problems.length ? BLOCK : gz > budget.jsGzWarn ? WARN : PASS;
    const heaviest = [...scripts].sort((a, b) => Buffer.byteLength(b.text) - Buffer.byteLength(a.text)).slice(0, 3).map((x) => `${x.name}: ${kb(Buffer.byteLength(x.text))}`);
    const detail = scripts.length ? `${kb(raw)} raw, ${kb(gz)} gzipped, in ${scripts.length} script${scripts.length === 1 ? "" : "s"}` : "no script at all";
    add("Weight", "js-budget", "Script weight", status, status === WARN ? `${detail}; ${kb(budget.jsGz)} gzipped is the limit` : detail, problems.length ? [...problems, ...heaviest.map((h) => `heaviest: ${h}`)] : status === WARN ? [`getting close to the ${kb(budget.jsGz)} gzipped limit; trim before adding more, because the next feature is the one that blocks (heaviest: ${heaviest[0]})`] : []);
  }

  // The stylesheet, files and <style> blocks together.
  const sheets = files.filter((f) => /\.css$/i.test(f.rel)).map((f) => ({ name: f.rel, text: read(f.path) }));
  for (const p of pages) p.opens.filter((t) => t.name === "style" && (t.rawText || "").trim()).forEach((t, n) => sheets.push({ name: `${p.rel} style block ${n + 1}`, text: t.rawText }));
  const css = sheets.reduce((n, x) => n + Buffer.byteLength(x.text), 0);
  add("Weight", "css-budget", "Stylesheet weight", css > budget.css ? BLOCK : css > budget.cssWarn ? WARN : PASS, `${kb(css)} of CSS${css > budget.cssWarn ? `, and the ${tier} tier stops at ${kb(budget.css)}` : ""}`, css > budget.cssWarn ? [`${kb(css)} of CSS is over ${kb(css > budget.css ? budget.css : budget.cssWarn)}; remove rules nothing uses, or share one rule between the selectors that repeat it`] : []);

  // Motion has to be something a visitor can turn off.
  const text = sheets.map((x) => withoutCssComments(x.text)).join("\n");
  const moves = /@keyframes|(?:^|[;{\s])animation(?:-name|-timeline)?\s*:/i.test(text);
  const reduces = /@media[^{]*prefers-reduced-motion\s*:\s*reduce/i.test(text);
  add("Layout", "reduced-motion", "Motion respects prefers-reduced-motion", moves && !reduces ? BLOCK : PASS, !moves ? "no CSS animation" : reduces ? "animation, and a prefers-reduced-motion: reduce block that calms it" : "animation, and nothing for a visitor who has asked for less motion", moves && !reduces ? ["the stylesheet animates and has no @media (prefers-reduced-motion: reduce) block; add one that turns the animation off or makes it a plain fade, because motion sickness is real for some of the people who visit"] : []);

  const fast = fastLoops(text);
  add("Layout", "flashing", "Nothing flashes more than three times a second", fast.length ? BLOCK : PASS, fast.length ? `${fast.length} loop${fast.length === 1 ? "" : "s"} too quick` : "no animation repeats forever faster than 0.34 seconds", fast.map((f) => `${f.selector} repeats forever every ${f.time}s, which is a flashing hazard; slow it to 0.34s or more, or stop after a few turns`));

  if (tier === "interactive") {
    const js = scripts.map((x) => x.text).join("\n");
    const canvas = pages.some((p) => p.opens.some((t) => t.name === "canvas")) || /<canvas|createElement\(\s*["']canvas["']/i.test(js);
    const loops = /requestAnimationFrame/.test(js);
    const pauses = /IntersectionObserver|visibilitychange/.test(js);
    const needs = canvas || loops;
    add("Performance", "offscreen-pause", "Animation pauses when nobody can see it", needs && !pauses ? WARN : needs ? PASS : SKIP, !needs ? "no canvas or animation loop" : pauses ? "the script watches for the page going off screen or into the background" : "a canvas or animation loop that never stops", needs && !pauses ? ["the script draws with a canvas or requestAnimationFrame and never mentions IntersectionObserver or visibilitychange; stop the loop when it is off screen or the tab is hidden, because a loop nobody can see still drains a phone's battery"] : []);
  }
  return out;
};

/**
 * The checks that read one page. The home page is held to the whole one-page
 * contract; a sub-page is held to the second-page shape, which has a title
 * band where the hero was and no section-count rule; the 404 page is a
 * sub-page that lives at the root.
 */
const pageChecks = (page, ctx) => {
  const { folder, mode, designReadme, progress, today, tier } = ctx;
  const { html, tokens, opens, isHome, is404 } = page;
  const out = [];
  const add = (group, id, name, status, detail = "", findings = []) => out.push({ group, id, name, status, detail, findings, page: page.site });

  const byName = (n) => opens.filter((t) => t.name === n);
  const at = (t) => `line ${lineOf(html, t.index)}`;
  const kind = isHome ? "the home page" : is404 ? "the 404 page" : "a sub-page";

  // -- Structure -----------------------------------------------------------
  {
    const problems = [];
    if (!/^\s*<!doctype html>/i.test(html)) problems.push("the file does not start with <!DOCTYPE html>");
    const htmlTag = byName("html")[0];
    const lang = htmlTag?.attrs?.lang || "";
    if (!htmlTag) problems.push("no <html> element");
    else if (!lang) problems.push("<html> has no lang attribute");
    const head = byName("head")[0];
    const metas = byName("meta");
    const charset = metas.find((t) => "charset" in t.attrs);
    if (!charset) problems.push("no <meta charset>");
    else if (head) {
      const before = tokens.filter((t) => t.type === "open" && t.index > head.index && t.index < charset.index && t.name !== "head");
      if (before.length) problems.push(`<meta charset> is not the first thing in <head>; ${before[0].name} comes first`);
    }
    const viewport = metas.find((t) => (t.attrs.name || "").toLowerCase() === "viewport");
    if (!viewport) problems.push("no viewport meta, so a phone renders it as a shrunken desktop page");
    add("Structure", "shell", "Document shell", problems.length ? BLOCK : PASS, problems.length ? `${problems.length} problem${problems.length === 1 ? "" : "s"}` : `doctype, lang="${lang}", charset first, viewport`, problems);
    if (!problems.length && lang !== "en-AU" && mode !== "design") add("Structure", "lang", "Language", WARN, `lang="${lang}", and the kit's designs ship as en-AU`);
  }

  {
    // Matching tags, so a stray </div> is caught before a browser silently forgives it.
    const stack = [];
    const problems = [];
    for (const t of tokens) {
      if (t.type === "open" && !t.selfClose) stack.push(t);
      else if (t.type === "close") {
        const i = [...stack].reverse().findIndex((s) => s.name === t.name);
        if (i === -1) problems.push(`</${t.name}> at line ${lineOf(html, t.index)} closes nothing`);
        else {
          const cut = stack.length - 1 - i;
          for (let k = stack.length - 1; k > cut; k--) problems.push(`<${stack[k].name}> at line ${lineOf(html, stack[k].index)} is never closed`);
          stack.length = cut;
        }
      }
    }
    for (const s of stack) problems.push(`<${s.name}> at line ${lineOf(html, s.index)} is never closed`);
    add("Structure", "tags", "Tags match", problems.length ? BLOCK : PASS, problems.length ? `${problems.length} unbalanced` : "every tag opens and closes", problems.slice(0, 20));
  }

  {
    // At least one, because it is the title of the page to a search engine
    // and a screen reader. One is the house style; more is allowed by the
    // HTML standard and reported here so it is a decision, not an accident.
    const h1s = byName("h1");
    const status = h1s.length === 0 ? BLOCK : h1s.length === 1 ? PASS : WARN;
    add("Structure", "h1", "One h1", status, h1s.length === 0 ? "none; the page needs an h1 that says what it is" : h1s.length === 1 ? `"${textBetween(tokens, tokens.indexOf(h1s[0])).slice(0, 60)}"` : `${h1s.length} found; the standard allows it and the kit's style is one, so make sure it is on purpose`, h1s.length === 1 ? [] : h1s.map((t) => `h1 at ${at(t)}`));
  }

  {
    const heads = opens.filter((t) => /^h[1-6]$/.test(t.name));
    const problems = [];
    let prev = 0;
    for (const t of heads) {
      const level = Number(t.name[1]);
      if (prev && level > prev + 1) problems.push(`${t.name} at ${at(t)} follows h${prev}, so a level is skipped`);
      prev = level;
    }
    add("Structure", "heading-order", "Headings in order", problems.length ? BLOCK : PASS, problems.length ? `${problems.length} skipped level${problems.length === 1 ? "" : "s"}` : `${heads.length} heading${heads.length === 1 ? "" : "s"}, no skipped levels`, problems);
  }

  {
    const landmarks = ["main", "header", "footer"].filter((n) => byName(n).length === 0);
    add("Structure", "landmarks", "Landmarks", landmarks.length ? WARN : PASS, landmarks.length ? `no ${landmarks.join(", ")}` : "header, main and footer are all there");
  }

  const sections = opens.filter((t) => t.name === "section" && t.attrs.id);
  {
    // The home page opens with the hero. A sub-page has a title band there
    // instead, and its sections are whatever that page is about, so only the
    // duplicate-id rule applies to it.
    const ids = sections.map((t) => t.attrs.id);
    const problems = [];
    if (isHome && !ids.includes(REQUIRED_SECTION)) problems.push(`no section with id="${REQUIRED_SECTION}"; the kit's skills and the top bar link to it`);
    const dupes = ids.filter((id, i) => ids.indexOf(id) !== i);
    for (const d of new Set(dupes)) problems.push(`two sections share id="${d}"`);
    const unknown = isHome ? ids.filter((id) => !KNOWN_SECTIONS.has(id)) : [];
    add("Structure", "sections", "Sections", problems.length ? BLOCK : PASS, problems.length ? problems[0] : ids.length ? ids.join(", ") : `none with an id, which is fine on ${kind}`, problems);
    if (!problems.length && unknown.length) add("Structure", "section-names", "Section names", WARN, `${unknown.join(", ")} ${unknown.length === 1 ? "is not one" : "are not"} of the kit's usual ids (${[...KNOWN_SECTIONS].join(", ")}); fine if the design says so in its README`);
  }

  if (isHome) {
    // At most six sections on the home page. A seventh needs a written
    // reason: a line in the design README beginning "Sections:" saying why.
    const n = sections.length;
    const reason = designReadme && /^\s*(?:[-*]\s*)?\**Sections:\**\s*(.{20,})$/im.exec(designReadme.text || "");
    const over = n > 6;
    const status = !over ? PASS : reason ? PASS : mode === "design" ? BLOCK : WARN;
    add("Structure", "section-count", "Section count", status, over ? (reason ? `${n} sections, and the README gives the reason` : `${n} sections; six is the ceiling and a seventh needs a line in the README beginning "Sections:"`) : `${n} section${n === 1 ? "" : "s"}`);
  }

  {
    // A skip link: the first thing a keyboard lands on jumps past the header
    // to the content. Binding on every page now that the same nav is repeated
    // at the top of each one.
    const anchors = byName("a");
    const body = byName("body")[0];
    const early = anchors.filter((t) => !body || t.index > body.index).slice(0, 3);
    const skip = early.find((t) => {
      const href = decode(t.attrs.href || "").trim();
      if (!href.startsWith("#") || href === "#") return false;
      const text = textBetween(tokens, tokens.indexOf(t));
      const target = opens.find((o) => o.attrs.id === href.slice(1));
      return /skip|jump/i.test(text) || (target && target.name === "main");
    });
    add("Structure", "skip-link", "A skip link", skip ? PASS : BLOCK, skip ? `"${textBetween(tokens, tokens.indexOf(skip)).slice(0, 40)}" to ${decode(skip.attrs.href)}` : 'no skip link; the first link in <body> wants to be <a href="#main">Skip to the page</a>, so a keyboard user is not sent through the nav on every page');
  }

  {
    // aria-current="page" marks the nav item for this page. More than one
    // is two pages claiming to be the one on screen.
    const marked = opens.filter((t) => (t.attrs["aria-current"] || "").toLowerCase() === "page");
    add("Structure", "aria-current", "One current nav item", marked.length > 1 ? BLOCK : PASS, marked.length > 1 ? `${marked.length} elements carry aria-current="page"; only this page's own nav item should` : marked.length === 1 ? `one, "${textBetween(tokens, tokens.indexOf(marked[0])).slice(0, 30)}"` : "none, which is fine on a page that is not in the nav", marked.length > 1 ? marked.map((t) => `<${t.name}> at ${at(t)}`) : []);
  }

  // -- Head ----------------------------------------------------------------
  {
    const i = tokens.findIndex((t) => t.type === "open" && t.name === "title");
    const title = i === -1 ? "" : textBetween(tokens, i);
    const len = title.length;
    // Sixty is a rendering heuristic: Google states no limit and cuts by
    // pixel width, but past about sixty the business name is what goes.
    add("Head", "title", "Title", len === 0 ? BLOCK : len > 60 || len < 15 ? WARN : PASS, len === 0 ? "there is no <title>" : `${len} characters${len > 60 ? ", and past about 60 a search result cuts it, usually on the business name (a rule of thumb, not a Google rule)" : ""}: "${title}"`);
  }
  {
    const m = byName("meta").find((t) => (t.attrs.name || "").toLowerCase() === "description");
    const d = decode(m?.attrs?.content || "");
    const len = d.length;
    const bad = !m || len < 50 || len > 155;
    add("Head", "description", "Meta description", bad ? BLOCK : PASS, !m ? "there is no meta description" : `${len} characters, and it wants to be 50 to 155`);
  }
  {
    const og = Object.fromEntries(byName("meta").filter((t) => (t.attrs.property || "").startsWith("og:")).map((t) => [t.attrs.property, decode(t.attrs.content || "")]));
    const problems = [];
    if (!is404) {
      if (!og["og:title"]) problems.push("no og:title, so a shared link has no headline");
      if (!og["og:description"]) problems.push("no og:description");
    }
    for (const k of ["og:url", "og:image"]) if (og[k] && !/^https:\/\//.test(og[k])) problems.push(`${k} is "${og[k]}"; once the site has an address this has to be the full https:// one`);
    if (og["og:url"] && /^https:\/\//.test(og["og:url"]) && !/\/$/.test(og["og:url"].split(/[?#]/)[0])) problems.push(`og:url is "${og["og:url"]}" and a page address ends in /, the folder form both hosts serve`);
    if (is404 && !problems.length && !Object.keys(og).length) add("Head", "open-graph", "Open Graph", SKIP, "a not-found page is never shared or indexed");
    else add("Head", "open-graph", "Open Graph", problems.length ? BLOCK : PASS, problems.length ? problems[0] : Object.keys(og).join(", "), problems);
  }
  {
    // The canonical says which address is the real one. Before deploy there
    // is none and that is right; once the Live URL line is written, every
    // page's canonical is its own live address in the folder form.
    const link = byName("link").find((t) => (t.attrs.rel || "").toLowerCase().split(/\s+/).includes("canonical"));
    const href = decode(link?.attrs?.href || "").trim();
    const og = byName("meta").find((t) => (t.attrs.property || "") === "og:url");
    const ogUrl = decode(og?.attrs?.content || "").trim();
    const problems = [];
    if (is404) add("Head", "canonical", "Canonical address", link ? WARN : SKIP, link ? `the 404 page carries a canonical (${href}); a not-found page is not indexed and does not need one` : "a not-found page does not carry one");
    else {
      const want = progress.live && mode !== "design" ? `${progress.live}${page.site}` : null;
      if (href && !/^https:\/\//.test(href)) problems.push(`the canonical is "${href}"; it has to be the full https:// address of this page`);
      else if (href && !/\/$/.test(href.split(/[?#]/)[0])) problems.push(`the canonical is "${href}" and a page address ends in /, the folder form both hosts serve`);
      if (want) {
        if (!link) problems.push(`no canonical, and the site is live at ${progress.live}; this page's is <link rel="canonical" href="${want}">`);
        else if (href.replace(/\/+$/, "/") !== want) problems.push(`the canonical is "${href}" and this page lives at ${want} (from the Live URL line in PROGRESS.md); a canonical points at the page it is on`);
        if (ogUrl && /^https:\/\//.test(ogUrl) && ogUrl.replace(/\/+$/, "/") !== want) problems.push(`og:url is "${ogUrl}" and this page lives at ${want}; og:url is the page's own address`);
      }
      add("Head", "canonical", "Canonical address", problems.length ? BLOCK : PASS, problems.length ? problems[0] : link ? href : want ? "" : "none yet; the deploy step writes one once the site has an address", problems);
    }
  }
  {
    // rel="apple-touch-icon" also has "icon" in it and is a different job, so
    // the tab icon is matched on its own rel token, not on a substring.
    const rels = (t) => (t.attrs.rel || "").toLowerCase().split(/\s+/);
    const icon = byName("link").find((t) => rels(t).includes("icon") || rels(t).includes("shortcut"));
    const href = icon?.attrs?.href || "";
    const ref = icon ? resolveRef(page, href, ctx) : null;
    const there = ref && ref.kind === "local" && ref.exists;
    add("Head", "favicon", "Favicon", icon && there ? PASS : BLOCK, !icon ? "no <link rel=\"icon\">, so browsers show a blank tab" : there ? href : ref?.kind === "local" ? `${href} is linked from ${page.rel} and there is no such file` : `${href} has to be a file in the folder, written relative to this page`);
  }

  {
    // The picture a shared link shows. Every design in this kit is drawn to
    // look finished with no photographs, which is right for the page and
    // wrong for the link: with no og:image a link sent to WhatsApp, Facebook
    // or LinkedIn is a grey box, and sending the link to somebody is the
    // first thing an owner does the day the site goes live.
    //
    // It warns until the site has an address and blocks after, for the same
    // reason the canonical does: og:image has to be the full https:// one, so
    // before deploy there is nothing to write, and after it there is nothing
    // in the way. The card needs no photograph, so this is a check that can
    // always be satisfied: tools/social-card.mjs draws one from the design's
    // own colours and the words already on the page.
    const og = Object.fromEntries(byName("meta").filter((t) => (t.attrs.property || "").startsWith("og:")).map((t) => [t.attrs.property, decode(t.attrs.content || "")]));
    const src = (og["og:image"] || "").trim();
    const ogUrl = (og["og:url"] || "").trim();
    // A page is published the moment it knows its own address: the deploy
    // step writes og:url and the canonical together, and either one is proof.
    const canon = decode(byName("link").find((t) => (t.attrs.rel || "").toLowerCase().split(/\s+/).includes("canonical"))?.attrs?.href || "").trim();
    const live = /^https:\/\//.test(ogUrl) ? ogUrl : /^https:\/\//.test(canon) ? canon : progress.live && mode !== "design" ? `${progress.live}${page.site}` : "";
    // The card the build step draws, or a photograph the owner put there for
    // the same job; images.md names both.
    const card = (ctx.files || []).find((f) => /(^|\/)(social-card|share)[^/]*\.(png|jpe?g)$/i.test(f.rel));
    const draw = "node tools/social-card.mjs draws one, 1200 by 630, from the design's own colours and the words already on the page; it needs no photograph";
    const name = "The picture a shared link shows";
    const at = live.replace(/\/*$/, "/");
    if (mode === "design") add("Head", "og-image", name, SKIP, "a design folder carries no card, because a card carries the business's own words; the build step draws one into site/");
    else if (is404) add("Head", "og-image", name, SKIP, "a not-found page is never shared or indexed");
    else if (!src) {
      if (live)
        add(
          "Head",
          "og-image",
          name,
          BLOCK,
          card
            ? `no og:image, so a link to this page shares as a grey box, and the card is already drawn: <meta property="og:image" content="${at}${card.rel}">`
            : `no og:image, so a link to this page shares to WhatsApp, Facebook and LinkedIn as a grey box. ${draw}, and then this page carries <meta property="og:image" content="${at}images/social-card.png">`,
        );
      else add("Head", "og-image", name, card ? PASS : WARN, card ? `${card.rel} is drawn, and the deploy step writes its full address onto this page` : `no card in the folder yet, so a link to this site would share as a grey box. ${draw}. The deploy step writes its address into the page once the site has one`);
    } else {
      const problems = [];
      const notes = [];
      const origin = /^https:\/\//.test(src) ? src.replace(/^(https:\/\/[^/]+).*$/, "$1") : "";
      const liveOrigin = live.replace(/^(https:\/\/[^/]+).*$/, "$1");
      const rel = decodeURIComponent((origin ? src.slice(origin.length) : src).replace(/^\/+/, "").split(/[?#]/)[0]);
      const file = (ctx.files || []).find((f) => f.rel.toLowerCase() === rel.toLowerCase());
      if (origin && liveOrigin && origin !== liveOrigin) notes.push(`og:image is on ${origin} and this page is at ${liveOrigin}; a card that lives somewhere else stops working the day that somewhere else does`);
      else if (!file) problems.push(`og:image is "${src}" and there is no ${rel} in ${path.basename(folder)}/, so every platform that fetches it gets a 404 and shows a grey box`);
      if (file) {
        const ext = path.extname(file.rel).toLowerCase();
        if (!SHARE_EXT.has(ext)) problems.push(`og:image is ${file.rel}, and WhatsApp, Facebook and LinkedIn do not draw ${ext} at all, so the link shares as a grey box: a card has to be a PNG or a JPEG`);
        else {
          const size = imagePixels(file.path);
          if (size && (size.width < 600 || size.height < 315)) notes.push(`${file.rel} is ${size.width} by ${size.height}, and a picture under 600 by 315 is shown as a small square thumbnail beside the title rather than a banner above it; 1200 by 630 is the size every platform asks for`);
          else if (size && Math.abs(size.width / size.height - 1.91) > 0.35) notes.push(`${file.rel} is ${size.width} by ${size.height}, and a card is cropped to about 1.91 to 1, so the top and bottom of this one are cut off`);
        }
      }
      add("Head", "og-image", name, problems.length ? BLOCK : notes.length ? WARN : PASS, problems.length ? problems[0] : notes.length ? notes[0] : src, [...problems, ...notes]);
    }
  }

  {
    // Add to Home Screen on an iPhone, and the colour of the browser's own
    // bar above the page. Neither breaks a page, so neither blocks; both are
    // one line in the head, and the kit's designs ship them.
    const apple = byName("link").find((t) => (t.attrs.rel || "").toLowerCase().split(/\s+/).includes("apple-touch-icon"));
    const theme = byName("meta").find((t) => (t.attrs.name || "").toLowerCase() === "theme-color");
    const missing = [];
    if (!apple) missing.push("no <link rel=\"apple-touch-icon\">, so a visitor who adds this site to their iPhone home screen gets a picture of the page instead of the business's own mark; node tools/social-card.mjs draws a 180 by 180 apple-touch-icon.png from favicon.svg");
    if (!theme) missing.push("no <meta name=\"theme-color\">, so the browser bar above the page on a phone stays the browser's own grey instead of carrying on the colour at the top of the page");
    add("Head", "home-screen", "On a phone's home screen", missing.length ? WARN : PASS, missing.length ? missing[0] : `${apple.attrs.href}, and the bar is ${theme.attrs.content}`, missing);
  }

  // -- Images and links ----------------------------------------------------
  {
    const problems = [];
    const imgs = byName("img");
    const names = [];
    for (const t of imgs) {
      const where = at(t);
      const src = t.attrs.src || "";
      const ref = src ? resolveRef(page, src, ctx) : null;
      if (!src) problems.push(`img at ${where} has no src`);
      else if (ref.kind === "local" && !ref.exists) problems.push(`img at ${where} points at ${src}, which is not a file when read from ${page.rel}`);
      else if (ref.kind === "escapes") problems.push(`img at ${where} points at ${src}, which is above the site folder and will not be published`);
      else if (ref.kind === "local" && ref.onDisk) problems.push(`img ${casedWrong(ref, where)}`);
      if (!("alt" in t.attrs)) problems.push(`img at ${where} has no alt; write what the picture shows, or alt="" if it is decoration`);
      for (const dim of ["width", "height"]) if (!/^\d+$/.test(t.attrs[dim] || "")) problems.push(`img at ${where} has no ${dim} in the markup, so the page jumps as it loads`);
      // The file name and the alt text, read together: a camera default is a
      // photo nobody named, and alt text that repeats the file name says
      // nothing to the person it is for.
      const base = decode(src).split(/[?#]/)[0].split("/").pop() || "";
      const stem = base.replace(/\.[a-z0-9]+$/i, "");
      if (/^(IMG_|IMG-|DSC|PXL_|Screenshot|Screen Shot|image\d|photo\d|untitled)/i.test(base)) names.push(`img at ${where} is ${base}, a camera or screenshot default; name the file for what it shows, in lower case with hyphens (van-outside-shop.jpg)`);
      const alt = decode(t.attrs.alt || "").trim();
      if (alt && (alt.toLowerCase() === base.toLowerCase() || alt.toLowerCase() === stem.toLowerCase() || alt.toLowerCase().replace(/[\s_-]+/g, "") === stem.toLowerCase().replace(/[\s_-]+/g, ""))) names.push(`img at ${where} has alt="${alt}", which is its file name; write what the picture shows`);
    }
    add("Images", "img-attrs", "Every image", problems.length ? BLOCK : PASS, problems.length ? `${problems.length} problem${problems.length === 1 ? "" : "s"} across ${imgs.length} image${imgs.length === 1 ? "" : "s"}` : `${imgs.length} image${imgs.length === 1 ? "" : "s"}, each with a file, alt text and a size`, problems);
    if (imgs.length) add("Images", "image-names", "Images are named and described", names.length ? WARN : PASS, names.length ? `${names.length} image${names.length === 1 ? "" : "s"} with a default name or alt text that repeats it` : "no camera-default file names, no alt text that just repeats the file name", names);
  }

  const ids = page.ids;
  const pageLinks = [];
  {
    const problems = [];
    const tels = [];
    const mails = [];
    const linked = [...byName("a"), ...byName("link"), ...byName("area")];
    for (const t of linked) {
      const raw = t.attrs.href;
      if (raw === undefined) continue;
      const where = at(t);
      const ref = resolveRef(page, raw, ctx);
      const href = ref.href;
      if (ref.kind === "empty") problems.push(`empty href at ${where}`);
      else if (ref.kind === "fragment") {
        if (href !== "#" && !ids.has(ref.frag)) problems.push(`${href} at ${where} points at an id nothing on this page has${isHome ? "" : `; a section on the home page is reached with ../${href} from here`}`);
      } else if (ref.kind === "tel") tels.push({ href, where });
      else if (ref.kind === "mail") mails.push({ href, where });
      else if (ref.kind === "external") continue;
      else if (ref.kind === "http") problems.push(`${href} at ${where} is plain http; browsers warn on it`);
      else if (ref.kind === "scheme") problems.push(`${href} at ${where} is a scheme the kit does not use; links are tel:, mailto:, https:// or a file in the folder`);
      else if (ref.kind === "escapes") problems.push(`${href} at ${where} climbs above the site folder, so it goes nowhere once published`);
      else if (!ref.exists) problems.push(`${href} at ${where} is not a file when read from ${page.rel}${ref.rootRel ? "" : isHome ? "" : "; links on a sub-page are written from its own folder, so the stylesheet is ../styles.css"}`);
      else {
        if (ref.onDisk) problems.push(casedWrong(ref, where));
        if (ref.needsSlash) problems.push(`${href} at ${where} is a page link without its slash; write ${href}/ so every host serves the same address`);
        if (ref.isPage && ref.target) {
          pageLinks.push(ref.target);
          if (ref.frag && !ref.target.ids.has(ref.frag)) problems.push(`${href} at ${where} asks for #${ref.frag} on ${ref.target.site}, and nothing on that page has that id`);
        }
      }
    }
    add("Links", "href", "Every link", problems.length ? BLOCK : PASS, problems.length ? `${problems.length} broken` : `${linked.length} link${linked.length === 1 ? "" : "s"}, all of them go somewhere`, problems);

    if (is404) {
      // A host serves 404.html at whatever depth the missing address had, so
      // a relative link on it resolves from a folder that does not exist.
      const relative = [];
      for (const t of opens) {
        const raw = t.name === "link" || t.name === "a" || t.name === "area" ? t.attrs.href : t.attrs.src;
        if (raw === undefined) continue;
        const ref = resolveRef(page, raw, ctx);
        if (ref.kind === "local" && !ref.rootRel) relative.push(`<${t.name}> at ${at(t)} points at ${ref.href}; written as /${path.relative(folder, ref.file).split(path.sep).join("/").replace(/index\.html$/, "")}${ref.frag ? `#${ref.frag}` : ""} it works at any depth`);
      }
      add("Links", "not-found-links", "The 404 page links from the root", relative.length ? WARN : PASS, relative.length ? `${relative.length} relative link${relative.length === 1 ? "" : "s"}; a host serves this page at /any/missing/address/, where a relative link points at a folder that is not there` : "every link and file on it is root-relative, so it works at any depth", relative);
    }

    const telProblems = [];
    for (const { href, where } of tels) {
      const num = href.replace(/^(tel|sms):/, "");
      if (!/^\+?[0-9]+$/.test(num)) telProblems.push(`${href} at ${where}: a tel: link is digits and one optional leading +, nothing else`);
      else if (!num.startsWith("+")) telProblems.push(`${href} at ${where}: no country code, so it fails for anyone dialling from overseas`);
    }
    const telStatus = telProblems.length === 0 ? PASS : telProblems.some((p) => p.includes("nothing else")) || mode !== "design" ? BLOCK : WARN;
    add("Links", "tel", "Phone links", tels.length === 0 ? (isHome ? WARN : PASS) : telStatus, tels.length === 0 ? `no tel: link on ${isHome ? "the page" : "this page"}` : telProblems.length ? `${telProblems.length} of ${tels.length} malformed` : `${tels.length} tel: link${tels.length === 1 ? "" : "s"}, all with a country code`, telProblems);

    const mailProblems = [];
    for (const { href, where } of mails) {
      const addr = href.slice(7).split("?")[0];
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(addr)) mailProblems.push(`${href} at ${where} is not a working email address`);
    }
    add("Links", "mailto", "Email links", mails.length === 0 ? (isHome ? WARN : PASS) : mailProblems.length ? BLOCK : PASS, mails.length === 0 ? `no mailto: link on ${isHome ? "the page" : "this page"}` : mailProblems.length ? `${mailProblems.length} malformed` : `${mails.length} mailto: link${mails.length === 1 ? "" : "s"}`, mailProblems);

    if (isHome) {
      const mapLink = linked.some((t) => /maps\.|map|openstreetmap|goo\.gl\/maps/i.test(decode(t.attrs.href || "")));
      add("Links", "map", "A link to a map", mapLink ? PASS : WARN, mapLink ? "present" : "no map link; for a shop or a cafe that is the second thing a visitor taps");
    }

    // A menu or a price list is a page, and a PDF may be a download beside
    // it. A nav item that opens a PDF hands a phone a file it cannot search,
    // scale or come back from.
    const navs = byName("nav");
    const inNav = (t) => navs.some((n) => t.index > n.index && t.index < closeIndex(tokens, n));
    const pdfs = byName("a").filter((t) => inNav(t) && /\.pdf(\?|#|$)/i.test(decode(t.attrs.href || "").split("?")[0]));
    if (navs.length) add("Links", "nav-pdf", "The nav never opens a PDF", pdfs.length ? BLOCK : PASS, pdfs.length ? `${pdfs.length} nav item${pdfs.length === 1 ? "" : "s"} point${pdfs.length === 1 ? "s" : ""} at a PDF` : "every nav item opens a page", pdfs.map((t) => `"${textBetween(tokens, tokens.indexOf(t)).slice(0, 30)}" at ${at(t)} opens ${decode(t.attrs.href)}; make it an HTML page and offer the PDF as a download on that page`));
  }

  // -- No external requests ------------------------------------------------
  {
    const problems = [];
    const notes = [];
    for (const t of opens) {
      const rel = (t.attrs.rel || "").toLowerCase();
      const url = t.name === "link" ? t.attrs.href : t.attrs.src;
      const fetched = (t.name === "link" && /stylesheet|preload|preconnect|dns-prefetch/.test(rel)) || ["script", "img", "source", "iframe", "video", "audio", "embed", "object"].includes(t.name);
      if (!fetched || !url) continue;
      if (/^https?:|^\/\//.test(decode(url))) problems.push(`<${t.name}> at ${at(t)} loads ${decode(url).slice(0, 70)} from the internet`);
      else if (t.name !== "img") {
        const ref = resolveRef(page, url, ctx);
        if (ref.kind === "local" && !ref.exists) problems.push(`<${t.name}> at ${at(t)} loads ${decode(url)}, which is not a file when read from ${page.rel}${isHome ? "" : "; a sub-page reaches the root stylesheet as ../styles.css"}`);
        else if (ref.kind === "escapes") problems.push(`<${t.name}> at ${at(t)} loads ${decode(url)} from above the site folder`);
        else if (ref.kind === "local" && ref.onDisk) problems.push(`<${t.name}> loads ${casedWrong(ref, at(t))}`);
      }
      if (t.attrs.srcset && /https?:|\/\//.test(t.attrs.srcset)) problems.push(`<${t.name}> srcset at ${at(t)} loads from the internet`);
    }
    const iframes = byName("iframe");
    if (iframes.length) notes.push(`${iframes.length} iframe${iframes.length === 1 ? "" : "s"}; only a map or a booking widget the owner asked for belongs here`);
    add("Requests", "external", "Nothing loaded from the internet", problems.length ? BLOCK : notes.length ? WARN : PASS, problems.length ? `${problems.length} external or missing request${problems.length === 1 ? "" : "s"}` : notes.length ? notes[0] : "every file the page needs sits beside it", [...problems, ...notes]);
  }

  {
    const scripts = byName("script").filter((t) => !t.attrs.src && !/ld\+json/i.test(t.attrs.type || ""));
    const lines = scripts.reduce((n, t) => n + (t.rawText || "").split(/\r?\n/).filter((l) => l.trim()).length, 0);
    // A showcase or interactive site ships its own script on purpose; what it
    // may ship is counted across the whole site by js-budget.
    if (tier !== "brochure") add("Requests", "js", "JavaScript", PASS, `${lines === 0 ? "none" : `${lines} lines`} inline; the weight of all the script is counted across the site`);
    else add("Requests", "js", "JavaScript", lines === 0 ? PASS : lines <= 20 ? PASS : WARN, lines === 0 ? "none, which is the point" : `${lines} lines${lines > 20 ? ", and the contract allows twenty for a nav toggle or a call bar" : ""}`);
  }

  // -- Interactive tier: every control has a name -------------------------------
  if (tier === "interactive") {
    const labels = byName("label").map((l) => ({ l, text: textBetween(tokens, tokens.indexOf(l)), end: closeIndex(tokens, l) }));
    const ids = new Set(opens.filter((t) => t.attrs.id).map((t) => t.attrs.id));
    const controls = opens.filter((t) => {
      if (["button", "select"].includes(t.name)) return true;
      if (t.name === "input") return !/^hidden$/i.test(t.attrs.type || "");
      return /^(tab|slider)$/i.test(t.attrs.role || "");
    });
    const problems = [];
    for (const t of controls) {
      if ((t.attrs["aria-label"] || "").trim()) continue;
      if ((t.attrs["aria-labelledby"] || "").split(/\s+/).some((id) => ids.has(id))) continue;
      const type = (t.attrs.type || "").toLowerCase();
      if (t.name === "input" && /^(submit|button|reset)$/.test(type) && (t.attrs.value || "").trim()) continue;
      if (t.name === "input" && type === "image" && (t.attrs.alt || "").trim()) continue;
      if (t.name !== "input" && t.name !== "select") {
        const inner = tokensInside(tokens, t);
        if (textBetween(tokens, tokens.indexOf(t)) || inner.some((x) => x.type === "open" && x.name === "img" && (x.attrs.alt || "").trim())) continue;
      }
      if (t.attrs.id && labels.some((x) => x.l.attrs.for === t.attrs.id && x.text)) continue;
      if (labels.some((x) => x.text && t.index > x.l.index && t.index < x.end)) continue;
      const how = t.attrs.role ? `[role=${t.attrs.role}]` : t.name === "input" ? `input[type=${type || "text"}]` : t.name;
      problems.push(`<${how}> at ${at(t)} has no name a screen reader can read; give it visible text, an aria-label, or a <label for="${t.attrs.id || "its-id"}"> beside it`);
    }
    add("Accessibility", "controls-named", "Every control has a name", problems.length ? BLOCK : PASS, problems.length ? `${problems.length} control${problems.length === 1 ? "" : "s"} with no name` : `${controls.length} control${controls.length === 1 ? "" : "s"}, each one named`, problems);
  }

  // -- Content, on this page ------------------------------------------------
  {
    const headings = opens
      .filter((t) => /^h[1-6]$/.test(t.name))
      .map((t) => ({ t, text: textBetween(tokens, tokens.indexOf(t)) }))
      .filter((h) => h.text);
    // A template heading is one of the phrases, not anything within two words
    // of one. The old distance rule flagged "What clients say" and "How we
    // work" -- two of the three headings AGENTS.md recommends by name -- and
    // told the owner each was two words from "what we do", which is not the
    // phrase either of them is nearest. A heading is a hit now when it is one
    // of the phrases word for word, or one of them with a single word added
    // ("Contact us"), and never when it turns the phrase around ("What we
    // don't do"). Everything else about a heading is the agent's judgment.
    const NEGATION = /^(no|not|never|dont|doesnt|wont|isnt)$/;
    const hits = [];
    for (const h of headings) {
      const w = words(h.text);
      if (w.length === 0 || w.length > 8) continue;
      if (RECOMMENDED_HEADINGS.some((r) => words(r).join(" ") === w.join(" "))) continue;
      const turned = w.some((x) => NEGATION.test(x));
      for (const banned of BANNED_HEADINGS) {
        const bw = words(banned);
        if (w.length > bw.length + 1) continue;
        if (turned && !bw.some((x) => NEGATION.test(x))) continue;
        let got = 0;
        for (const x of w) if (x === bw[got]) got++;
        if (got < bw.length) continue;
        const d = tokenDistance(w, bw);
        hits.push(`"${h.text}" at ${at(h.t)} is the template heading "${banned}"${d === 0 ? "" : " with a word added"}; name the thing the way the owner would say it out loud, which is what AGENTS.md means by "Reviews", "What clients say", "How we work"`);
        break;
      }
    }
    add("Content", "banned-headings", "Headings name real things", hits.length ? (mode === "design" ? BLOCK : WARN) : PASS, hits.length ? `${hits.length} template heading${hits.length === 1 ? "" : "s"}` : `${headings.length} heading${headings.length === 1 ? "" : "s"}, none of them a template heading`, hits);
  }

  {
    // A block of place names. Google's spam policy names "blocks of text
    // that list cities and regions that a web page is trying to rank for",
    // and the penalty is a manual action against the whole site.
    //
    // This reads the owner's own words and it cannot tell a suburb from a
    // weekday, so it says what it found and leaves the judgment where it
    // belongs. It used to block, and what it blocked was a cafe's opening
    // days, a list of coffee roasters and a delivery area that was true --
    // with no override flag anywhere, so the owner's only way past it was to
    // delete words they knew were right.
    const runs = placeRuns(page);
    add("Content", "place-names", "No block of place names", runs.length ? WARN : PASS, runs.length ? `${runs.length} run${runs.length === 1 ? "" : "s"} of names in a row, worth reading once` : "no list of suburbs or towns strung together", runs.map((r) => `${at(r.t)}: "${r.text.slice(0, 80)}" reads as ${r.count} names in a row. If they are suburbs the business is not in, that is the block Google's spam policy names and the penalty lands on the whole site: say the area in a sentence ("across the north shore, Chatswood to Hornsby") and give a real second premises its own page. If they are opening days, brands, qualifications, or places the business really goes, they are true and they stay`));
  }

  {
    // A closure notice that outlives the closure tells visitors the shop is shut
    // when it is open. data-expires holds the last day the notice should show.
    const dated = opens.filter((t) => "data-expires" in t.attrs);
    const problems = [];
    const live = [];
    for (const t of dated) {
      const raw = t.attrs["data-expires"];
      const day = calendarDay(raw);
      const text = textBetween(tokens, tokens.indexOf(t));
      const shown = text.length > 60 ? `${text.slice(0, 57)}...` : text;
      const sel = `${t.name}${t.attrs.id ? `#${t.attrs.id}` : ""}${(t.attrs.class || "").split(/\s+/).filter(Boolean).map((c) => `.${c}`).join("")}`;
      if (!day) problems.push(`${sel} at ${at(t)} has data-expires="${raw}", which is not a date the checker can read, so nothing is guarding "${shown}"; write it as YYYY-MM-DD, the last day the notice should still show, for example data-expires="2027-01-02"`);
      else if (day < today) problems.push(`${sel} at ${at(t)} says "${shown}" and its data-expires date, ${day}, has passed (today is ${today}); remove the notice, or if the closure has been extended change data-expires to the new last day; then remove the matching specialOpeningHoursSpecification entry in the JSON-LD and update Google Business Profile`);
      else live.push(day);
    }
    live.sort();
    add("Content", "notice-expiry", "Dated notices have not run out", problems.length ? BLOCK : PASS, problems.length ? `${problems.length} dated notice${problems.length === 1 ? "" : "s"} past their date or unreadable` : dated.length ? `${dated.length} dated notice${dated.length === 1 ? "" : "s"}, the first comes down after ${live[0]}` : "no dated notices", problems);
  }

  {
    // The same closure, said to Google: specialOpeningHoursSpecification in the
    // LocalBusiness block. Visitors never read it, so a stale entry is a warning.
    const entries = [];
    const walk = (n) => {
      if (Array.isArray(n)) return n.forEach(walk);
      if (!n || typeof n !== "object") return;
      const sp = n.specialOpeningHoursSpecification;
      if (sp) for (const e of [].concat(sp)) if (e && typeof e === "object") entries.push(e);
      if (n["@graph"]) walk(n["@graph"]);
    };
    for (const t of opens) {
      if (t.name !== "script" || !/ld\+json/i.test(t.attrs.type || "")) continue;
      try {
        walk(JSON.parse(t.rawText || ""));
      } catch {
        // the LocalBusiness check already blocks on a block that does not parse
      }
    }
    const problems = [];
    let current = 0;
    for (const e of entries) {
      const raw = e.validThrough;
      const name = e.name ? `"${String(e.name).slice(0, 40)}" ` : "";
      const span = `${e.validFrom ?? "?"} to ${raw ?? "?"}`;
      const day = typeof raw === "string" ? calendarDay(raw.slice(0, 10)) : null;
      if (!day) problems.push(`special hours ${name}(${span}) in the JSON-LD have a validThrough the checker cannot read; write it as YYYY-MM-DD or a full date-time such as 2027-01-02T23:59:00+08:00, or remove the entry`);
      else if (day < today) problems.push(`special hours ${name}(${span}) in the JSON-LD ended before today, ${today}, and Google still reads them; remove the specialOpeningHoursSpecification entry, or change validThrough if the closure has been extended`);
      else current++;
    }
    add("Content", "special-hours-expiry", "Special hours in the JSON-LD have not run out", problems.length ? WARN : PASS, problems.length ? `${problems.length} special-hours entr${problems.length === 1 ? "y" : "ies"} past or unreadable` : entries.length ? `${current} special-hours entr${current === 1 ? "y" : "ies"}, none past` : "none", problems);
  }

  if (progress.build === "astro") {
    // Astro reads { in a template as an expression. A brace in body copy
    // that was fine as HTML is a build error, or worse, silently evaluated.
    const body = byName("body")[0];
    const hits = [];
    for (const t of tokens) {
      if (t.type !== "text" || t.inside || !body || t.index < body.index) continue;
      if (/[{}]/.test(t.text)) hits.push(`line ${lineOf(html, t.index)}: "${t.text.trim().slice(0, 50)}"`);
    }
    add("Content", "astro-braces", "No bare braces in the copy", hits.length ? WARN : PASS, hits.length ? `${hits.length} text node${hits.length === 1 ? "" : "s"} with a { or }` : "no brace in the body copy", hits.map((h) => `${h}; in an Astro file write &#123; and &#125;, or the build reads it as code`));
  }

  return { checks: out, pageLinks };
};

/**
 * The checks that read the whole folder: the stylesheet, the fonts, the
 * weight, the owner's private list, and everything that only makes sense
 * across pages. `home` is the home page, which the README and the layout
 * checks read against.
 */
const siteChecks = (ctx) => {
  const { folder, mode, files, designReadme, pages, progress, tier } = ctx;
  const home = pages.find((p) => p.isHome);
  const { html, tokens, opens } = home;
  const out = [];
  const add = (group, id, name, status, detail = "", findings = []) => out.push({ group, id, name, status, detail, findings, page: null });
  const sections = opens.filter((t) => t.name === "section" && t.attrs.id);

  {
    // robots.txt, and once the folder has a sitemap, the Sitemap: line that
    // points crawlers at it. A site that moved keeps the old address in that
    // line and nothing said so, so the address is read here too.
    const p = path.join(folder, "robots.txt");
    const sitemapPath = path.join(folder, "sitemap.xml");
    if (mode === "design") add("Head", "robots", "robots.txt", SKIP, "a design folder does not carry one; the build step writes it into site/");
    else if (!exists(p)) add("Head", "robots", "robots.txt", BLOCK, "missing from the folder");
    else if (!exists(sitemapPath)) add("Head", "robots", "robots.txt", PASS, "present; there is no sitemap yet, so there is nothing for a Sitemap: line to point at");
    else {
      const said = read(p).split(/\r?\n/).map((l) => /^\s*sitemap\s*:(.*)$/i.exec(l)).filter(Boolean).map((m) => m[1].trim());
      const origins = new Set();
      for (const m of read(sitemapPath).matchAll(/<loc>\s*([^<]+?)\s*<\/loc>/gi)) {
        try {
          origins.add(new URL(decode(m[1])).origin);
        } catch {}
      }
      let here = null;
      try {
        here = progress.live ? new URL(progress.live).origin : null;
      } catch {}
      if (!here && origins.size === 1) here = [...origins][0];
      const want = here ? `${here}/sitemap.xml` : "https://<the site's address>/sitemap.xml";
      const notes = [];
      if (!said.length) notes.push(`robots.txt has no Sitemap: line and sitemap.xml is there; add Sitemap: ${want} as the last line, so a crawler that starts at robots.txt finds the sitemap`);
      for (const raw of said) {
        let u = null;
        try {
          u = new URL(raw);
        } catch {}
        if (!u || u.protocol !== "https:") {
          notes.push(`robots.txt says Sitemap: ${raw}, which is not a full https:// address; write it as ${want}`);
          continue;
        }
        const samePlace = origins.has(u.origin) || (here !== null && u.origin === here);
        if (!samePlace || u.pathname !== "/sitemap.xml") notes.push(`robots.txt says Sitemap: ${raw} and the sitemap's own addresses are on ${origins.size ? [...origins].join(" and ") : "an address this file could not read"}; change the line to Sitemap: ${here ? `${here}/sitemap.xml` : `${u.origin}/sitemap.xml`}`);
      }
      add("Head", "robots", "robots.txt", notes.length ? WARN : PASS, notes.length ? notes[0] : `present, and its Sitemap: line points at ${said[0]}`, notes);
    }
  }

  // -- Stylesheets and fonts stay in the folder -----------------------------
  {
    const problems = [];
    const notes = [];
    const fine = [];
    for (const css of files.filter((f) => f.rel.endsWith(".css"))) {
      const text = read(css.path);
      for (const m of text.matchAll(/@import\s+(?:url\()?["']?(https?:|\/\/)/g)) problems.push(`${css.rel} imports a stylesheet from the internet`);
      for (const m of text.matchAll(/url\(\s*["']?(https?:\/\/|\/\/)([^)"']+)/g)) problems.push(`${css.rel} loads ${m[1]}${m[2].slice(0, 50)} from the internet`);
      for (const m of text.matchAll(/@font-face[\s\S]{0,400}?url\(\s*["']?([^)"']+)/g)) {
        const f = m[1].split(/[?#]/)[0];
        if (/^https?:|^\/\//.test(f)) continue;
        if (f.startsWith("data:")) {
          notes.push(`a font is built into ${css.rel} as a data: URL`);
          continue;
        }
        const abs = path.join(path.dirname(css.path), f);
        if (!exists(abs)) problems.push(`${css.rel} uses the font file ${f}, which is not in the folder`);
        else {
          const kb = fs.statSync(abs).size / 1024;
          if (kb > 40) notes.push(`the font ${f} is ${Math.round(kb)} KB, and the rule is under 40 KB subset`);
          else fine.push(`self-hosted font ${f}, ${Math.round(kb)} KB, in the folder as the contract allows`);
        }
      }
    }
    add("Requests", "external-css", "The stylesheet asks the internet for nothing", problems.length ? BLOCK : notes.length ? WARN : PASS, problems.length ? `${problems.length} external request${problems.length === 1 ? "" : "s"}` : notes.length ? notes[0] : fine.length ? fine[0] : "no import, no url() and no font from another server", [...problems, ...notes, ...fine]);
  }

  // -- Content -------------------------------------------------------------
  const textFiles = files.filter((f) => /\.(html|css|svg|txt|json|webmanifest|m?js|xml)$/i.test(f.rel));
  {
    const problems = [];
    const list = mode === "design" ? LEFTOVERS : [...LEFTOVERS, ...SAMPLE_LEFTOVERS];
    for (const f of textFiles) {
      // Source code uses words like "placeholder" and .test() legitimately.
      // Scripts still go through the exact sample and private-value scans.
      if (/\.m?js$/i.test(f.rel)) continue;
      const text = read(f.path);
      for (const { re, what } of list) {
        const lines = text.split(/\r?\n/);
        lines.forEach((l, i) => {
          if (re.test(l)) problems.push(`${f.rel} line ${i + 1}: ${what} in "${l.trim().slice(0, 70)}"`);
        });
      }
    }
    add("Content", "leftovers", "No leftovers", problems.length ? BLOCK : PASS, problems.length ? `${problems.length} found` : "no lorem, no TODO, no placeholder, no sample domains", problems);
  }

  {
    // The chosen design's "Replace these" table: every sample detail, gone.
    if (mode === "design") add("Content", "replace-these", "Sample details replaced", SKIP, "this is the design itself, so the sample details belong here");
    else if (Object.hasOwn(ctx.siteConfig, "template") && (!designReadme || !replaceThese(designReadme.text).length)) {
      add("Content", "replace-these", "Sample details replaced", BLOCK, "The template in site.json needs a design folder name with a Replace these table. Check the original design name and restore its README.");
    }
    else if (!designReadme) add("Content", "replace-these", "Sample details replaced", WARN, "no design named on the Template: line under ## Decisions in content/brief.md, so the sample details cannot be checked");
    else {
      const samples = replaceThese(designReadme.text);
      // What the page says, not what the editor shows: comments are left out
      // here and only here. Everything else (copy, attributes, JSON-LD, the
      // manifest, the text files) is still searched.
      // The machine-readable source name (e.g. marlow-roasters) can itself
      // contain the sample brand. Still check all other site.json values.
      const { template, ...otherConfig } = ctx.siteConfig;
      const hay = textFiles.map((f) => ({
        rel: f.rel,
        ...haystack(f.rel === "site.json" ? JSON.stringify(otherConfig) : withoutComments(f.rel, read(f.path))),
      }));
      const ours = path.join(ROOT, "content", "these-are-ours.local.md");
      const confirmed = exists(ours) ? theseAreOursValues(read(ours)).map(sameWords) : [];
      const hits = [];
      const kept = [];
      for (const s of samples) {
        // Case-insensitive, entity-decoded and percent-decoded, so a sample
        // name set in capitals by text-transform, written &#8217; or carried
        // in a mailto: subject is still found.
        const h = somewhereIn(hay, s);
        if (!h) continue;
        // Only a value the owner has written down, word for word, is theirs.
        // A longer sample that merely contains it is a different row.
        if (confirmed.includes(sameWords(s))) kept.push(`"${s}" (${h.rel})`);
        else hits.push(`${h.rel}: "${s}" is still on the page, from ${designReadme.name}`);
      }
      const yours = kept.length ? `; ${kept.length} confirmed as yours in content/these-are-ours.local.md: ${kept.join(", ")}` : "";
      const how = hits.length ? ". Replace each with your own. If one is already true of your business (real opening hours can match a sample's), copy it exactly as it is written below into content/these-are-ours.local.md as a list item, and it passes and is named here every run. Never for a name, phone, email or address you have not changed" : "";
      add("Content", "replace-these", "Sample details replaced", hits.length ? BLOCK : PASS, hits.length ? `${hits.length} of ${samples.length} sample details left${yours}${how}` : `${samples.length} sample details from ${designReadme.name}, none left${yours}`, hits);
    }
  }

  {
    // The other direction, on a design: every row of "Replace these" is a
    // promise that this string is in the folder and has to go. A row that
    // matches nothing is a contract the checker cannot enforce, and nobody
    // notices, because the check it feeds passes by finding nothing.
    if (mode !== "design" || !designReadme) add("Content", "replace-rows", "Every Replace these row is real", SKIP, "checked on a design, where the README and the folder ship together");
    else {
      const samples = replaceThese(designReadme.text);
      const hay = textFiles.map((f) => ({ rel: f.rel, ...haystack(read(f.path)) })).filter((f) => !/README\.md$/i.test(f.rel));
      // A row is satisfied by the whole string, by the part before a trailing
      // ellipsis where the README has shortened a long one, or by the longest
      // piece of a list cell ("Mon, Tue, Wed" or "Coffee / The kitchen").
      const found = (s) => {
        if (somewhereIn(hay, s)) return true;
        const head = s.replace(/\s*(…|\.\.\.)\s*$/, "");
        if (head !== s && head.length >= 12 && somewhereIn(hay, head)) return true;
        const parts = s
          .split(/\s+\/\s+|,\s+/)
          .map((p) => p.trim())
          .filter((p) => p.length >= 8)
          .sort((a, b) => b.length - a.length);
        return parts.some((p) => somewhereIn(hay, p));
      };
      const missing = samples.filter((s) => !found(s)).map((s) => `"${s}" is in the Replace these table and nowhere in the folder, so it greps for nothing and the owner is told to replace something that is not there`);
      add("Content", "replace-rows", "Every Replace these row is real", missing.length ? WARN : samples.length ? PASS : WARN, missing.length ? `${missing.length} of ${samples.length} rows match nothing in the folder` : samples.length ? `${samples.length} row${samples.length === 1 ? "" : "s"}, every one a string that is really in the folder` : "the README has no Replace these table", missing);
    }
  }

  {
    // The README names sections. Every id it names has to be an id on the
    // page, and everything the markup marks optional has to be written down,
    // because the optional-section paragraph is what an owner acts on.
    const sectionIds = new Set(sections.map((t) => t.attrs.id));
    const optionalIds = opens.filter((t) => "data-optional" in t.attrs && t.attrs.id).map((t) => t.attrs.id);
    if (!designReadme) add("Content", "readme-sections", "The README names real sections", SKIP, "no design README to read");
    else {
      const md = designReadme.text;
      const problems = [];
      const named = new Set();
      const claim = /##\s*Optional sections\s*\n([\s\S]*?)(?=\n##\s|$)/i.exec(md);
      const zones = [];
      if (claim) zones.push({ where: "the Optional sections paragraph", text: claim[1] });
      for (const m of md.matchAll(/^\s*(?:[-*]\s*)?\**Sections:\**\s*(.+)$/gim)) zones.push({ where: "the Sections: line", text: m[1] });
      for (const z of zones) {
        // Only sentences that assert a section is there. A paragraph is
        // allowed to suggest a section the design does not have ("put it in a
        // `proof` section"); it is not allowed to say one of its own sections
        // stays, goes or carries data-optional when there is no such id.
        for (const sentence of z.text.split(/(?<=[.:])\s+|\n/)) {
          if (!/\b(carr(y|ies)|stays?|delet|cut|remove|keep)\w*\b/i.test(sentence)) continue;
          for (const m of sentence.matchAll(/`([a-z][a-z0-9-]{1,20})`/g)) {
            const id = m[1];
            if (id === "data-optional") continue;
            if (!KNOWN_SECTIONS.has(id) && !sectionIds.has(id)) continue; // a class or a file name, not a section
            named.add(id);
            if (!sectionIds.has(id)) problems.push(`${z.where} says \`${id}\` stays, goes or carries data-optional, and no section on the page has that id`);
          }
        }
      }
      if (claim) {
        const said = new Set();
        for (const line of claim[1].split(/\n\s*\n/)) {
          if (!/data-optional|optional/i.test(line)) continue;
          for (const m of line.matchAll(/`([a-z][a-z0-9-]{1,20})`/g)) if (sectionIds.has(m[1])) said.add(m[1]);
        }
        for (const id of optionalIds) if (!said.has(id)) problems.push(`the markup marks \`${id}\` data-optional and the Optional sections paragraph never names it`);
        for (const id of said) if (sectionIds.has(id) && !optionalIds.includes(id) && new RegExp("`" + id + "`[^.\\n]{0,40}(carries|carry|both carry)[^.\\n]{0,20}data-optional", "i").test(claim[1])) problems.push(`the README says \`${id}\` carries data-optional and the markup does not`);
      } else if (mode === "design") problems.push("there is no ## Optional sections section in the README, so nobody is told which sections can go");
      add("Content", "readme-sections", "The README names real sections", problems.length ? (mode === "design" ? BLOCK : WARN) : PASS, problems.length ? `${problems.length} claim${problems.length === 1 ? "" : "s"} the markup does not bear out` : `${named.size} section${named.size === 1 ? "" : "s"} named in the README, each one an id on the page`, problems);
    }
  }

  // -- Layout hazards in the CSS ------------------------------------------
  {
    const problems = [];
    const notes = [];
    for (const f of files.filter((x) => x.rel.endsWith(".css"))) {
      const text = read(f.path);
      const lines = text.split(/\r?\n/);
      lines.forEach((l, i) => {
        for (const m of l.matchAll(/(?:^|[;{\s])(min-width|width)\s*:\s*(\d{3,4})px/g)) {
          const px = Number(m[2]);
          if (px > 320 && !/max-width|min-width\s*:\s*\d+px\s*\)/.test(l)) problems.push(`${f.rel} line ${i + 1}: ${m[1]}: ${px}px is wider than a small phone`);
        }
      });
      // nowrap, with the words it holds, so the reviewer can judge it here
      // rather than by opening the file and working out what the rule hits.
      for (const m of text.matchAll(/white-space\s*:\s*nowrap/g)) {
        const at = `${f.rel} line ${lineOf(text, m.index)}`;
        const sel = ruleSelector(text, m.index);
        let what = "";
        if (sel) {
          const said = matchedText(sel, tokens);
          if (said.length) {
            what = `holding ${said.map((s) => `"${s}"`).join(", ")}`;
          } else {
            const other = pages
              .filter((p) => !p.isHome)
              .map((p) => ({ site: p.site, said: matchedText(sel, p.tokens) }))
              .filter((x) => x.said.length);
            if (other.length) {
              const first = other[0];
              const extra = other.length > 1 ? ` (+${other.length - 1} more)` : "";
              what = `holding ${first.said.map((s) => `"${s}"`).join(", ")} on ${first.site}${extra}`;
            } else {
              what = "nothing on any page matches it";
            }
          }
        }
        notes.push(`${at}: white-space: nowrap on ${sel || "an unnamed rule"}${what ? `, ${what}` : ""}; safe on a short label, a blocker on anything that can grow`);
      }
    }
    add("Layout", "fixed-widths", "No fixed widths that break a phone", problems.length ? BLOCK : notes.length ? WARN : PASS, problems.length ? `${problems.length} fixed width${problems.length === 1 ? "" : "s"} over 320px` : notes.length ? `${notes.length} nowrap rule${notes.length === 1 ? "" : "s"} to keep an eye on` : "nothing pinned wider than a phone", [...problems, ...notes]);
    const maxWidth = files.filter((x) => x.rel.endsWith(".css")).some((f) => /img[^{]*\{[^}]*max-width\s*:\s*100%/.test(read(f.path)) || /max-width\s*:\s*100%/.test(read(f.path)));
    add("Layout", "img-fluid", "Images shrink to fit", maxWidth ? PASS : WARN, maxWidth ? "max-width: 100% is set" : "no max-width: 100% on images, so one wide photo can push the page sideways");
  }

  {
    // A CSS hex escape eats the space that ends it: content: "\00B7 " draws
    // the dot with no space after it. Everybody writing a ::before makes this
    // one once, and nobody sees it by reading the source.
    const notes = [];
    for (const f of files.filter((x) => x.rel.endsWith(".css"))) {
      const text = read(f.path);
      for (const m of text.matchAll(/content\s*:\s*([^;}]*)/g)) {
        for (const e of m[1].matchAll(/\\[0-9a-fA-F]{1,6} (?=[^\s])/g)) notes.push(`${f.rel} line ${lineOf(text, m.index)}: the escape "${e[0].trim()}" swallows the space written after it, so ${m[1].trim().slice(0, 40)} draws with no gap; write \\0000A0 or a second space`);
      }
    }
    add("Layout", "css-escape", "A CSS escape keeps its space", notes.length ? WARN : PASS, notes.length ? `${notes.length} escape${notes.length === 1 ? "" : "s"} that eat the space after them` : "no hex escape in a content value loses its space", notes);
  }

  {
    // Motion is a decision: none, said so, or at most three named in the README.
    let count = 0;
    const where = [];
    for (const f of files.filter((x) => x.rel.endsWith(".css"))) {
      const text = read(f.path).replace(/\/\*[\s\S]*?\*\//g, "");
      const t = [...text.matchAll(/(?:^|[;{\s])(transition|animation)\s*:/g)];
      count += t.length;
      if (t.length) where.push(`${f.rel}: ${t.length}`);
    }
    const motion = designReadme && /##\s*Motion\s*\n([\s\S]*?)(\n##\s|$)/i.exec(designReadme.text);
    const declared = motion ? motion[1].trim().length > 30 : false;
    let status = PASS;
    let detail = `${count} transition or animation declaration${count === 1 ? "" : "s"}`;
    if (count === 0) {
      status = declared || !designReadme ? PASS : WARN;
      detail = declared ? "none, and the README says that is the decision" : "none at all";
    } else if (count > 3) {
      status = mode === "design" ? BLOCK : WARN;
      detail = `${count} transition or animation declarations; at most three, each named in the README under ## Motion`;
    } else if (!declared && designReadme) {
      status = WARN;
      detail = `${count} declaration${count === 1 ? "" : "s"} and no ## Motion section in ${designReadme.name}'s README saying what they do`;
    }
    // The README states a number. The tool already knows the real one, so a
    // README that has drifted from the stylesheet says so here.
    const said = motion ? declaredMotionCount(motion[1]) : null;
    if (said !== null && said !== count) {
      if (status === PASS) status = WARN;
      detail = `${count} transition or animation declaration${count === 1 ? "" : "s"} in the stylesheet, and ${designReadme.name}'s README says ${said}`;
      where.push(`the ## Motion section says ${said} and styles.css has ${count}; whichever is right, the other one is what an owner reads before changing it`);
    }
    add("Layout", "motion", "Motion is declared", status, detail, where);
  }

  if (tier !== "brochure") out.push(...tierChecks(ctx));

  // -- Weight --------------------------------------------------------------
  {
    const total = files.reduce((n, f) => n + f.size, 0);
    const problems = [];
    const notes = [];
    if (total > 2 * 1024 * 1024) problems.push(`the whole folder is ${(total / 1048576).toFixed(1)} MB and the ceiling is 2 MB`);
    for (const f of files) {
      const ext = path.extname(f.rel).toLowerCase();
      if (IMAGE_EXT.has(ext) && ext !== ".svg" && f.size > 600 * 1024) problems.push(`${f.rel} is ${Math.round(f.size / 1024)} KB; anything over 600 KB goes back through the image step`);
      if (f.rel === "styles.css" && f.size > 25 * 1024 && ctx.tier === "brochure") (mode === "design" ? problems : notes).push(`styles.css is ${Math.round(f.size / 1024)} KB and the contract says under 25 KB`);
      if (/\.html?$/i.test(f.rel) && f.size > 20 * 1024) (mode === "design" ? problems : notes).push(`${f.rel} is ${Math.round(f.size / 1024)} KB and the contract says under 20 KB a page`);
      if (FONT_EXT.has(ext) && f.size > 40 * 1024) notes.push(`${f.rel} is ${Math.round(f.size / 1024)} KB; a subset display face wants to be under 40 KB`);
    }
    add("Weight", "sizes", "File sizes", problems.length ? BLOCK : notes.length ? WARN : PASS, problems.length ? problems[0] : `${files.length} file${files.length === 1 ? "" : "s"}, ${Math.round(total / 1024)} KB in total`, [...problems, ...notes]);
  }

  {
    // A card is a picture of words, and a picture does not change when the
    // words do. Every card the kit draws carries the h1 that was on the page
    // when it was drawn, so a promise rewritten after the card was made is
    // caught here rather than the day somebody shares the link. A photograph
    // the owner put there carries nothing and is nobody's business but theirs.
    const cards = files.filter((f) => /\.png$/i.test(f.rel)).map((f) => ({ file: f, words: cardWords(f.path) })).filter((c) => c.words && c.words.h1 !== undefined);
    if (mode === "design" || !cards.length) add("Content", "card-words", "The card says what the page says", SKIP, mode === "design" ? "a design folder carries no card" : "no card drawn by the kit in the folder");
    else {
      const stale = [];
      for (const c of cards) {
        const page = pages.find((p) => p.site === c.words.page) || home;
        const h1 = page.opens.find((t) => t.name === "h1");
        const now = h1 ? textBetween(page.tokens, page.tokens.indexOf(h1)).trim() : "";
        if (now && c.words.h1 && now !== c.words.h1)
          stale.push(`${c.file.rel} was drawn on ${c.words.drawn} from "${c.words.h1}" and ${page.site} now says "${now}"; run node tools/social-card.mjs again, or the card a friend sees still carries the old words`);
        // The card carries the way to act, and a phone number changes more
        // often than a promise does. If the words on it are not on the page
        // any more, the card is sending people somewhere the page does not.
        else if (c.words.action && !somewhereIn([haystack(page.html)], c.words.action))
          stale.push(`${c.file.rel} says "${c.words.action}" and ${page.site} does not say that any more; run node tools/social-card.mjs again, or the card a friend sees still carries the old number`);
      }
      add("Content", "card-words", "The card says what the page says", stale.length ? WARN : PASS, stale.length ? stale[0] : `${cards.length} card${cards.length === 1 ? "" : "s"}, each drawn from the page it belongs to as it reads now`, stale);
    }
  }

  // -- Never publish -------------------------------------------------------
  {
    const p = path.join(ROOT, "content", "never-publish.local.md");
    if (mode === "design") add("Privacy", "never-publish", "Never publish", SKIP, "a design has no owner behind it yet");
    else if (!exists(p))
      add("Privacy", "never-publish", "Never publish", WARN, "content/never-publish.local.md has not been written, so nothing was checked. The discover step writes the real values there, the file stays out of git, and this check reads it every session after");
    else {
      const values = neverPublishValues(read(p));
      const hits = [];
      const hay = textFiles.map((f) => ({ rel: f.rel, ...haystack(read(f.path)) }));
      for (const v of values) {
        // Decoded as well as literal: a surname written &#8217; or a number
        // percent-encoded in a mailto: subject is still published.
        const h = somewhereIn(hay, v);
        if (h) hits.push(`${h.rel}: "${v}" is on the published page and the brief says it must not be`);
      }
      add("Privacy", "never-publish", "Never publish", hits.length ? BLOCK : values.length ? PASS : WARN, hits.length ? `${hits.length} value${hits.length === 1 ? "" : "s"} that must not be published` : values.length ? `${values.length} value${values.length === 1 ? "" : "s"} checked, none of them on the page` : "the file is there but lists no values", hits);
    }
  }

  {
    // A phone writes where it was standing into every picture it takes, and
    // for a business run out of a house that coordinate is the home address.
    // A warning and not a blocker: the agent reads it and judges, because a
    // photograph of a shopfront at a public address is nobody's secret, and
    // an owner is never left unable to publish over it.
    const photos = files.filter((f) => /\.(jpe?g|png)$/i.test(f.rel));
    const located = [];
    for (const f of photos) {
      let what = null;
      try {
        what = locationIn(fs.readFileSync(f.path));
      } catch {
        what = null;
      }
      if (what) {
        const fromRoot = path.relative(ROOT, f.path).split(path.sep).join("/");
        const where = fromRoot.startsWith("..") ? `${path.basename(folder)}/${f.rel}` : fromRoot;
        located.push(`${f.rel} carries ${what}; run node tools/strip-exif.mjs ${where} and the coordinates come out without the picture changing`);
      }
    }
    if (!photos.length) add("Privacy", "photo-location", "Photographs carry no location", SKIP, "no photographs in the folder yet");
    else
      add(
        "Privacy",
        "photo-location",
        "Photographs carry no location",
        located.length ? WARN : PASS,
        located.length
          ? `${located.length} of ${photos.length} photograph${photos.length === 1 ? "" : "s"} still carr${located.length === 1 ? "ies" : "y"} the coordinates the camera wrote. Read it against ## Never publish in the brief: a photo taken at a shop on a published street is one thing, a photo taken in the owner's own driveway is their home address, published`
          : `${photos.length} photograph${photos.length === 1 ? "" : "s"}, none of them carrying a location`,
        located,
      );
  }

  // -- Across the pages -----------------------------------------------------
  const content = pages.filter((p) => p.isContent);
  const one = pages.length === 1;

  {
    // The 404. Without one at the root, Cloudflare Pages assumes a
    // single-page app and answers every mistyped address with the home page
    // and a 200, so no broken link ever looks broken.
    const nf = pages.find((p) => p.is404);
    if (!nf) {
      if (mode === "design") add("Pages", "not-found", "A 404 page", WARN, "no 404.html in this design yet; the second-page contract asks every design to carry one (the header and nav, one sentence, the primary action, no meta refresh), and the build step writes it into site/ until then");
      else add("Pages", "not-found", "A 404 page", BLOCK, `no 404.html at the root of ${path.basename(folder)}/; without it Cloudflare Pages answers every mistyped address with the home page and a 200, so a broken link never looks broken. Write one from the design: the header and nav, one sentence, the primary action, no meta refresh`);
    } else {
      const problems = [];
      const notes = [];
      if (nf.opens.some((t) => t.name === "meta" && /refresh/i.test(t.attrs["http-equiv"] || ""))) problems.push('404.html carries <meta http-equiv="refresh">, which turns a not-found into a redirect and hides the broken link from the visitor and from Google; take it out');
      if (!nf.opens.some((t) => t.name === "nav")) notes.push("404.html has no <nav>, so a visitor who mistyped has nowhere to go; give it the same header as every other page");
      const contact = nf.opens.some((t) => t.name === "a" && /^(tel:|mailto:)|contact/i.test(decode(t.attrs.href || "")));
      if (!contact) notes.push("404.html has no way to get in touch: no tel: or mailto: link and no link to the contact section");
      add("Pages", "not-found", "A 404 page", problems.length ? BLOCK : notes.length ? WARN : PASS, problems.length ? problems[0] : notes.length ? notes[0] : "404.html at the root, with the nav and a way to get in touch, and no meta refresh", [...problems, ...notes]);
    }
  }

  {
    // _redirects, when there is one. A line with no status code is a 301 on
    // Netlify and a 302 on Cloudflare Pages: the same file, two meanings.
    const p = path.join(folder, "_redirects");
    if (!exists(p)) add("Pages", "redirects", "_redirects", SKIP, "no _redirects file, and none is needed until a published address moves");
    else {
      const CODES = { cloudflare: [200, 301, 302, 303, 307, 308], netlify: [200, 301, 302, 404, 410, 451], github: [] };
      const NAMES = { cloudflare: "Cloudflare Pages", netlify: "Netlify", github: "GitHub Pages" };
      const problems = [];
      const notes = [];
      let rules = 0;
      read(p).split(/\r?\n/).forEach((l, i) => {
        const s = l.trim();
        if (!s || s.startsWith("#")) return;
        rules++;
        const parts = s.split(/\s+/);
        const m = /^(\d{3})!?$/.exec(parts[parts.length - 1]);
        if (parts.length < 2) problems.push(`_redirects line ${i + 1}: "${s}" is not a from, a to and a status code`);
        else if (!m) problems.push(`_redirects line ${i + 1}: "${s}" has no status code at the end; without one Netlify sends a 301 and Cloudflare Pages a 302, so write the code you mean (301 for a page that has moved)`);
        else if (progress.host !== "github" && !CODES[progress.host].includes(Number(m[1]))) notes.push(`_redirects line ${i + 1}: ${m[1]} is not a code ${NAMES[progress.host]} supports (${CODES[progress.host].join(", ")}, per its docs on 2026-09-13)`);
      });
      if (progress.host === "github") notes.push("the Host line says GitHub Pages, which ignores _redirects; the file does nothing there");
      add("Pages", "redirects", "_redirects", problems.length ? BLOCK : notes.length ? WARN : PASS, problems.length ? `${problems.length} line${problems.length === 1 ? "" : "s"} without a status code` : notes.length ? notes[0] : `${rules} rule${rules === 1 ? "" : "s"}, each with a status code ${NAMES[progress.host]} supports${progress.hostSaid ? "" : " (no Host line in PROGRESS.md, so Cloudflare Pages is assumed)"}`, [...problems, ...notes]);
    }
  }

  {
    // Folder URLs. contact.html is /contact on Cloudflare Pages and
    // /contact/ on Netlify; contact/index.html is /contact/ on both.
    const wrong = pages.filter((p) => !p.isIndex && !p.is404);
    add("Pages", "folder-urls", "Every page is a folder with an index.html", wrong.length ? BLOCK : PASS, wrong.length ? `${wrong.length} page${wrong.length === 1 ? "" : "s"} named as a file` : one ? "one page" : `${pages.length} pages, each at an address that ends in /`, wrong.map((p) => {
      const dir = path.posix.dirname(p.rel);
      const stem = path.posix.basename(p.rel).replace(/\.html?$/i, "");
      const at = dir === "." ? stem : `${dir}/${stem}`;
      return `${p.rel} is served at /${at} on Cloudflare Pages and /${at}/ on Netlify; move it to ${at}/index.html so every host serves /${at}/, and link to it as ${at}/`;
    }));
  }

  {
    // Every page says what it is. Two pages with one title are one search
    // result fighting itself.
    const titles = new Map();
    const descs = new Map();
    for (const p of pages) {
      const i = p.tokens.findIndex((t) => t.type === "open" && t.name === "title");
      const title = i === -1 ? "" : textBetween(p.tokens, i);
      const m = p.opens.find((t) => t.name === "meta" && (t.attrs.name || "").toLowerCase() === "description");
      const d = decode(m?.attrs?.content || "").trim();
      if (title) (titles.get(title.toLowerCase()) || titles.set(title.toLowerCase(), []).get(title.toLowerCase())).push(p.site);
      if (d) (descs.get(d.toLowerCase()) || descs.set(d.toLowerCase(), []).get(d.toLowerCase())).push(p.site);
    }
    const problems = [];
    for (const [t, sites] of titles) if (sites.length > 1) problems.push(`the title "${t.slice(0, 50)}" is on ${sites.join(" and ")}; each page's title says what that page is`);
    for (const [d, sites] of descs) if (sites.length > 1) problems.push(`the same meta description is on ${sites.join(" and ")}; each page's description is its own sentence`);
    add("Pages", "unique-head", "Titles and descriptions differ per page", problems.length ? BLOCK : PASS, problems.length ? `${problems.length} shared` : one ? "one page" : `${pages.length} pages, each with its own title and description`, problems);
  }

  {
    // Every content page is linked from another. A page nothing points at is
    // a page nobody finds, Google included.
    const incoming = new Map(content.map((p) => [p, new Set()]));
    for (const [from, targets] of ctx.pageLinks) for (const t of targets) if (t !== from && incoming.has(t)) incoming.get(t).add(from.site);
    const orphans = content.filter((p) => !p.isHome && incoming.get(p).size === 0);
    add("Pages", "reachable", "Every page is linked from another page", orphans.length ? BLOCK : PASS, orphans.length ? `${orphans.length} page${orphans.length === 1 ? "" : "s"} nothing links to` : content.length === 1 ? "one page" : `${content.length} pages, each linked from at least one other`, orphans.map((p) => `${p.site} is linked from no other page, so a visitor and a search engine can only reach it by typing the address; put it in the nav, or link it from the page it belongs under`));
  }

  {
    // The sitemap: every content page, nothing else, nothing Google ignores.
    const p = path.join(folder, "sitemap.xml");
    if (!exists(p)) add("Pages", "sitemap", "sitemap.xml", SKIP, mode === "design" ? "a design folder does not carry one" : "none yet; the deploy step writes it once the site has an address");
    else {
      const xml = read(p);
      const problems = [];
      const notes = [];
      if (/<priority>/i.test(xml)) problems.push("the sitemap carries <priority>, which Google says it ignores; take it out");
      if (/<changefreq>/i.test(xml)) problems.push("the sitemap carries <changefreq>, which Google says it ignores; take it out");
      for (const m of xml.matchAll(/<lastmod>\s*([^<]*?)\s*<\/lastmod>/gi)) if (!/^\d{4}-\d{2}-\d{2}(T\d{2}:\d{2}(:\d{2}(\.\d+)?)?(Z|[+-]\d{2}:\d{2}))?$/.test(m[1])) notes.push(`<lastmod>${m[1]}</lastmod> is not a date Google reads (2026-09-13, or 2026-09-13T10:00:00+10:00); leave lastmod out unless it is the real date of the last change`);
      const listed = new Set();
      const locs = [...xml.matchAll(/<loc>\s*([^<]+?)\s*<\/loc>/gi)].map((m) => decode(m[1]));
      for (const loc of locs) {
        let u = null;
        try {
          u = new URL(loc);
        } catch {}
        if (!u || u.protocol !== "https:") {
          problems.push(`${loc} is not a full https:// address`);
          continue;
        }
        if (!u.pathname.endsWith("/")) problems.push(`${loc} does not end in /; a page's address is its folder`);
        if (progress.live && u.origin !== new URL(progress.live).origin) problems.push(`${loc} is on ${u.origin} and the Live URL line says the site is at ${progress.live}`);
        const pg = pages.find((x) => x.site === u.pathname || x.site === `${u.pathname}/`);
        if (!pg) problems.push(`${loc} is in the sitemap and there is no page at ${u.pathname}`);
        else if (!pg.isContent) problems.push(`${loc} is the 404 page, which never belongs in a sitemap`);
        else listed.add(pg);
      }
      for (const pg of content) if (!listed.has(pg)) problems.push(`${pg.site} is not in the sitemap`);
      add("Pages", "sitemap", "sitemap.xml", problems.length ? BLOCK : notes.length ? WARN : PASS, problems.length ? `${problems.length} problem${problems.length === 1 ? "" : "s"}` : notes.length ? notes[0] : `${locs.length} address${locs.length === 1 ? "" : "es"}, one per page, ending in /, nothing Google ignores`, [...problems, ...notes]);
    }
  }

  {
    // One business, one LocalBusiness block, unless the brief records a
    // second premises. Two blocks for one shop is two listings competing.
    const isBusiness = (n) => {
      const type = [].concat(n?.["@type"] || []).join(",");
      if (/LocalBusiness/i.test(type)) return true;
      if (/^(WebSite|WebPage|BreadcrumbList|Person|Article|FAQPage|Organization|ImageObject|Event|Product|Offer)$/i.test(type)) return false;
      return Boolean(n && typeof n === "object" && (n.telephone || n.address || n.openingHours || n.openingHoursSpecification || n.areaServed));
    };
    const blocks = [];
    let broken = null;
    for (const p of pages) {
      for (const t of p.opens) {
        if (t.name !== "script" || !/ld\+json/i.test(t.attrs.type || "")) continue;
        let data;
        try {
          data = JSON.parse(t.rawText || "");
        } catch (e) {
          broken = `${p.rel} line ${lineOf(p.html, t.index)}: the JSON-LD block does not parse (${String(e.message).slice(0, 40)}), so Google reads nothing from it`;
          continue;
        }
        const nodes = Array.isArray(data) ? data : Array.isArray(data?.["@graph"]) ? data["@graph"] : [data];
        for (const n of nodes) if (isBusiness(n)) blocks.push({ page: p, type: [].concat(n["@type"] || ["untyped"]).join("/") });
      }
    }
    const brief = path.join(ROOT, "content", "brief.md");
    const briefText = mode === "design" ? "" : exists(brief) ? read(brief) : "";
    const second = /second premises|two premises|second location|^\s*(?:[-*]\s*)?\**LocalBusiness\**\s*:/im.test(briefText);
    const list = blocks.map((b) => `${b.type} on ${b.page.site}`).join(", ");
    if (broken) add("Pages", "local-business", "One LocalBusiness block", BLOCK, broken);
    else if (!blocks.length) add("Pages", "local-business", "One LocalBusiness block", mode === "design" ? SKIP : PASS, mode === "design" ? "a design does not carry one" : "none yet; the deploy step writes one from the brief");
    else if (blocks.length === 1) add("Pages", "local-business", "One LocalBusiness block", PASS, list);
    else if (second) add("Pages", "local-business", "One LocalBusiness block", PASS, `${blocks.length} blocks (${list}), and the brief records a second premises`);
    else add("Pages", "local-business", "One LocalBusiness block", BLOCK, `${blocks.length} business blocks: ${list}`, [`one business is one LocalBusiness block, on the home page; content/brief.md was read for "second premises", "second location" or a "LocalBusiness:" line and has none. A suburb the business drives to is not a premises. If there really is a second shop, record it in the brief under ## Pages and give it its own page`]);
  }

  {
    // The header, the footer and the head boilerplate are copied onto every
    // page by hand until the generator is on. Compared as shapes: tags and
    // attributes, links resolved to their targets, and the parts a page is
    // meant to vary masked out.
    if (one) add("Pages", "chrome-drift", "The header and footer match on every page", SKIP, "one page");
    else {
      const mainId = home.opens.find((t) => t.name === "main")?.attrs?.id || "main";
      const sig = (t, page) => {
        const attrs = Object.entries(t.attrs)
          .filter(([k]) => k !== "aria-current")
          .map(([k, v]) => {
            // Wording is not shape: a label, a title or an alt may say
            // something different on each page.
            if (["aria-label", "title", "alt", "aria-description"].includes(k)) return k;
            if (k === "href" || k === "src") {
              const r = resolveRef(page, v, ctx);
              // A link to the top of a page and a link to that page are the
              // same link: the mark jumps to #main at home and to / elsewhere.
              const frag = (f) => (f && f !== mainId ? `#${f}` : "");
              return `${k}=${r.kind === "local" ? sitePathOf(r.file, folder) + frag(r.frag) : r.kind === "fragment" ? `${page.site}${frag(r.frag)}` : r.href}`;
            }
            if (k === "class") return `class=${v.split(/\s+/).filter((c) => c && !/current|active|here/i.test(c)).sort().join(" ")}`;
            return `${k}=${v}`;
          })
          .sort();
        return `${t.name}${attrs.length ? `[${attrs.join(" ")}]` : ""}`;
      };
      const shape = (page, name) => {
        const el = page.opens.find((t) => t.name === name);
        if (!el) return null;
        return tokensInside(page.tokens, el)
          .filter((t) => t.type === "open" || t.type === "close")
          .map((t) => (t.type === "close" ? `/${t.name}` : sig(t, page)));
      };
      const headShape = (page) => {
        const el = page.opens.find((t) => t.name === "head");
        if (!el) return null;
        return tokensInside(page.tokens, el)
          .filter((t) => t.type === "open" && ["meta", "link", "script"].includes(t.name))
          .filter((t) => !(/^(description|robots)$/i.test(t.attrs.name || "") || (t.attrs.property || "").startsWith("og:") || (t.attrs.rel || "").includes("canonical") || /ld\+json/i.test(t.attrs.type || "")))
          .map((t) => sig(t, page));
      };
      const problems = [];
      for (const part of ["header", "footer", "head"]) {
        const base = part === "head" ? headShape(home) : shape(home, part);
        if (!base) continue;
        for (const p of pages) {
          if (p.isHome) continue;
          const mine = part === "head" ? headShape(p) : shape(p, part);
          if (!mine) {
            problems.push(`${p.site} has no <${part}> and the home page does`);
            continue;
          }
          const a = base.join(" ");
          const b = mine.join(" ");
          if (a === b) continue;
          let k = 0;
          while (k < base.length && k < mine.length && base[k] === mine[k]) k++;
          problems.push(`${p.site}: the <${part}> is a different shape from the home page's, from ${mine[k] ? `<${mine[k].replace(/\[.*$/, "")}>` : "the end"} on (${mine.length} tags against ${base.length}); the same header and footer belong on every page, with only the current nav item and the links' relative paths changing`);
        }
      }
      add("Pages", "chrome-drift", "The header and footer match on every page", problems.length ? WARN : PASS, problems.length ? `${problems.length} difference${problems.length === 1 ? "" : "s"} from the home page` : `header, footer and head boilerplate are the same shape on all ${pages.length} pages`, problems);
    }
  }

  {
    // The phone number, the email and the street address, read out of the
    // header and footer of every page. The rest of the chrome is a shape, and
    // a shape that has drifted is a warning: the page still works. A contact
    // detail that has drifted is a working link to the wrong number, and
    // nothing on the page looks wrong. A live run reverted the number on
    // 404.html alone; the checker named it exactly, still said SITE READY,
    // and update committed and pushed it. So this one stops the run.
    // A street address only counts where an address line really ends: at a
    // comma, a full stop or the end of the run of text. Without that, "(02)
    // 9555-1234" running into the business name read as "9555-1234 Harbour
    // Lane", and a copyright line as "2026 Harbour Lane" -- and a copyright
    // year that differs by one page would then have stopped the run.
    const STREET = /\b\d+[a-z]?(?:[/-]\d+[a-z]?)?\s+[A-Z][A-Za-z'’.-]*(?:\s+[A-Z][A-Za-z'’.-]*){0,3}\s+(?:Street|St|Road|Rd|Avenue|Ave|Lane|Ln|Drive|Dr|Parade|Pde|Place|Pl|Court|Ct|Crescent|Cres|Highway|Hwy|Terrace|Tce|Boulevard|Blvd|Way|Close|Circuit|Cct|Esplanade|Esp|Square|Sq|Walk|Row|Mews|Quay|Wharf)\b/g;
    const digitsOf = (s) => (s.match(/\d/g) || []).join("");
    /** Every detail in the copied chrome, as what it means to a dialler and as the owner wrote it. */
    const details = (p) => {
      const out = { phone: new Map(), email: new Map(), address: new Map() };
      const chrome = [];
      for (const name of ["header", "footer", "address"]) for (const el of p.opens.filter((t) => t.name === name)) chrome.push(...tokensInside(p.tokens, el));
      for (const t of chrome) {
        if (t.type !== "open") continue;
        const href = decode(t.attrs?.href || "").trim();
        if (/^(tel|sms):/i.test(href)) {
          const num = href.replace(/^(tel|sms):/i, "");
          out.phone.set(digitsOf(num), num);
          const shown = textBetween(p.tokens, p.tokens.indexOf(t));
          if (digitsOf(shown).length >= 6) out.phone.set(digitsOf(shown), shown);
        } else if (/^mailto:/i.test(href)) {
          const addr = href.slice(7).split("?")[0].trim();
          out.email.set(addr.toLowerCase(), addr);
        }
      }
      for (const t of chrome) {
        if (t.type !== "text" || t.inside) continue;
        const line = decode(t.text).replace(/\s+/g, " ").trim();
        for (const m of line.matchAll(STREET)) {
          const after = line.slice(m.index + m[0].length);
          if (after && !/^\s*[,.]/.test(after)) continue;
          out.address.set(m[0].toLowerCase().replace(/[^a-z0-9]/g, ""), m[0]);
        }
      }
      return out;
    };
    if (one) add("Pages", "contact-drift", "The phone number, email and address are the same on every page", SKIP, "one page");
    else {
      const base = details(home);
      const problems = [];
      for (const [kind, label] of [
        ["phone", "phone number"],
        ["email", "email address"],
        ["address", "street address"],
      ]) {
        if (!base[kind].size) continue;
        const theirs = [...base[kind].values()].join(" and ");
        for (const p of pages) {
          if (p.isHome) continue;
          const odd = [...details(p)[kind]].filter(([key]) => !base[kind].has(key)).map(([, written]) => written);
          if (odd.length) problems.push(`the ${label} in the ${p.site} header or footer is ${odd.join(", written also as ")}, and the home page's is ${theirs}. A contact detail is copied onto every page, so a change to one is a change to all: put them back in step with each other before this goes live, because the link still works and nobody looking at the page can see which one is wrong`);
        }
      }
      const kinds = ["phone", "email", "address"].filter((k) => base[k].size).length;
      add("Pages", "contact-drift", "The phone number, email and address are the same on every page", problems.length ? BLOCK : kinds ? PASS : SKIP, problems.length ? `${problems.length} contact detail${problems.length === 1 ? "" : "s"} the home page does not carry` : kinds ? `${kinds} kind${kinds === 1 ? "" : "s"} of contact detail, the same on all ${pages.length} pages` : "no phone number, email or street address in the header or footer yet", problems);
    }
  }

  {
    // The nav. Five items stay visible on a phone; more hides behind a
    // button, and hidden navigation is the least discoverable there is.
    const header = opens.find((t) => t.name === "header");
    const navs = opens.filter((t) => t.name === "nav");
    const nav = navs.find((n) => header && n.index > header.index && n.index < closeIndex(tokens, header)) || navs[0];
    if (!nav) add("Pages", "nav-count", "The nav fits a phone", SKIP, "no <nav> on the home page");
    else {
      const items = tokensInside(tokens, nav).filter((t) => t.type === "open" && t.name === "a");
      const n = items.length;
      add("Pages", "nav-count", "The nav fits a phone", n >= 8 ? WARN : n > 5 ? WARN : PASS, n >= 8 ? `${n} items; above about eight the site has outgrown one level, so group them, or move the rest to the footer nav` : n > 5 ? `${n} items; five is what stays visible on a phone, and the rest goes behind a menu button, which is the least discoverable navigation there is. Move the extra to the footer nav` : `${n} item${n === 1 ? "" : "s"}, few enough to stay visible on a phone`);
    }
  }

  {
    // Two pages that are the same page with the names changed. Three-word
    // phrases from each page's main content, compared as sets: at half in
    // common the pages are one page, and Google's doorway rule describes
    // exactly that. Real pages about different things share well under a
    // fifth, on the phrases every page repeats ("call us today on").
    const SIMILAR = 0.5;
    const MIN_SHINGLES = 40;
    const shingles = (page) => {
      const main = page.opens.find((t) => t.name === "main") || page.opens.find((t) => t.name === "body");
      if (!main) return new Set();
      const text = tokensInside(page.tokens, main)
        .filter((t) => t.type === "text" && !t.inside)
        .map((t) => decode(t.text))
        .join(" ")
        .toLowerCase();
      const w = text.match(/[a-z0-9']+/g) || [];
      const out = new Set();
      for (let i = 0; i + 2 < w.length; i++) out.add(`${w[i]} ${w[i + 1]} ${w[i + 2]}`);
      return out;
    };
    if (content.length < 2) add("Pages", "similar-pages", "No two pages say the same thing", SKIP, "one page");
    else {
      const sets = content.map((p) => ({ p, s: shingles(p) }));
      const problems = [];
      for (let i = 0; i < sets.length; i++) {
        for (let j = i + 1; j < sets.length; j++) {
          const a = sets[i].s;
          const b = sets[j].s;
          if (a.size < MIN_SHINGLES || b.size < MIN_SHINGLES) continue;
          let both = 0;
          for (const x of a) if (b.has(x)) both++;
          const jaccard = both / (a.size + b.size - both);
          if (jaccard >= SIMILAR) problems.push(`${sets[i].p.site} and ${sets[j].p.site} share ${Math.round(jaccard * 100)}% of their three-word phrases; two pages this alike read as one page with the names changed, which is what Google's doorway rule describes. Give each its own true facts, or fold them into one page`);
        }
      }
      add("Pages", "similar-pages", "No two pages say the same thing", problems.length ? WARN : PASS, problems.length ? `${problems.length} pair${problems.length === 1 ? "" : "s"} over ${SIMILAR * 100}% alike` : `${content.length} pages compared by three-word phrases, none over ${SIMILAR * 100}% alike`, problems);
    }
  }

  return out;
};

/**
 * Runs of names in a row on a page, for the agent to read.
 *
 * The text of a block is assembled first, across whatever inline markup it is
 * written in, because the shape this looks for is almost never one
 * uninterrupted run of prose. Ten suburbs as `<li>Brunswick</li>`, or as ten
 * links in a footer, is what a doorway block really looks like, and reading
 * one text node at a time missed every one of them: a single `<br>` was
 * enough. A list item, a table cell and a line break stand in for the comma
 * the writer would have typed, so their text is joined with one; a paragraph,
 * a heading or a section ends the block.
 *
 * The block is then split into sentences, and each sentence on commas, middle
 * dots and bullets; an item counts when it is one to three capitalised words
 * with no digit, and a trailing "and X" is one more item. Five in a row with a
 * locality word in the same sentence, or eight in a row on their own, is worth
 * the agent's eye.
 *
 * The locality words are the ones that only turn up in service-area copy.
 * "Servicing", "across" and "near" used to be among them, and they are why
 * this fired on a cafe's opening days ("right across the year"), on a list of
 * brands with no place name in it at all ("we service Shimano, SRAM, ...")
 * and on the owner's own trade qualifications.
 */
const LOCALITY = /\b(suburb\w*|area\w*|region\w*|locat\w*|cover\w*|throughout|around|nearby|in and around|towns?|cities|postcodes?|we come to|we travel to|call ?outs? to)\b/i;
/** Month and weekday names (short or long) do not count toward a run of place names. */
const CALENDAR_NAME = /^(?:jan(?:uary)?|feb(?:ruary)?|mar(?:ch)?|apr(?:il)?|may|jun(?:e)?|jul(?:y)?|aug(?:ust)?|sep(?:t|tember)?|oct(?:ober)?|nov(?:ember)?|dec(?:ember)?|mon(?:day)?|tue(?:s|sday)?|wed(?:nesday)?|thu(?:r|rs|rsday)?|fri(?:day)?|sat(?:urday)?|sun(?:day)?)$/i;
/** Tags that end a run of text. */
const TEXT_BREAK = new Set(["body", "main", "header", "footer", "nav", "section", "article", "aside", "div", "p", "h1", "h2", "h3", "h4", "h5", "h6", "ul", "ol", "dl", "table", "thead", "tbody", "tfoot", "tr", "form", "fieldset", "blockquote", "figure", "figcaption", "address", "pre", "label", "details", "summary", "script", "style", "template"]);
/** Tags that stand in for the comma between one item and the next. */
const TEXT_JOIN = new Set(["li", "br", "td", "th", "dd", "dt", "option"]);
export const placeRuns = (page) => {
  const out = [];
  const body = page.opens.find((t) => t.name === "body");
  if (!body) return out;
  const blocks = [];
  let buf = "";
  let anchor = null;
  const flush = () => {
    const text = decode(buf)
      .replace(/\s+/g, " ")
      .replace(/\s+,/g, ",")
      .replace(/,(?:\s*,)+/g, ",")
      .replace(/^[\s,]+|[\s,]+$/g, "");
    if (anchor && text.length >= 20) blocks.push({ t: anchor, text });
    buf = "";
    anchor = null;
  };
  for (const t of page.tokens) {
    if (t.index < body.index) continue;
    if (t.type === "text") {
      if (t.inside || !/\S/.test(t.text)) {
        buf += " ";
        continue;
      }
      if (!anchor) anchor = t;
      buf += t.text;
    } else if (t.type === "open" || t.type === "close") {
      if (TEXT_JOIN.has(t.name)) buf += ", ";
      else if (TEXT_BREAK.has(t.name)) flush();
    }
  }
  flush();
  for (const { t, text } of blocks) {
    for (const sentence of text.split(/(?<=[.!?;:])\s+/)) {
      const items = sentence.split(/\s*(?:,|·|•|\||\/)\s*|\s+(?:and|&)\s+(?=[A-Z])/).map((s) => s.trim());
      let run = 0;
      let best = 0;
      for (const it of items) {
        const clean = it.replace(/^(?:and|&)\s+/i, "");
        if (CALENDAR_NAME.test(clean)) continue;
        const ok = /^[A-Z][A-Za-z'’-]*(?: [A-Z][A-Za-z'’-]*){0,2}$/.test(clean) && !/\d/.test(it);
        run = ok ? run + 1 : 0;
        if (run > best) best = run;
      }
      if (best >= 8 || (best >= 5 && LOCALITY.test(sentence))) out.push({ t, text: sentence, count: best });
    }
  }
  return out;
};

/** The cells of a markdown table row, with an escaped pipe kept as a pipe. */
const tableCells = (line) => {
  const t = line.trim();
  if (!t.startsWith("|")) return null;
  const cells = t
    .slice(1)
    .replace(/\|\s*$/, "")
    .split(/(?<!\\)\|/)
    .map((c) => c.replace(/\\\|/g, "|").trim());
  return cells.length ? cells : null;
};

/**
 * The "Replace these" table of a design README, as a list of strings to grep
 * for. Two table shapes ship in the library: `Sample | Where`, where the first
 * column is the literal words, and `Slot | Sample | …`, where the first column
 * is a label like "Hero lead" and the literal words are one along. Reading the
 * header keeps the tool off the labels, which grep a real page for ordinary
 * words and mean nothing when they miss.
 */
export const replaceThese = (md) => {
  const m = /##\s*Replace these\s*\n([\s\S]*?)(?=\n##\s|$)/i.exec(md || "");
  if (!m) return [];
  const out = new Set();
  let column = 0;
  let header = null;
  for (const line of m[1].split(/\r?\n/)) {
    const cells = tableCells(line);
    if (!cells) continue;
    if (cells.every((c) => /^:?-+:?$/.test(c) || !c)) continue;
    if (!header) {
      header = cells.map((c) => c.toLowerCase().replace(/[^a-z ]/g, "").trim());
      const shipped = header.findIndex((h) => /^(as it ships|as shipped|the words|literal)$/.test(h));
      const sample = header.findIndex((h) => /^sample( text| words)?$/.test(h));
      column = shipped !== -1 ? shipped : sample !== -1 ? sample : 0;
      continue;
    }
    let cell = (cells[column] ?? "").trim();
    if (!cell || /^-+$/.test(cell)) continue;
    cell = cell.replace(/`/g, "").trim();
    const quoted = [...cell.matchAll(/[“"']([^”"']{3,})[”"']/g)].map((q) => q[1]);
    const parts = quoted.length ? quoted : cell.includes(";") ? cell.split(";") : [cell.replace(/,\s*on its own$/i, "")];
    for (const p of parts) {
      const v = p.trim().replace(/^["'“]|["'”]$/g, "");
      if (v.length >= 3 && !/^\d{4}$/.test(v)) out.add(v);
    }
  }
  return [...out];
};

/** The owner's real never-publish values, one per list item, from the gitignored file. */
export const neverPublishValues = (md) => {
  const out = [];
  for (const line of (md || "").split(/\r?\n/)) {
    const m = /^\s*[-*]\s+(.+?)\s*$/.exec(line);
    if (!m) continue;
    const v = m[1].split(/\s+[—–]\s+|\s+#\s+/)[0].replace(/`/g, "").trim();
    if (v.length >= 4 && !v.startsWith("<!--")) out.push(v);
  }
  return out;
};

/**
 * The values the owner has said are really theirs, one per list item, from the
 * gitignored content/these-are-ours.local.md. Written like the never-publish
 * file: a list item each, a note after " # " or " — ", backticks allowed,
 * anything that is not a list item ignored. A spaced en dash is not a note,
 * because "7am – 7pm" is an opening time. The shortest value is three
 * characters, as the shortest row of a "Replace these" table is.
 */
export const theseAreOursValues = (md) => {
  const out = [];
  for (const line of (md || "").split(/\r?\n/)) {
    const m = /^\s*[-*]\s+(.+?)\s*$/.exec(line);
    if (!m) continue;
    const v = m[1].split(/\s+—\s+|\s+#\s+/)[0].replace(/`/g, "").trim();
    if (v.length >= 3 && !v.startsWith("<!--")) out.push(v);
  }
  return out;
};

/** A value with the case, spacing, commas and stops taken out, so the same words compare equal however they were typed. */
export const sameWords = (v) => decode(v).toLowerCase().replace(/[\s()\-.,;:]/g, "");

// ---------------------------------------------------------------------------
// Which design this site was built from
// ---------------------------------------------------------------------------

const findDesignReadme = (mode, folder, config) => {
  if (mode === "design") {
    const p = path.join(folder, "README.md");
    return exists(p) ? { name: path.basename(folder), text: read(p), path: p } : null;
  }
  let name = config.template;
  if (!Object.hasOwn(config, "template")) {
    const brief = path.join(ROOT, "content", "brief.md");
    if (!exists(brief)) return null;
    const m = /^\s*(?:[-*]\s*)?\**Template:?\**[:\s]+\**([A-Za-z0-9][A-Za-z0-9 _-]*)/im.exec(read(brief));
    if (!m) return null;
    name = m[1].trim().toLowerCase().replace(/\s+/g, "-");
  }
  // Studio writes a slug, never a path. Only read a regular file within
  // the selected design directory, including on systems with junctions.
  if (typeof name !== "string" || !/^[a-z0-9][a-z0-9_-]*$/.test(name)) return null;
  for (const dir of ["templates", "showcases"]) {
    const p = path.join(ROOT, dir, name, "README.md");
    if (exists(p) && fs.statSync(p).isFile() && fs.realpathSync(p) === path.join(fs.realpathSync(ROOT), dir, name, "README.md")) return { name, text: read(p), path: p };
  }
  return null;
};

// ---------------------------------------------------------------------------
// Run
// ---------------------------------------------------------------------------

const usage = `Usage:
  node tools/check.mjs [folder]            check a built site: every page under
                                           site/, or dist/ when PROGRESS.md's
                                           Build line says astro
  node tools/check.mjs --design <folder>   check a design folder instead
  node tools/check.mjs --json              print the same run as JSON
  node tools/check.mjs --no-browser        skip the checks that need a browser
  node tools/check.mjs --fixes             print only the blockers and warnings, one
                                           line each: check, page, selector, the fix
                                           (with --json, the same list is the "fixes"
                                           array in every JSON run)
  node tools/check.mjs --shots <dir>       also save each page as <page>-390.png and
                                           <page>-1440.png, the first screen at each
                                           width as <page>-<width>-first.png, and
                                           with a stand-in photo
                                           in every photo slot <page>-390-photos.png
                                           and <page>-1440-photos.png, for looking at
                                           (needs the browser; the dir is created)
  node tools/check.mjs --tier <name>       hold the site to a tier: brochure (the default),
                                           showcase or interactive. Without the flag the
                                           tier is read from site.json, then the Tier line
                                           in PROGRESS.md, then it is brochure
  node tools/check.mjs --today YYYY-MM-DD  treat that as today when checking dated notices
                                           (default: this machine's own date; the
                                           CHECK_TODAY environment variable does the
                                           same, and the flag wins)
`;

const knownFlags = new Set(["--design", "--json", "--no-browser", "--fixes", "--shots", "--today", "--tier", "--help", "-h"]);

export const run = async (argv) => {
  const args = argv.slice(2);
  const unknown = args.find((arg) => arg.startsWith("-") && !knownFlags.has(arg));
  if (unknown) {
    console.error(`Unknown flag: ${unknown}\n${usage}`);
    return 2;
  }
  if (args.some((arg, i) => arg === "--design" && (!args[i + 1] || args[i + 1].startsWith("-")))) {
    console.error("--design needs a folder: node tools/check.mjs --design templates/bold-trade");
    return 2;
  }
  if (args.includes("--help") || args.includes("-h")) {
    console.log(usage);
    return 0;
  }
  const json = args.includes("--json");
  const noBrowser = args.includes("--no-browser");
  const fixesOnly = args.includes("--fixes");
  const si = args.indexOf("--shots");
  const shotsDir = si === -1 ? null : args[si + 1];
  if (si !== -1 && (!shotsDir || shotsDir.startsWith("-"))) {
    console.error("--shots needs a folder to save the pictures in: node tools/check.mjs --shots /tmp/shots");
    return 2;
  }
  const ti = args.indexOf("--today");
  if (ti !== -1 && (args[ti + 1] === undefined || args[ti + 1].startsWith("-"))) {
    console.error("--today needs a date as YYYY-MM-DD: node tools/check.mjs --today 2026-12-14");
    return 2;
  }
  const tri = args.indexOf("--tier");
  if (tri !== -1 && (args[tri + 1] === undefined || args[tri + 1].startsWith("-"))) {
    console.error("--tier needs a name: node tools/check.mjs --tier showcase (brochure, showcase or interactive)");
    return 2;
  }
  if (tri !== -1 && !tierName(args[tri + 1])) {
    console.error(`--tier is "${args[tri + 1]}", which is not a tier. Use brochure, showcase or interactive.`);
    return 2;
  }
  const todayArg = ti !== -1 ? args[ti + 1] : process.env.CHECK_TODAY;
  let today = localToday();
  if (todayArg !== undefined && todayArg !== "") {
    if (!calendarDay(todayArg)) {
      console.error(`${ti !== -1 ? "--today" : "CHECK_TODAY"} is "${todayArg}", which is not a real date. Write it as YYYY-MM-DD, for example 2026-12-14.`);
      return 2;
    }
    today = todayArg;
  }
  const di = args.indexOf("--design");
  const mode = di === -1 ? "site" : "design";
  const progress = readProgress();
  let folder = di !== -1 ? args[di + 1] : args.find((a, n) => !a.startsWith("-") && args[n - 1] !== "--shots" && args[n - 1] !== "--today" && args[n - 1] !== "--tier");
  const stop = (id, name, msg, pages = []) => {
    if (json) console.log(JSON.stringify({ folder: folder ? path.relative(ROOT, path.resolve(folder)).split(path.sep).join("/") : null, mode, ready: false, browserChecked: false, blockers: 1, warnings: 0, pages, checks: [{ group: "Files", id, name, status: BLOCK, detail: msg, findings: [], page: null }] }, null, 2));
    else console.log(`\n${msg}\n\n1 BLOCKER\n  - ${name}: not found`);
    return 1;
  };
  if (!folder) {
    // The Build line in PROGRESS.md says where the finished pages are: site/
    // for a static site, dist/ after an Astro build.
    if (progress.build === "astro") {
      folder = path.join(ROOT, "dist");
      if (!exists(path.join(folder, "index.html"))) return stop("built", "dist/index.html", `The Build line in PROGRESS.md says astro${progress.astroVersion ? ` ${progress.astroVersion}` : ""}, so the checker reads dist/, and there is no dist/index.html yet. Run the build first (npm run build), then check again.`);
    } else folder = path.join(ROOT, "site");
  }
  folder = path.resolve(folder);

  const index = path.join(folder, "index.html");
  if (!exists(index)) return stop("exists", "index.html", `There is no index.html in ${path.relative(ROOT, folder) || folder} yet, so there is nothing to check. Build the site first.`);

  // --tier, then site.json, then PROGRESS.md, then brochure. A design folder is
  // held to the brochure rules unless --tier says otherwise.
  let tier = tri !== -1 ? tierName(args[tri + 1]) : "brochure";
  let siteConfig = {};
  if (mode === "site") {
    try {
      siteConfig = readSiteConfig(folder);
      if (tri === -1) {
        const fromSite = Object.hasOwn(siteConfig, "tier");
        const said = fromSite ? siteConfig.tier : progress.tier ?? "brochure";
        tier = typeof said === "string" && tierName(said);
        if (!tier) throw new Error(`Set the tier in ${fromSite ? "site.json" : "PROGRESS.md"} to brochure, showcase or interactive.`);
      }
    } catch (err) {
      // The hook allows early commits before there are pages. We already
      // found index.html, so report the blocker against that existing site.
      console.error(err.message);
      if (json) stop("tier", "Website tier", err.message, [{ site: "/", file: "index.html" }]);
      return 2;
    }
  }

  const files = listFiles(folder);
  const pages = findPages(folder, files);
  const home = pages.find((p) => p.isHome);
  const ctx = {
    folder,
    mode,
    tier,
    siteConfig,
    budget: TIER_BUDGETS[tier] ?? null,
    progress,
    today,
    pages,
    pagesByPath: new Map(pages.map((p) => [path.resolve(p.path), p])),
    pageLinks: new Map(),
    html: home.html,
    tokens: home.tokens,
    files,
    designReadme: findDesignReadme(mode, folder, siteConfig),
    fonts: fontCoverage(files, folder),
    shots: shotsDir && !noBrowser ? path.resolve(shotsDir) : null,
    shotFiles: [],
  };
  if (ctx.shots) fs.mkdirSync(ctx.shots, { recursive: true });

  const report = new Report();
  for (const page of pages) {
    const r = pageChecks(page, ctx);
    report.addAll(r.checks);
    ctx.pageLinks.set(page, r.pageLinks);
  }
  report.addAll(siteChecks(ctx));

  let meta = {};
  if (!noBrowser) {
    const { renderChecks } = await import("./check-browser.mjs");
    const rendered = await renderChecks(ctx);
    report.addAll(rendered.checks);
    meta = rendered.meta || {};
  } else {
    report.add({ group: "On screen", id: "browser", name: "Browser checks", status: SKIP, detail: "--no-browser was asked for", findings: [], page: null });
  }

  const blockers = report.blockers.length;
  if (json) {
    console.log(
      JSON.stringify(
        {
          folder: path.relative(ROOT, folder).split(path.sep).join("/") || folder,
          mode,
          tier,
          today,
          design: ctx.designReadme?.name ?? null,
          build: progress.build,
          host: progress.host,
          live: progress.live,
          pages: pages.map((p) => ({ site: p.site, file: p.rel })),
          ready: blockers === 0,
          // Whether a real browser actually ran. `ready` alone does not say
          // it, and review, update and deploy have to be able to tell
          // "measured and fine" from "never measured".
          browserChecked: meta.browser === true,
          blockers,
          warnings: report.warnings.length,
          meta,
          fixes: fixList(report, pages),
          shots: ctx.shotFiles,
          checks: ordered(report, pages),
        },
        null,
        2,
      ),
    );
    return blockers === 0 ? 0 : 1;
  }
  const note = shotsDir ? (ctx.shotFiles.length ? `Saved ${ctx.shotFiles.length} picture${ctx.shotFiles.length === 1 ? "" : "s"} in ${ctx.shots}` : `No pictures saved: ${noBrowser ? "--shots needs the browser, and --no-browser was asked for" : "the browser did not run"}`) : null;
  if (fixesOnly) {
    printFixes(fixList(report, pages), report);
    if (note) console.log(note);
    return blockers === 0 ? 0 : 1;
  }
  const code = print(report, ctx);
  if (note) console.log(`\n${note}`);
  return code;
};

if (import.meta.url === `file://${process.argv[1]}` || process.argv[1]?.endsWith("check.mjs")) {
  run(process.argv)
    // exitCode, not exit(): a large --json run piped to another program is cut
    // off at the pipe's buffer if the process ends before stdout has drained.
    .then((code) => {
      process.exitCode = code;
    })
    .catch((e) => {
      console.error(`\nThe checker itself fell over: ${e?.stack || e}`);
      process.exit(2);
    });
}
