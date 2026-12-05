#!/usr/bin/env node
// Turn the generator on, once, on the owner's recorded decision.
//
//   node tools/generator/activate.mjs [--with-collection] [--dry-run]
//
// What it does, in order: copies the scaffold into the project root, converts
// every page in site/ into a page under src/ that shares one layout, moves the
// stylesheet, the pictures and the rest into public/, installs Astro at the
// exact version in tools/generator/pin.json and adds the build and dev scripts,
// writes the Build line in PROGRESS.md and the decision in content/brief.md,
// adds dist/ to .gitignore, and prints what it did and how to undo it.
//
// Astro is deliberately not in the kit's package.json. An owner who never turns
// the generator on should never download it; this is the step that does.
//
// It runs once. It refuses a project that already has a scaffold or a Build
// line that says astro, and it refuses a project with no site/ to convert.
// site/ is left exactly as it is: the record of the last static state.
//
// The conversion is mechanical and it is not magic. Read the pages it writes
// before you build them, and expect to move two or three things by hand: an
// HTML comment (Astro's compiler drops comments in .astro files), an inline
// script, anything a design does that the two kit designs do not.

import fs from "node:fs";
import path from "node:path";
import process from "node:process";
import { fileURLToPath } from "node:url";
import { execFileSync } from "node:child_process";

// fileURLToPath, and not the URL's pathname, because a pathname is
// percent-encoded: a project in "My Café Site" arrives as "My%20Caf%C3%A9%20Site"
// and nothing under it can be read. tools/check.mjs does the same.
const HERE = path.dirname(fileURLToPath(import.meta.url));
const PIN = JSON.parse(fs.readFileSync(path.join(HERE, "pin.json"), "utf8"));
const ASTRO_VERSION = PIN.astro;
const NODE_VERSION = PIN.node;
const ROOT = process.cwd();
const args = process.argv.slice(2);
const WITH_COLLECTION = args.includes("--with-collection");
const DRY = args.includes("--dry-run");

// Up here with the other constants, and not beside decode() where it used to
// sit. main() runs at the bottom of this file; a const declared after the line
// that calls it does not exist yet when the call runs, and decode() only reaches
// this one when a named entity is really there. A business with an "&" in its
// name was enough: "Hartley &amp; Fen" stopped activation dead.
const NAMED = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " " };

// The address the collection example lives at, and the word the nav uses for
// it. The label is the plainest one there is: right on a first build and wrong
// in most designs' voices, which is what the note beside it in the report says.
// The href is the one the two pages under src/pages/services/ are written to,
// so the two move together or not at all.
const COLLECTION_HREF = "/services/";
const COLLECTION_LABEL = "Services";

// The collection example, named file by file rather than walked, because
// update-kit adds and overwrites engine paths and never deletes: an example
// entry this kit renamed is still sitting in tools/generator/ on a project
// that has updated, and a folder walk would bring it in beside its
// replacement. The two .astro files are filled in as they are copied; the rest
// are copied as they are. Adding an example means adding it here.
const COLLECTION_FILES = [
  { rel: "content.config.ts" },
  { rel: "content/services/burst-pipes.md" },
  { rel: "content/services/blocked-drains.md" },
  { rel: "pages/services/index.astro", fill: true },
  { rel: "pages/services/[slug].astro", fill: true },
];

// The note this leaves while it is writing, so that a run killed mid-write can
// still be cleared up. It exists for the second or two between the first file
// and the last, and deactivate.mjs reads it.
const JOURNAL = path.join(HERE, ".activation-journal.json");

const written = [];
const notes = [];

// Nothing is written until the whole conversion has been worked out. Every
// write and every copy is planned into here first, and then done in one pass.
const planned = [];

// Set while that pass is running, so a failure halfway can put the project back
// exactly as it was, and true once it has.
let undo = null;
let rolledBack = false;

try {
  main();
} catch (error) {
  crashed(error);
}

function main() {
  mustBeProjectRoot();
  refuseIfAlreadyOn();

  const plan = prepare();
  apply();
  installAstro();

  report(plan.pages, plan.assets);
}

// Everything that can fail happens here, and it writes nothing: the pages are
// read, the chrome is lifted, every file is rendered into memory, and the new
// package.json, PROGRESS.md, brief.md and .gitignore are worked out. A page
// this cannot convert stops the run at this point, with the project untouched.
function prepare() {
  const siteDir = path.join(ROOT, "site");
  if (!fs.existsSync(path.join(siteDir, "index.html"))) {
    die(
      "There is no site/index.html to convert.\n" +
        "The generator converts a site that already exists. Build the one-page site first.",
    );
  }

  const pages = collectPages(siteDir);
  const home = pages.find((p) => p.kind === "home");
  const homeHtml = fs.readFileSync(home.file, "utf8");
  const chrome = liftChrome(homeHtml);

  // The collection brings a page with it, and the design's nav came off the
  // owner's home page and has never heard of /services/. A page nothing links
  // to is a blocker at the first check, so the item goes in before the layout
  // is rendered from this chrome.
  if (WITH_COLLECTION) chrome.preMain = addNavItem(chrome.preMain, COLLECTION_HREF, COLLECTION_LABEL);

  // 1. The scaffold.
  copyFile(path.join(HERE, "astro.config.mjs"), path.join(ROOT, "astro.config.mjs"));
  write(path.join(ROOT, ".node-version"), `${NODE_VERSION}\n`);
  write(path.join(ROOT, "src", "layouts", "Base.astro"), renderBase(chrome));
  if (WITH_COLLECTION) {
    // The two pages are filled in as they are copied, because the scaffold
    // cannot know the business name or what this design calls the box that
    // holds a section in from the edge of the screen. Neither is fatal left
    // empty, and both are worth getting right: the name is what every other
    // title on the site ends with, and the container is what stops these two
    // pages starting a centimetre from the edge.
    const business = businessName(chrome);
    for (const file of COLLECTION_FILES) {
      const from = path.join(HERE, "src", ...file.rel.split("/"));
      const to = path.join(ROOT, "src", ...file.rel.split("/"));
      if (file.fill) fillCollectionPage(from, to, { business, container: chrome.container });
      else copyFile(from, to);
    }
    notes.push("The services collection example came in with --with-collection. Its two entries are a plumber's, invented: delete them and write the owner's own from content/brief.md.");
    notes.push(`A "${COLLECTION_LABEL}" item was added to the nav in src/layouts/Base.astro, because ${COLLECTION_HREF} is a page and a page nothing links to is a blocker. Rename it in this design's voice. What it costs: one more item in the bar, which on a phone is another row of it on every page.`);
    if (!business) notes.push("No business name was found on the Business line in PROGRESS.md or on the home page, so the two collection pages carry their own headings and nothing after them. Fill in the const business line at the top of each if you want the site's name there too.");
  } else {
    notes.push("The collection example stayed in tools/generator/. Run this again with --with-collection the day a repeating shape is real.");
  }

  // 2. The pages.
  for (const page of pages) {
    const html = fs.readFileSync(page.file, "utf8");
    write(path.join(ROOT, "src", "pages", page.out), renderPage(html, page, chrome));
  }

  // 3. Everything that is not a page.
  const assets = copyAssets(siteDir, path.join(ROOT, "public"), pages);

  // 4. Astro itself. It is not in the kit's package.json, so an owner who
  // never turns the generator on never downloads it; activation is what puts
  // it there, at the exact version in pin.json, and deactivate.mjs takes it
  // out again. The two scripts are planned here; the download itself runs
  // after every file is safely written, because it is the slow part and it is
  // the one step that is not this script's to undo.
  addScripts();

  // 5. The recorded choice, which is the only switch there is.
  writeBuildLine();
  writeDecision();
  ignoreBuildOutput();

  return { pages, assets };
}

// ---------------------------------------------------------------- writing

// The one pass that touches the project. Either every planned file is written
// or, if anything at all goes wrong, none of them is: what had been written is
// removed, what had been changed is put back, and the project is as it was.
function apply() {
  if (DRY) return;
  undo = takeUndo();
  writeJournal();
  try {
    for (const op of planned) {
      fs.mkdirSync(path.dirname(op.to), { recursive: true });
      if (op.kind === "copy") fs.copyFileSync(op.from, op.to);
      else fs.writeFileSync(op.to, op.text, "utf8");
    }
  } catch (error) {
    rollBack();
    throw error;
  }
  undo = null;
  clearJournal();
}

// What it would take to put the project back, worked out before the first file
// is written: which of the planned files are new, which already exist and so
// have to be kept, and which folders this is about to make.
function takeUndo() {
  const create = [];
  const dirs = [];
  const restore = {};
  const seen = new Set();
  for (const op of planned) {
    const rel = path.relative(ROOT, op.to).replace(/\\/g, "/");
    if (seen.has(rel)) continue;
    seen.add(rel);
    if (fs.existsSync(op.to)) restore[rel] = fs.readFileSync(op.to, "utf8");
    else create.push(rel);
    for (const d of missingFolders(path.dirname(op.to))) {
      if (!dirs.includes(d)) dirs.push(d);
    }
  }
  return { root: ROOT, started: new Date().toISOString(), create, dirs, restore };
}

// Every folder between this file and the project root that is not there yet,
// deepest last, so that undoing removes the whole branch it made and no more.
function missingFolders(dir) {
  const out = [];
  let at = dir;
  while (at.startsWith(ROOT) && at !== ROOT && !fs.existsSync(at)) {
    out.unshift(path.relative(ROOT, at).replace(/\\/g, "/"));
    at = path.dirname(at);
  }
  return out;
}

function rollBack() {
  if (!undo) return;
  for (const rel of undo.create) fs.rmSync(path.join(ROOT, rel), { force: true });
  for (const [rel, text] of Object.entries(undo.restore)) fs.writeFileSync(path.join(ROOT, rel), text, "utf8");
  for (const rel of [...undo.dirs].reverse()) fs.rmSync(path.join(ROOT, rel), { recursive: true, force: true });
  undo = null;
  rolledBack = true;
  clearJournal();
}

function writeJournal() {
  fs.writeFileSync(
    JOURNAL,
    JSON.stringify(
      {
        note: "Written by activate.mjs while it works, and deleted the moment it finishes. If this file is still here, a run was stopped partway: node tools/generator/deactivate.mjs clears up what it left.",
        ...undo,
      },
      null,
      2,
    ) + "\n",
    "utf8",
  );
}

function clearJournal() {
  fs.rmSync(JOURNAL, { force: true });
}

// ---------------------------------------------------------------- guards

function mustBeProjectRoot() {
  for (const f of ["PROGRESS.md", "kit-manifest.json", "package.json"]) {
    if (!fs.existsSync(path.join(ROOT, f))) {
      die(`Run this from the project root: ${f} is not here.`);
    }
  }
}

function refuseIfAlreadyOn() {
  const build = readBuildLine();
  if (build && /^astro\b/i.test(build)) {
    die(
      `The Build line in PROGRESS.md already says "${build}".\n` +
        "The generator is on. Nothing to do, and nothing has been changed.\n" +
        "To go back: node tools/generator/deactivate.mjs",
    );
  }
  const inTheWay = ["astro.config.mjs", "src", ".node-version"].filter((f) =>
    fs.existsSync(path.join(ROOT, f)),
  );
  if (inTheWay.length) {
    die(
      `These are already at the project root: ${inTheWay.join(", ")}.\n` +
        "Activation would overwrite work that is not the kit's, so nothing has been changed.\n\n" +
        "If a previous run stopped halfway, this clears up what it left and touches\n" +
        "nothing else:\n\n" +
        "  node tools/generator/deactivate.mjs\n\n" +
        "If they are yours, move them aside first.",
    );
  }
}

// ---------------------------------------------------------------- the site

function collectPages(siteDir) {
  const pages = [];
  const walk = (dir, rel) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      const r = rel ? `${rel}/${entry.name}` : entry.name;
      if (entry.isDirectory()) {
        walk(full, r);
      } else if (entry.name === "index.html") {
        pages.push(
          rel
            ? { kind: "page", file: full, dir: rel, out: `${rel}/index.astro`, current: `/${rel}/` }
            : { kind: "home", file: full, dir: "", out: "index.astro", current: "/" },
        );
      } else if (entry.name === "404.html" && !rel) {
        pages.push({ kind: "404", file: full, dir: "", out: "404.astro", current: "" });
      }
    }
  };
  walk(siteDir, "");
  return pages.sort((a, b) => a.out.localeCompare(b.out));
}

function copyAssets(siteDir, publicDir, pages) {
  const pageFiles = new Set(pages.map((p) => path.resolve(p.file)));
  const copied = [];
  const walk = (dir, rel) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      const r = rel ? `${rel}/${entry.name}` : entry.name;
      if (entry.isDirectory()) {
        walk(full, r);
      } else if (!pageFiles.has(path.resolve(full)) && entry.name !== ".gitkeep") {
        copyFile(full, path.join(publicDir, r));
        copied.push(r);
      }
    }
  };
  walk(siteDir, "");
  return copied;
}

// ---------------------------------------------------------------- the chrome

// Everything every page shares: the head boilerplate, the skip link, the
// header and nav, the <main> tag itself, and the footer. Taken from the home
// page, because the home page is the one that is certainly there.
function liftChrome(html) {
  const head = between(html, "<head", "</head>");
  const body = between(html, "<body", "</body>");
  const htmlTag = (html.match(/<html[^>]*>/i) || ['<html lang="en-AU">'])[0];

  const mainOpen = body.match(/<main[^>]*>/i);
  if (!mainOpen) die("site/index.html has no <main> element, so there is no page content to lift out of the chrome.");
  const start = body.indexOf(mainOpen[0]);
  const end = body.lastIndexOf("</main>");
  if (end < start) die("site/index.html has a <main> that never closes.");

  const preMain = body.slice(0, start);
  const postMain = body.slice(end + "</main>".length);

  const boilerplate = [];
  for (const line of headLines(head)) {
    const kind = classifyHeadLine(line);
    if (kind === "boilerplate") boilerplate.push(rootify(line, ""));
  }

  // Ids that exist on every page, because they are in the chrome: #main, the
  // footer's own id. A link to one of those stays a fragment. Every other
  // fragment in the chrome is a section of the home page, so it becomes
  // /#section and works from a sub-page and from the 404.
  const mainId = (mainOpen[0].match(/\sid\s*=\s*["']([^"']+)["']/) || [, "main"])[1];
  const ids = new Set(["main", mainId]);
  for (const m of (preMain + postMain + mainOpen[0]).matchAll(/\sid\s*=\s*["']([^"']+)["']/g)) ids.add(m[1]);

  // Braces are escaped before the nav is wired, so that the expressions this
  // adds are the only braces in the file that mean anything.
  return {
    htmlTag,
    boilerplate,
    preMain: wireMark(wireNav(rootifyPage(escapeBraces(preMain), "", ids)), mainId),
    mainOpen: mainOpen[0],
    postMain: rootifyPage(escapeBraces(postMain), "", ids),
    chromeIds: ids,
    brand: liftBrand(preMain, mainId),
    container: liftContainer(body.slice(body.indexOf(">", start) + 1, end)),
  };
}

// The business name, as the page itself says it: the mark is the second link
// in the body that points at the top of the page, by the same rule wireMark
// uses to rewire it, and its words are the name over the door. Empty when the
// design writes its mark some other way, which the caller is ready for.
function liftBrand(preMain, mainId) {
  let seen = 0;
  const re = new RegExp(`<a\\s[^>]*href\\s*=\\s*(["'])#${mainId}\\1[^>]*>([\\s\\S]*?)</a>`, "gi");
  for (const m of preMain.matchAll(re)) {
    seen += 1;
    if (seen === 2) return decode(m[2].replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim());
  }
  return "";
}

// What this design calls the box that holds a section's content in from the
// edge of the screen. Every design in the kit has one and every design calls
// it something else: bold-trade's is "hold", warm-local's is "inside". It is
// the first class on the first element inside the first section of the home
// page, which is where all of them put it. The collection pages are written
// with the kit's first design's name for it and this is what swaps it.
function liftContainer(mainInner) {
  const m = mainInner.match(/<section\b[^>]*>\s*<div\s[^>]*class\s*=\s*["']([^"'\s]+)/i);
  return m ? m[1] : "";
}

// The logo, which on the static home page links to #main and on every other
// static page links home. One shared layout has to do both, so it asks which
// page it is on. The first #main link in the body is the skip link and stays a
// fragment on every page; anything after it that points at the top of the page
// is the mark.
function wireMark(preMain, mainId) {
  let seen = 0;
  return preMain.replace(new RegExp(`(\\shref\\s*=\\s*)(["'])#${mainId}\\2`, "gi"), (m, lead, q) => {
    seen += 1;
    if (seen === 1) return m; // the skip link
    return `${lead}{current === "/" ? "#${mainId}" : "/"}`;
  });
}

// Every nav link in the header gets the expression that stamps the page it is
// on. One nav item carries aria-current="page" and no more, which is the rule
// the checker holds every page to.
function wireNav(preMain) {
  let out = preMain.replace(/\s+aria-current\s*=\s*["']page["']/gi, "");
  return out.replace(/<nav\b[^>]*>[\s\S]*?<\/nav>/gi, (nav) =>
    nav.replace(/<a\s([^>]*?)href\s*=\s*["'](\/[^"'#]*)["']([^>]*)>/gi,
      (m, before, href, after) =>
        `<a ${before}href="${href}"${after} aria-current={current === "${href}" ? "page" : undefined}>`),
  );
}

// One more item at the end of the header's nav, in the shape wireNav has just
// given every other one. Only ever called for the collection example, and only
// for an address the bar does not already carry: the owner's own nav is the
// owner's, and the one thing that earns an edit to it is a page the site now
// has and nothing points at.
function addNavItem(preMain, href, label) {
  if (!/<nav\b/i.test(preMain)) return preMain;
  if (new RegExp(`href\\s*=\\s*["']${href}["']`, "i").test(preMain)) return preMain;
  // No g flag: the header's first nav is the site's nav, and one item goes in
  // one bar.
  return preMain.replace(
    /([ \t]*)<\/nav>/i,
    (whole, pad) => `${pad}  <a href="${href}" aria-current={current === "${href}" ? "page" : undefined}>${label}</a>\n${pad}</nav>`,
  );
}

// ---------------------------------------------------------------- rendering

function renderBase(chrome) {
  const head = chrome.boilerplate.map((l) => escapeBraces(l)).join("\n");
  return `---
// The header, the nav, the footer and the head boilerplate, once. Every page
// under src/pages/ wraps itself in this file, so a change to the nav or the
// footer is one edit instead of one per page.
//
// Written by tools/generator/activate.mjs on ${today()} from site/index.html.
// It is yours now: the updater never touches it. The scaffold it came from is
// in tools/generator/, and the pages skill will show you the difference if a
// kit update changes that scaffold.
//
// Links here are root-relative (/about/, /styles.css) because a generated site
// is only ever served at the root, and because the 404 page is served at
// whatever address the visitor mistyped.

interface Props {
  /** The <title>. Different on every page; the checker blocks a repeat. */
  title: string;
  /** The meta description. Different on every page. */
  description: string;
  /** This page's own address, ending in a slash. Written by the deploy step. */
  canonical?: string;
  /** og:title, where it differs from the title. */
  ogTitle?: string;
  /** og:description, where it differs from the description. */
  ogDescription?: string;
  /** The nav href this page is, e.g. "/about/". That item gets aria-current="page". */
  current?: string;
  /** Keep this page out of search results. The 404 page, and nothing else. */
  noindex?: boolean;
}

const {
  title,
  description,
  canonical,
  ogTitle,
  ogDescription,
  current = "/",
  noindex = false,
} = Astro.props;
---

<!DOCTYPE html>
${chrome.htmlTag}
<head>
${head}
<title>{title}</title>
<meta name="description" content={description} />
{noindex ? <meta name="robots" content="noindex" /> : null}
{canonical ? <link rel="canonical" href={canonical} /> : null}
<meta property="og:title" content={ogTitle || title} />
<meta property="og:description" content={ogDescription || description} />
{canonical ? <meta property="og:url" content={canonical} /> : null}
<slot name="head" />
</head>
<body>
${chrome.preMain.trimEnd()}
${chrome.mainOpen}
<slot />
</main>
${chrome.postMain.trim()}
</body>
</html>
`;
}

function renderPage(html, page, chrome) {
  const head = between(html, "<head", "</head>");
  const body = between(html, "<body", "</body>");
  const start = body.search(/<main[^>]*>/i);
  const end = body.lastIndexOf("</main>");
  if (start < 0 || end < start) die(`${page.file} has no <main> element.`);
  const inner = body.slice(body.indexOf(">", start) + 1, end);

  const props = { title: "", description: "", canonical: "", ogTitle: "", ogDescription: "" };
  let noindex = false;
  const extra = [];
  for (const line of headLines(head)) {
    const kind = classifyHeadLine(line);
    if (kind === "boilerplate") continue;
    if (kind === "title") props.title = decode(inner1(line, /<title[^>]*>([\s\S]*?)<\/title>/i));
    else if (kind === "description") props.description = decode(attr(line, "content"));
    else if (kind === "canonical") props.canonical = attr(line, "href");
    else if (kind === "og:title") props.ogTitle = decode(attr(line, "content"));
    else if (kind === "og:description") props.ogDescription = decode(attr(line, "content"));
    else if (kind === "og:url") continue;
    else if (kind === "noindex") noindex = true;
    else extra.push(rootify(line, page.dir));
  }
  if (props.ogTitle === props.title) props.ogTitle = "";
  if (props.ogDescription === props.description) props.ogDescription = "";

  const ownIds = new Set(chrome.chromeIds);
  for (const m of inner.matchAll(/\sid\s*=\s*["']([^"']+)["']/g)) ownIds.add(m[1]);

  const depth = page.dir ? page.dir.split("/").length : 0;
  const up = "../".repeat(depth + 1);
  const attrs = [
    `  title={${JSON.stringify(props.title)}}`,
    `  description={${JSON.stringify(props.description)}}`,
  ];
  if (props.ogTitle) attrs.push(`  ogTitle={${JSON.stringify(props.ogTitle)}}`);
  if (props.ogDescription) attrs.push(`  ogDescription={${JSON.stringify(props.ogDescription)}}`);
  if (props.canonical) attrs.push(`  canonical={${JSON.stringify(props.canonical)}}`);
  attrs.push(`  current={${JSON.stringify(page.current)}}`);
  if (noindex) attrs.push("  noindex={true}");

  const headSlot = extra.length
    ? `  <Fragment slot="head">\n${extra.map((l) => "    " + escapeBraces(l)).join("\n")}\n  </Fragment>\n\n`
    : "";

  const what =
    page.kind === "404"
      ? "The not-found page. Astro writes it to dist/404.html at the root, which is\n// the file Cloudflare Pages, Netlify and GitHub Pages all look for by that name.\n// Every link on it is root-relative, because a host serves it at whatever\n// address the visitor mistyped."
      : page.kind === "home"
        ? "The home page. Its sections, and nothing else: the head, the header, the nav\n// and the footer arrive from the layout at build time."
        : `The ${page.current} page. Its sections, and nothing else.`;

  return `---
// ${what}
//
// Converted from site/${page.dir ? page.dir + "/" : ""}${path.basename(page.file)} by
// tools/generator/activate.mjs on ${today()}. That file is still there,
// untouched, as the record of the last static state; nothing reads it now.
import Base from "${up}layouts/Base.astro";
---

<Base
${attrs.join("\n")}
>

${headSlot}${escapeBraces(rootifyPage(inner, page.dir, ownIds)).trim()}

</Base>
`;
}

// ---------------------------------------------------------------- head lines

function headLines(head) {
  // One tag per line is how every design in the kit writes its head, and one
  // line per tag is how this reads it. A tag spread over several lines comes
  // through whole because the split is on the closing angle bracket.
  return head
    .replace(/></g, ">\n<")
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean);
}

function classifyHeadLine(line) {
  const l = line.toLowerCase();
  if (l.startsWith("<title")) return "title";
  if (/<meta[^>]+charset/i.test(line)) return "boilerplate";
  if (/<meta[^>]+name\s*=\s*["']viewport["']/i.test(line)) return "boilerplate";
  if (/<meta[^>]+name\s*=\s*["']description["']/i.test(line)) return "description";
  if (/<meta[^>]+name\s*=\s*["']robots["'][^>]*noindex/i.test(line)) return "noindex";
  if (/<meta[^>]+property\s*=\s*["']og:title["']/i.test(line)) return "og:title";
  if (/<meta[^>]+property\s*=\s*["']og:description["']/i.test(line)) return "og:description";
  if (/<meta[^>]+property\s*=\s*["']og:url["']/i.test(line)) return "og:url";
  if (/<meta[^>]+property\s*=\s*["']og:type["']/i.test(line)) return "boilerplate";
  if (/<link[^>]+rel\s*=\s*["']canonical["']/i.test(line)) return "canonical";
  if (/<link[^>]+rel\s*=\s*["'](icon|stylesheet|preload)["']/i.test(line)) return "boilerplate";
  return "extra";
}

// ---------------------------------------------------------------- links

// Every href and src, from the page's own folder to the root. A generated site
// is served at the root, so /styles.css means the same thing on every page,
// which is what lets one layout serve them all.
function rootify(html, dir) {
  return html.replace(/(\s(?:href|src|poster)\s*=\s*)(["'])([^"']*)\2/gi, (m, lead, q, value) => {
    const v = value.trim();
    if (!v) return m;
    if (/^[a-zA-Z][a-zA-Z0-9+.\-]*:/.test(v)) return m; // http:, mailto:, tel:, data:
    if (v.startsWith("//") || v.startsWith("/")) return m;
    if (v.startsWith("#")) return m; // handled per page, where the ids are known
    const base = "http://kit.local/" + (dir ? dir + "/" : "");
    const u = new URL(v, base);
    return `${lead}${q}${u.pathname}${u.search}${u.hash}${q}`;
  });
}

function rootifyPage(html, dir, ownIds) {
  const out = rootify(html, dir);
  return out.replace(/(\s(?:href)\s*=\s*)(["'])(#[^"']*)\2/gi, (m, lead, q, value) => {
    const id = decodeURIComponent(value.slice(1));
    if (!id || ownIds.has(id)) return m; // a section on this page, or in the chrome
    return `${lead}${q}/${value}${q}`; // a section of the home page
  });
}

// ---------------------------------------------------------------- the collection

// The name to put after the pipe in the two collection pages' titles. The
// Business line in PROGRESS.md first, because that is the kit's own record of
// it and the discover step writes it; the mark on the home page second,
// because a site always has one and a half-filled PROGRESS.md happens. An
// underscored value is the line as the kit ships it, not an answer.
function businessName(chrome) {
  const p = path.join(ROOT, "PROGRESS.md");
  const m = fs.existsSync(p) ? fs.readFileSync(p, "utf8").match(/^Business:[ \t]*(.*)$/m) : null;
  const said = m ? m[1].trim() : "";
  if (said && !/^_.*_$/.test(said)) return said;
  return chrome.brand || "";
}

// A collection page, copied with the two things the scaffold cannot know
// filled in: the business name, and what this design calls its container.
// Anything the site does not answer is left as it ships, which is a page that
// still builds and still passes: an empty name means a title with nothing
// after it, and an unrecognised container means the class the kit's first
// design uses. Both are said in the report.
function fillCollectionPage(from, to, { business, container }) {
  let text = fs.readFileSync(from, "utf8");
  if (business) text = text.replace(/^const business = "";$/m, `const business = ${JSON.stringify(business)};`);
  if (container && container !== "hold") text = text.replace(/class="hold"/g, `class="${container}"`);
  write(to, text);
}

// ---------------------------------------------------------------- project files

function readBuildLine() {
  const p = path.join(ROOT, "PROGRESS.md");
  if (!fs.existsSync(p)) return "";
  const m = fs.readFileSync(p, "utf8").match(/^Build:[ \t]*(.*)$/m);
  return m ? m[1].trim() : "";
}

function writeBuildLine() {
  const p = path.join(ROOT, "PROGRESS.md");
  let text = fs.readFileSync(p, "utf8");
  const line = `Build: astro ${ASTRO_VERSION}`;
  if (/^Build:.*$/m.test(text)) text = text.replace(/^Build:.*$/m, line);
  else if (/^Kit version:.*$/m.test(text)) text = text.replace(/^(Kit version:.*)$/m, `$1\n${line}`);
  else text = text.replace(/^(# Progress\s*\n)/, `$1\n${line}\n`);
  write(p, text);
}

function writeDecision() {
  const p = path.join(ROOT, "content", "brief.md");
  const line = `Build: astro ${ASTRO_VERSION}, since ${today()}`;
  if (!fs.existsSync(p)) {
    notes.push(`There is no content/brief.md, so the decision was not recorded there. Write "${line}" under ## Decisions when there is one.`);
    return;
  }
  let text = fs.readFileSync(p, "utf8");
  if (/^Build: astro /m.test(text)) {
    text = text.replace(/^Build: astro .*$/m, line);
  } else if (/^## Decisions\s*$/m.test(text)) {
    text = text.replace(/^(## Decisions[ \t]*\n)/m, `$1\n${line}\n`);
  } else {
    text = text.trimEnd() + `\n\n## Decisions\n\n${line}\n`;
  }
  write(p, text);
}

// The kit's own .gitignore already names both, so on a current kit this does
// nothing. It is here for a project whose .gitignore predates the generator,
// and because dist/ in the history is a mess nobody notices until it is large.
function addScripts() {
  const p = path.join(ROOT, "package.json");
  const pkg = JSON.parse(fs.readFileSync(p, "utf8"));
  pkg.scripts = pkg.scripts || {};
  pkg.scripts.build = "astro build";
  pkg.scripts.dev = "astro dev --port 8787 --host 127.0.0.1";
  // The checker's scripts come first and stay first.
  const order = ["check", "check:design", "check:set", "test", "build", "dev"];
  const sorted = {};
  for (const k of order) if (pkg.scripts[k]) sorted[k] = pkg.scripts[k];
  for (const k of Object.keys(pkg.scripts)) if (!(k in sorted)) sorted[k] = pkg.scripts[k];
  pkg.scripts = sorted;
  write(p, JSON.stringify(pkg, null, 2) + "\n");
}

function installAstro() {
  if (DRY) {
    notes.push(`Would run: npm install --save-dev --save-exact astro@${ASTRO_VERSION}`);
    return;
  }
  console.log(`\n  installing astro ${ASTRO_VERSION}, which takes a minute the first time\n`);
  try {
    execFileSync("npm", ["install", "--save-dev", "--save-exact", `astro@${ASTRO_VERSION}`, "--no-audit", "--no-fund"], {
      cwd: ROOT,
      stdio: "inherit",
      shell: process.platform === "win32",
    });
  } catch {
    notes.push(`npm could not install astro@${ASTRO_VERSION}. Everything else is done; run "npm install --save-dev --save-exact astro@${ASTRO_VERSION}" yourself, then npm run build.`);
  }
}

function ignoreBuildOutput() {
  const p = path.join(ROOT, ".gitignore");
  let text = fs.existsSync(p) ? fs.readFileSync(p, "utf8") : "";
  const want = ["dist/", ".astro/"].filter(
    (l) => !text.split(/\r?\n/).some((existing) => existing.trim() === l),
  );
  if (!want.length) return;
  text = text.trimEnd() + "\n\n# The built site, and Astro's own workings. Both are made from src/ by\n# npm run build, so neither belongs in the history.\n" + want.join("\n") + "\n";
  write(p, text);
}

// ---------------------------------------------------------------- report

function report(pages, assets) {
  const l = console.log;
  l("");
  l(DRY ? "Dry run. Nothing was written. This is what it would do:" : "The generator is on.");
  l("");
  l(`  Astro ${ASTRO_VERSION} and Node ${NODE_VERSION}, both from tools/generator/pin.json (checked ${PIN.checked})`);
  l("");
  for (const f of written) l(`  written  ${f}`);
  l(`  copied   ${assets.length} file${assets.length === 1 ? "" : "s"} from site/ into public/`);
  l("");
  l(`  ${pages.length} page${pages.length === 1 ? "" : "s"} converted. site/ is untouched: it is the record of the last static state.`);
  for (const n of notes) l(`  note     ${n}`);
  l("");
  l("Next, in this order:");
  l("");
  l("  npm run build             writes dist/");
  l("  node tools/check.mjs      reads the Build line, so it checks dist/ now");
  l("");
  l("Read the pages under src/ before you build them. The conversion is mechanical:");
  l("HTML comments are dropped by Astro's compiler, an inline script wants is:inline,");
  l("and a brace in body copy is escaped as &#123; because Astro reads it as code.");
  l("");
  l("On the host, two fields change on one screen:");
  l("");
  l("  Build command            exit 0   becomes   npm run build");
  l("  Build output directory   site     becomes   dist");
  l("");
  l("Nothing is pushed until npm run build has run clean here and the checker has");
  l("passed on dist/. A build can now fail in the host's cloud; this is what stops it.");
  l("");
  l("Preview: npm run dev, then http://127.0.0.1:8787/ (the preview-astro-windows and");
  l("preview-astro-mac configurations in .claude/launch.json run the same command).");
  l("");
  l("To undo all of it: node tools/generator/deactivate.mjs");
  l("");
}

// ---------------------------------------------------------------- helpers

function between(text, open, close) {
  const i = text.toLowerCase().indexOf(open.toLowerCase());
  if (i < 0) die(`No ${open}> in the page.`);
  const j = text.indexOf(">", i);
  const k = text.toLowerCase().indexOf(close.toLowerCase(), j);
  return text.slice(j + 1, k < 0 ? text.length : k);
}

function attr(tag, name) {
  const m = tag.match(new RegExp(`\\s${name}\\s*=\\s*(["'])([\\s\\S]*?)\\1`, "i"));
  return m ? m[2] : "";
}

function inner1(text, re) {
  const m = text.match(re);
  return m ? m[1] : "";
}

// NAMED is at the top of this file, with the other constants, because decode()
// is reached from main() and main() runs before this line would.
function decode(s) {
  return s
    .replace(/&#x([0-9a-f]+);/gi, (m, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (m, d) => String.fromCodePoint(parseInt(d, 10)))
    .replace(/&(amp|lt|gt|quot|apos|nbsp);/g, (m, n) => NAMED[n]);
}

// A brace is a JSX expression in an .astro file, so a price written as {15} or
// a CSS snippet in the copy has to be escaped. The checker warns on any that
// arrive later.
function escapeBraces(s) {
  return s.replace(/\{/g, "&#123;").replace(/\}/g, "&#125;");
}

function today() {
  return new Date().toISOString().slice(0, 10);
}

// Both of these plan a file rather than write one. apply() is the only thing
// in here that touches the project, and it runs once the whole conversion has
// been worked out.
function write(file, text) {
  written.push(path.relative(ROOT, file).replace(/\\/g, "/"));
  planned.push({ kind: "write", to: file, text });
}

function copyFile(from, to) {
  written.push(path.relative(ROOT, to).replace(/\\/g, "/"));
  planned.push({ kind: "copy", from, to });
}

function die(message) {
  console.error("\n" + message + "\n");
  process.exit(1);
}

// A fault in this script, rather than something the owner did: a page shaped in
// a way the conversion has never met, a file the machine would not write. They
// get a sentence they can act on and one line of the fault to pass on, not a
// stack trace, and they get their project back exactly as it was.
function crashed(error) {
  const what = (error && error.message) || String(error);
  const where = String((error && error.stack) || "")
    .split("\n")
    .map((l) => l.trim())
    .filter((l) => l.startsWith("at ") && l.includes("generator"))
    .map((l) =>
      l
        .replace(/^at\s+/, "")
        .replace(/[^\s(]*[/\\]([^/\\)]+\.mjs)/, "$1")
        .replace(/:(\d+):\d+/, ":$1"),
    )[0];

  const wrote = undo !== null || rolledBack;
  rollBack();

  console.error("\n" + "Turning the generator on did not finish, and nothing has been changed.\n");
  console.error(
    wrote
      ? "  Every file it had written has been removed, PROGRESS.md still says static,\n" +
          "  and site/ was never touched. The site is exactly as it was: node tools/check.mjs\n" +
          "  will say so.\n"
      : "  It stopped before it wrote anything.\n",
  );
  console.error("  What went wrong: " + what);
  if (where) console.error("  Where, in the kit's own code: " + where);
  console.error(
    "\nThat is a fault in the kit, not something you did. Read those two lines back to\n" +
      "your assistant, or send them to support@directivekits.com with your business name.\n" +
      "The site in site/ is untouched either way, and it is still what the host is serving.\n",
  );
  process.exit(1);
}
