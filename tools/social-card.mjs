#!/usr/bin/env node
// The two pictures a website is asked for and cannot draw for itself: the
// card that appears when somebody sends the link to a friend, and the icon
// that appears when somebody adds the site to their phone's home screen.
//
//   node tools/social-card.mjs                 draw both from site/
//   node tools/social-card.mjs --page /menu/   a card for one page
//   node tools/social-card.mjs --design templates/bold-trade
//   node tools/social-card.mjs --no-icon       the card only
//
// Why it exists. Every design in this kit is drawn to look finished with no
// photographs at all, which is right for the page and wrong for the link: a
// site with no og:image shares to WhatsApp, Facebook and LinkedIn as a grey
// box, and the first thing an owner does when their site goes live is send
// the link to somebody. So the card is drawn from the design's own tokens and
// faces and the business's own words, and it exists whether or not the owner
// owns a single photograph.
//
// It is not a photograph and never pretends to be one: type on the design's
// own colours, nothing that could be read as a picture of their premises,
// their team or their work (the hard rule in AGENTS.md). A real photograph of
// the business, cropped to 1200x630, beats it every time; build/images.md
// says so and says how to use one instead.
//
// How it draws. The same browser the checker uses, pointed at the real page
// first: the tokens, the faces, the wordmark's own letter-spacing and the
// words are read off the page as it actually renders, not guessed from the
// CSS. Then a card document is served from the same made-up origin, so the
// design's self-hosted font loads from the folder and nothing is fetched from
// anybody's server.

import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import { fileURLToPath } from "node:url";
import { loadPlaywright, launch, contrast, serveFolder, ORIGIN } from "./check-browser.mjs";
import { readProgress } from "./check.mjs";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, "..");

const CARD_W = 1200;
const CARD_H = 630;
const ICON = 180;

const exists = (p) => fs.existsSync(p);
const read = (p) => fs.readFileSync(p, "utf8");
const kb = (n) => `${Math.max(1, Math.round(n / 1024))} KB`;

// ---------------------------------------------------------------------------
// Colour
// ---------------------------------------------------------------------------

/** Any CSS colour a token or a computed style can hand back, as [r,g,b]. */
export const toRgb = (value) => {
  const v = String(value || "").trim();
  let m = /^#([0-9a-f]{3})$/i.exec(v);
  if (m) return [...m[1]].map((c) => parseInt(c + c, 16));
  m = /^#([0-9a-f]{6})$/i.exec(v);
  if (m) return [0, 2, 4].map((i) => parseInt(m[1].slice(i, i + 2), 16));
  m = /^rgba?\(([^)]+)\)$/i.exec(v);
  if (m) {
    const parts = m[1].split(/[\s,/]+/).filter(Boolean).map(Number);
    if (parts.length >= 3 && parts.slice(0, 3).every((n) => Number.isFinite(n))) return parts.slice(0, 3);
  }
  return null;
};

const hex = (rgb) => `#${rgb.map((v) => Math.round(v).toString(16).padStart(2, "0")).join("")}`;

// ---------------------------------------------------------------------------
// What the card was drawn from, written into the card
// ---------------------------------------------------------------------------

const CRC = (() => {
  const t = new Int32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    t[n] = c;
  }
  return t;
})();

const crc32 = (buf) => {
  let c = -1;
  for (const b of buf) c = CRC[(c ^ b) & 0xff] ^ (c >>> 8);
  return (c ^ -1) >>> 0;
};

/**
 * A card goes stale the day the promise or the phone number changes, and
 * nothing on a picture says what it used to say. So the words it was drawn
 * from are written into the file itself, as a PNG iTXt chunk, and the checker
 * reads them back and compares them with the page. Any program that reads
 * PNGs ignores a chunk it does not know, and the picture is unchanged.
 */
export const withText = (png, key, value) => {
  const body = Buffer.concat([Buffer.from(key, "latin1"), Buffer.from([0, 0, 0, 0, 0]), Buffer.from(value, "utf8")]);
  const chunk = Buffer.alloc(body.length + 12);
  chunk.writeUInt32BE(body.length, 0);
  chunk.write("iTXt", 4, "latin1");
  body.copy(chunk, 8);
  chunk.writeUInt32BE(crc32(chunk.subarray(4, 8 + body.length)), 8 + body.length);
  const end = png.length - 12; // the IEND chunk, which is always last
  return Buffer.concat([png.subarray(0, end), chunk, png.subarray(end)]);
};

/** The first of these colours that clears `need` against the ground. */
const readable = (ground, need, ...tries) => {
  for (const t of tries) {
    const rgb = toRgb(t);
    if (rgb && contrast(rgb, ground) >= need) return { css: t, rgb, ratio: contrast(rgb, ground) };
  }
  const last = toRgb(tries[tries.length - 1]) || [0, 0, 0];
  return { css: tries[tries.length - 1], rgb: last, ratio: contrast(last, ground) };
};

// ---------------------------------------------------------------------------
// The words, and which card this design asks for
// ---------------------------------------------------------------------------

const section = (md, heading) => {
  const re = new RegExp(`^##\\s+${heading}\\s*$([\\s\\S]*?)(?=^##\\s|\\Z)`, "im");
  const m = re.exec(md || "");
  if (!m) return "";
  let body = m[1];
  // Repeat until stable, so nesting like "<!<!-- -->-->" cannot leave a comment behind.
  for (let prev; prev !== body; ) { prev = body; body = body.replace(/<!--[\s\S]*?-->/g, ""); }
  // An unterminated comment is a comment: drop it and everything after it.
  const open = body.indexOf("<!--");
  if (open !== -1) body = body.slice(0, open);
  return body
    .split(/\r?\n/)
    .map((l) => l.replace(/^\s*[-*]\s*/, "").trim())
    .filter(Boolean)
    .join(" ")
    .trim();
};

/** Business name and promise from the brief, where the brief has them. */
export const fromBrief = (md) => ({
  name: section(md, "Business name"),
  promise: section(md, "One-line promise"),
});

/**
 * What the design asks its card to look like, from a `## Social card` block in
 * its README:
 *
 *     ## Social card
 *     - Ground: bg
 *     - Device: run
 *
 * Ground is one of the contract's colour tokens; Device is one composition.
 * A design that says nothing gets `bg` and `bar`, which is built from the
 * seven tokens every design in the kit carries and looks like no other
 * design's card as long as its colours and faces are its own.
 */
export const cardRecipe = (md) => {
  const block = /^##\s+Social card\s*$([\s\S]*?)(?=^##\s|\Z)/im.exec(md || "");
  const text = block ? block[1] : "";
  const key = (k, fallback) => {
    const m = new RegExp(`^\\s*(?:[-*]\\s*)?${k}\\s*:\\s*\`?([a-z-]+)\`?`, "im").exec(text);
    return m ? m[1].toLowerCase() : fallback;
  };
  const ground = key("Ground", "bg");
  const device = key("Device", "bar");
  return {
    ground: ["bg", "tint", "ink", "accent"].includes(ground) ? ground : "bg",
    device: ["bar", "run", "leader"].includes(device) ? device : "bar",
    declared: Boolean(block),
  };
};

/** Which design the site was built from: the Template: line in the brief. */
const designReadme = (mode, folder) => {
  if (mode === "design") {
    const p = path.join(folder, "README.md");
    return exists(p) ? { name: path.basename(folder), text: read(p) } : null;
  }
  const brief = path.join(ROOT, "content", "brief.md");
  if (!exists(brief)) return null;
  const m = /^\s*(?:[-*]\s*)?\**Template:?\**[:\s]+\**([A-Za-z0-9][A-Za-z0-9 _-]*)/im.exec(read(brief));
  if (!m) return null;
  const name = m[1].trim().toLowerCase().replace(/\s+/g, "-");
  const p = path.join(ROOT, "templates", name, "README.md");
  return exists(p) ? { name, text: read(p) } : null;
};

/**
 * A line of words split into the two halves of a board row: what it is, and
 * the number you can plan by. "Or ring the counter, 08 0000 0004" is a name
 * and a value; "Find the corner" is not, and says so by returning null.
 */
export const splitRow = (text) => {
  const t = String(text || "").replace(/\s+/g, " ").trim();
  if (!t) return null;
  let m = /^(.*?\S)[\s,:—-]+((?:\+?\d[\d\s()+-]{5,}\d)|(?:[^\s@]+@[^\s@]+))$/.exec(t);
  if (m && m[1].length >= 3) return { name: m[1].replace(/[,:]\s*$/, ""), value: m[2] };
  m = /^(.*?\S),\s*([^,]{2,24})$/.exec(t);
  if (m && m[1].length >= 3) return { name: m[1], value: m[2] };
  return null;
};

// ---------------------------------------------------------------------------
// Reading the real page
// ---------------------------------------------------------------------------

/** Runs in the browser, on the owner's own page. */
const PROBE = `(() => {
  const root = getComputedStyle(document.documentElement);
  const token = (n) => root.getPropertyValue(n).trim();
  const body = getComputedStyle(document.body);
  const h1 = document.querySelector("h1");
  const header = document.querySelector("header");
  const mark = header ? header.querySelector("a") : null;
  const face = (el) => {
    if (!el) return null;
    const cs = getComputedStyle(el);
    return {
      family: cs.fontFamily,
      weight: cs.fontWeight,
      style: cs.fontStyle,
      spacing: cs.letterSpacing === "normal" ? "normal" : cs.letterSpacing,
      transform: cs.textTransform,
      size: parseFloat(cs.fontSize) || 0,
    };
  };
  const visible = (el) => {
    const r = el.getBoundingClientRect();
    const cs = getComputedStyle(el);
    return r.width > 1 && r.height > 1 && cs.visibility !== "hidden" && cs.display !== "none";
  };
  const main = document.querySelector("main") || document.body;
  const opening = main.querySelector("section") || main;
  let action = null;
  for (const a of opening.querySelectorAll("a[href]")) {
    if (!visible(a)) continue;
    const href = a.getAttribute("href") || "";
    const words = (a.textContent || "").trim().replace(/\\s+/g, " ");
    if (!words || words.length > 60) continue;
    const kind = href.startsWith("tel:") ? "phone" : href.startsWith("mailto:") ? "email" : /^https?:/.test(href) ? "link" : null;
    if (!kind) continue;
    if (!action || (action.kind !== "phone" && kind === "phone")) action = { kind, words, href };
  }
  const topBg = (() => {
    for (const el of [header, document.body, document.documentElement]) {
      if (!el) continue;
      const c = getComputedStyle(el).backgroundColor;
      if (c && !/rgba\\(0, 0, 0, 0\\)|transparent/.test(c)) return c;
    }
    return null;
  })();
  return {
    tokens: Object.fromEntries(["--bg", "--ink", "--muted", "--accent", "--accent-ink", "--tint", "--rule"].map((n) => [n, token(n)])),
    bodyBg: body.backgroundColor,
    bodyColour: body.color,
    bodyFace: face(document.body),
    displayFace: face(h1),
    markFace: face(mark),
    h1: h1 ? h1.textContent.trim().replace(/\\s+/g, " ") : "",
    mark: mark ? mark.textContent.trim().replace(/\\s+/g, " ") : "",
    title: (document.querySelector("title") || {}).textContent || "",
    ogTitle: (document.querySelector('meta[property="og:title"]') || {}).content || "",
    ogImage: (document.querySelector('meta[property="og:image"]') || {}).content || "",
    themeColour: (document.querySelector('meta[name="theme-color"]') || {}).content || "",
    action,
    topBg,
  };
})()`;

// ---------------------------------------------------------------------------
// The card document
// ---------------------------------------------------------------------------

/** The @font-face blocks out of the site's own stylesheet, and nothing else. */
const faceRules = (folder) => {
  const css = path.join(folder, "styles.css");
  if (!exists(css)) return "";
  const text = read(css);
  const blocks = text.match(/@font-face\s*\{[^}]*\}/g) || [];
  // url(bevan-subset.woff2) is written relative to styles.css, which sits at
  // the root of the folder the card is served from.
  return blocks.map((b) => b.replace(/url\(\s*(['"]?)([^'")]+)\1\s*\)/g, (all, q, u) => (/^(https?:|data:|\/)/.test(u) ? all : `url(/${u.replace(/^\.\//, "")})`))).join("\n");
};

const esc = (s) => String(s || "").replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" })[c]);

const fontStack = (face, fallback) => (face && face.family ? face.family : fallback);

/**
 * The card, as one document. Every colour is a literal here: the tokens were
 * read off the real page and checked against the ground before they got this
 * far, so nothing on the card depends on a token name.
 */
const cardHtml = (c) => `<!DOCTYPE html>
<html lang="en-AU"><head><meta charset="utf-8">
<style>
${c.faces}
*{margin:0;padding:0;box-sizing:border-box}
html,body{width:${CARD_W}px;height:${CARD_H}px;overflow:hidden}
body{background:${c.ground};color:${c.ink};font-family:${c.bodyFamily};-webkit-font-smoothing:antialiased}
.card{position:relative;width:${CARD_W}px;height:${CARD_H}px;display:flex;flex-direction:column;overflow:hidden}
.pad{padding:${c.padTop}px 64px 0 ${c.padLeft}px}
.mark{font-family:${c.displayFamily};font-weight:${c.markWeight};letter-spacing:${c.markSpacing};text-transform:${c.markTransform};color:${c.markColour};font-size:${c.markSize}px;line-height:1.1}
.say{flex:1;min-height:0;display:flex;align-items:center;padding:28px 64px 0 ${c.padLeft}px;overflow:hidden}
.promise{font-family:${c.displayFamily};font-weight:${c.displayWeight};font-style:${c.displayStyle};letter-spacing:${c.displaySpacing};color:${c.ink};font-size:96px;line-height:1.04;max-width:1020px;text-wrap:balance}
.band{background:${c.ink};color:${c.ground};padding:26px 64px;display:flex;align-items:center}
.band .mark{color:${c.ground}}
.foot{padding:0 64px 52px ${c.padLeft}px}
.row{display:flex;align-items:baseline;gap:14px;border-top:3px solid ${c.ink};padding-top:22px;font-family:${c.displayFamily};font-weight:${c.rowWeight};font-size:34px;color:${c.ink}}
.row__name{white-space:nowrap}
.row__dots{flex:1;align-self:center;height:34px;background-image:radial-gradient(circle,${c.ruleColour} 2.2px,transparent 2.4px);background-size:14px 14px;background-position:0 center;background-repeat:repeat-x}
.row__val{white-space:nowrap;color:${c.accent}}
.line{font-family:${c.displayFamily};font-weight:${c.rowWeight};font-size:36px;color:${c.accent};line-height:1.2}
.topbar{height:18px;background:${c.accent};flex:none}
.runv{position:absolute;left:0;top:0;width:${c.runWidth}px;background:${c.accent}}
.plate{position:absolute;left:0;bottom:0;background:${c.accent};color:${c.accentInk};font-family:${c.displayFamily};font-weight:${c.rowWeight};font-size:36px;display:flex;align-items:center;padding:26px 46px 26px ${c.padLeft}px;max-width:900px;line-height:1.1}
</style></head>
<body><div class="card">${c.body}</div></body></html>`;

const compose = (c) => {
  const mark = `<div class="mark" id="mark">${esc(c.name)}</div>`;
  const promise = `<div class="say"><div class="promise" id="promise">${esc(c.promise)}</div></div>`;
  if (c.device === "run") {
    const plate = c.action ? `<div class="plate" id="plate">${esc(c.action)}</div>` : "";
    return `<div class="runv" id="runv"></div><div class="pad">${mark}</div>${promise}<div class="foot" style="padding-bottom:${c.action ? 132 : 52}px"></div>${plate}`;
  }
  if (c.device === "leader") {
    const row = c.row
      ? `<div class="foot"><div class="row" id="row"><span class="row__name">${esc(c.row.name)}</span><span class="row__dots"></span><span class="row__val">${esc(c.row.value)}</span></div></div>`
      : c.action
        ? `<div class="foot"><div class="row" id="row"><span class="row__name">${esc(c.action)}</span><span class="row__dots"></span></div></div>`
        : "";
    return `<div class="band">${mark}</div>${promise}${row}`;
  }
  const line = c.action ? `<div class="foot"><div class="line" id="line">${esc(c.action)}</div></div>` : "";
  return `<div class="topbar"></div><div class="pad">${mark}</div>${promise}${line}`;
};

/**
 * Shrink anything that does not fit until it does, in the browser, on the
 * card itself. Two things count as not fitting: running out of the box, and
 * running past the number of lines the composition was drawn for. A promise
 * long enough to fill the card with type is a promise set smaller, not a card
 * with no air in it.
 */
const FIT = (sizes) => {
  const fit = (id, max, min, maxLines) => {
    const el = document.getElementById(id);
    if (!el) return null;
    const box = el.parentElement;
    let size = max;
    el.style.fontSize = `${size}px`;
    const lines = () => {
      const lh = parseFloat(getComputedStyle(el).lineHeight) || size * 1.1;
      return Math.max(1, Math.round(el.scrollHeight / lh));
    };
    const over = () => el.scrollHeight > box.clientHeight + 1 || el.scrollWidth > box.clientWidth + 1 || (maxLines ? lines() > maxLines : false);
    let guard = 0;
    while (size > min && guard++ < 80 && over()) {
      size -= 2;
      el.style.fontSize = `${size}px`;
    }
    return size;
  };
  const out = {};
  out.promise = fit("promise", sizes.promise, 44, 3);
  out.mark = fit("mark", sizes.mark, 18, 1);
  for (const id of ["row", "line", "plate"]) {
    const v = fit(id, sizes.foot, 22, 2);
    if (v) out.foot = v;
  }
  const runv = document.getElementById("runv");
  const plate = document.getElementById("plate");
  if (runv) runv.style.height = `${plate ? plate.getBoundingClientRect().top : sizes.height}px`;
  return out;
};

// ---------------------------------------------------------------------------
// The run
// ---------------------------------------------------------------------------

const usage = `Usage:
  node tools/social-card.mjs [folder]        draw the card and the home-screen
                                             icon from site/ (or dist/ when the
                                             Build line in PROGRESS.md says astro)
  node tools/social-card.mjs --page /menu/   draw a card for one page
  node tools/social-card.mjs --design templates/bold-trade
  node tools/social-card.mjs --out <file>    write the card somewhere else
  node tools/social-card.mjs --no-icon       the card only
`;

export const run = async (argv) => {
  const args = argv.slice(2);
  if (args.includes("--help") || args.includes("-h")) {
    console.log(usage);
    return 0;
  }
  // Three flags take a value, one does not, and anything left over is the
  // folder. Parsed in one pass so a path that looks like a flag, or a flag
  // given twice, does not turn into a folder nobody asked for.
  const takesValue = new Set(["--design", "--out", "--page"]);
  const flags = {};
  const loose = [];
  for (let i = 0; i < args.length; i++) {
    const a = args[i];
    if (takesValue.has(a)) flags[a] = args[++i] ?? "";
    else if (a.startsWith("-")) flags[a] = true;
    else loose.push(a);
  }
  const flag = (name) => (typeof flags[name] === "string" ? flags[name] : null);
  const progress = readProgress();
  const mode = "--design" in flags ? "design" : "site";
  let folder = flag("--design") || loose[0];
  if (!folder) folder = path.join(ROOT, progress.build === "astro" ? "dist" : "site");
  folder = path.resolve(folder);
  // "/menu/", "menu", "menu/" and "/menu" are all the same page; a shell that
  // rewrites a leading slash into a drive path is the reason this is lenient.
  const asked = (flag("--page") || "").trim().replace(/^[A-Za-z]:[\/].*?[\/]([^\/]+)[\/]?$/, "$1");
  const bare = asked.replace(/^\/+|\/+$/g, "");
  const sitePath = !bare ? "/" : /\.html?$/i.test(bare) ? `/${bare}` : `/${bare}/`;

  if (!exists(path.join(folder, "index.html"))) {
    console.log(`There is no index.html in ${path.relative(ROOT, folder) || folder}, so there is no page to draw a card from. Build the site first.`);
    return 1;
  }

  // Where the two files go. With the generator on, the pages are built into
  // dist/ and everything static is copied from public/, so that is where a
  // file the owner keeps has to live.
  const outRoot = mode === "site" && progress.build === "astro" && exists(path.join(ROOT, "public")) ? path.join(ROOT, "public") : folder;
  const slug = sitePath.replace(/^\/+|\/+$/g, "").replace(/[^a-z0-9]+/gi, "-").toLowerCase();
  // A design folder never carries a card: a card carries a business's words,
  // and the sample business's words are the one thing nothing in this kit can
  // grep out of a picture. So a card drawn from a design is a preview, and it
  // goes where previews go unless the person asking says otherwise.
  const preview = mode === "design" && !flag("--out");
  const cardOut = path.resolve(flag("--out") || (preview ? path.join(os.tmpdir(), `directive-card-${path.basename(folder)}.png`) : path.join(outRoot, "images", slug ? `social-card-${slug}.png` : "social-card.png")));
  const iconOut = path.join(outRoot, "apple-touch-icon.png");

  const design = designReadme(mode, folder);
  const recipe = cardRecipe(design?.text || "");
  const brief = mode === "site" && exists(path.join(ROOT, "content", "brief.md")) ? fromBrief(read(path.join(ROOT, "content", "brief.md"))) : { name: "", promise: "" };

  const pw = await loadPlaywright();
  const browser = await launch(pw.chromium);
  const notes = [];
  let card;
  try {
    const serve = serveFolder(folder);
    const page = await browser.newPage({ viewport: { width: 1200, height: 900 }, deviceScaleFactor: 1 });
    await page.route((u) => u.href.startsWith(`${ORIGIN}/`), serve);
    await page.goto(`${ORIGIN}${sitePath}`, { waitUntil: "load" });
    await page.evaluate(() => document.fonts.ready.then(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))))).catch(() => {});
    const probe = await page.evaluate(PROBE);
    await page.close();

    // -- the words --------------------------------------------------------
    // The brief is the business, so the name comes from it first. The promise
    // is the front page's: a second page has a promise of its own and it is
    // the h1 standing on that page, not the one in the brief.
    const name = brief.name || probe.mark || probe.title.split(/[|·—-]/)[0].trim();
    const promise = (sitePath === "/" ? brief.promise : "") || probe.h1 || probe.ogTitle || brief.promise;
    if (!name || !promise) {
      console.log("The page does not say who the business is or what it promises: no wordmark in the header and no h1, and content/brief.md has no Business name or One-line promise. Fill one of the two in and run it again.");
      return 1;
    }
    if (brief.name && probe.mark && brief.name !== probe.mark) notes.push(`the brief calls the business "${brief.name}" and the page's wordmark says "${probe.mark}"; the card carries the brief's`);
    const action = probe.action ? probe.action.words : "";

    // -- the colours ------------------------------------------------------
    const t = probe.tokens;
    const groundCss = t[`--${recipe.ground}`] || (recipe.ground === "bg" ? probe.bodyBg : null) || probe.bodyBg;
    const ground = toRgb(groundCss);
    if (!ground) {
      console.log(`The page's ${recipe.ground} colour could not be read (${groundCss || "nothing"}), so the card has no ground to sit on. The design contract asks for --bg, --ink, --muted, --accent, --accent-ink, --tint and --rule at the top of styles.css.`);
      return 1;
    }
    const inkPick = readable(ground, 4.5, recipe.ground === "ink" || recipe.ground === "accent" ? t["--bg"] || probe.bodyBg : t["--ink"] || probe.bodyColour, t["--accent-ink"], "#ffffff", "#000000");
    const accentPick = readable(ground, 4.5, t["--accent"], inkPick.css);
    const rulePick = readable(ground, 1.35, t["--rule"], t["--muted"], inkPick.css);
    const bandGround = toRgb(t["--ink"]) || toRgb(probe.bodyColour) || [0, 0, 0];
    if (accentPick.css === inkPick.css && t["--accent"]) notes.push(`the accent ${t["--accent"].trim()} is only ${contrast(toRgb(t["--accent"]), ground).toFixed(2)}:1 on this card's ground, so the card uses the ink instead: type on it has to clear 4.5:1 like type on the page`);

    // -- the card ---------------------------------------------------------
    const row = recipe.device === "leader" ? splitRow(action) : null;
    const c = {
      device: recipe.device,
      name,
      promise,
      action,
      row,
      faces: faceRules(folder),
      ground: hex(ground),
      ink: inkPick.css.trim(),
      accent: accentPick.css.trim(),
      accentInk: (t["--accent-ink"] || "#ffffff").trim(),
      ruleColour: rulePick.css.trim(),
      displayFamily: fontStack(probe.displayFace, "Georgia, serif"),
      displayWeight: probe.displayFace?.weight || 700,
      displayStyle: probe.displayFace?.style || "normal",
      displaySpacing: probe.displayFace?.spacing || "normal",
      bodyFamily: fontStack(probe.bodyFace, "system-ui, sans-serif"),
      markWeight: probe.markFace?.weight || probe.displayFace?.weight || 700,
      markSpacing: probe.markFace?.spacing || "normal",
      markTransform: probe.markFace?.transform || "none",
      markColour: recipe.device === "leader" ? hex(ground) : inkPick.css.trim(),
      markSize: 34,
      rowWeight: probe.markFace?.weight || 700,
      runWidth: 20,
      padLeft: recipe.device === "run" ? 64 + 20 + 28 : 64,
      padTop: recipe.device === "bar" ? 44 : 54,
    };
    c.body = compose(c);
    const doc = cardHtml(c);

    // The card is served from the same origin as the folder, so the design's
    // own self-hosted font loads from the folder and the page asks nothing of
    // the internet.
    const cardPage = await browser.newPage({ viewport: { width: CARD_W, height: CARD_H }, deviceScaleFactor: 1 });
    const outside = [];
    cardPage.on("request", (r) => {
      if (/^https?:/i.test(r.url()) && !r.url().startsWith(`${ORIGIN}/`)) outside.push(r.url());
    });
    await cardPage.route((u) => u.href.startsWith(`${ORIGIN}/`), async (route) => {
      if (new URL(route.request().url()).pathname === "/__card.html") return route.fulfill({ status: 200, contentType: "text/html; charset=utf-8", body: doc });
      return serve(route);
    });
    await cardPage.goto(`${ORIGIN}/__card.html`, { waitUntil: "load" });
    await cardPage.evaluate(() => document.fonts.ready.then(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))))).catch(() => {});
    const fitted = await cardPage.evaluate(FIT, { promise: 96, mark: 34, foot: 36, height: CARD_H });
    await cardPage.evaluate(() => document.fonts.ready.then(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))))).catch(() => {});
    let png = await cardPage.screenshot({ type: "png", clip: { x: 0, y: 0, width: CARD_W, height: CARD_H } });
    await cardPage.close();
    png = withText(
      png,
      "Description",
      JSON.stringify({
        kit: "Directive Website Kit, tools/social-card.mjs",
        page: sitePath,
        name,
        promise,
        action,
        // What the page said when it was drawn. The checker compares this,
        // not the promise, because the promise may come from the brief.
        h1: probe.h1,
        drawn: new Date().toISOString().slice(0, 10),
      }),
    );
    if (outside.length) notes.push(`the card asked the internet for ${outside[0]}; a card is drawn from the folder only, so that request is a mistake in the design's stylesheet`);

    fs.mkdirSync(path.dirname(cardOut), { recursive: true });
    fs.writeFileSync(cardOut, png);
    card = { png, fitted, c, probe, inkPick, accentPick, design, recipe };

    // -- the home-screen icon ---------------------------------------------
    if (!flags["--no-icon"]) {
      const favicon = ["favicon.svg", "favicon.png", "favicon.ico"].find((f) => exists(path.join(folder, f)));
      if (!favicon) notes.push("no favicon in the folder, so no home-screen icon was drawn");
      else {
        const iconDoc = `<!DOCTYPE html><html><head><meta charset="utf-8"><style>*{margin:0;padding:0}html,body{width:${ICON}px;height:${ICON}px;overflow:hidden;background:${c.ground}}img{width:${ICON}px;height:${ICON}px;display:block}</style></head><body><img src="/${favicon}" alt=""></body></html>`;
        const iconPage = await browser.newPage({ viewport: { width: ICON, height: ICON }, deviceScaleFactor: 1 });
        await iconPage.route((u) => u.href.startsWith(`${ORIGIN}/`), async (route) => {
          if (new URL(route.request().url()).pathname === "/__icon.html") return route.fulfill({ status: 200, contentType: "text/html; charset=utf-8", body: iconDoc });
          return serve(route);
        });
        await iconPage.goto(`${ORIGIN}/__icon.html`, { waitUntil: "load" });
        await iconPage.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));
        const icon = await iconPage.screenshot({ type: "png", clip: { x: 0, y: 0, width: ICON, height: ICON } });
        await iconPage.close();
        fs.writeFileSync(iconOut, icon);
        card.icon = { bytes: icon.length, from: favicon };
      }
    }
  } finally {
    await browser.close().catch(() => {});
  }

  // -- what happened --------------------------------------------------------
  const rel = (p) => path.relative(ROOT, p).split(path.sep).join("/");
  const { c, probe, inkPick, fitted } = card;
  console.log(`\n${c.name} — ${card.design ? card.design.name : "no design named in the brief"}, the ${c.device} card${card.recipe.declared ? "" : " (the design's README does not say, so this is the default)"}`);
  console.log(`  ${preview ? cardOut : rel(cardOut)}  ${CARD_W}x${CARD_H}, ${kb(card.png.length)}${preview ? " — a preview of this design, drawn from its sample business. A design folder never ships a card" : ""}`);
  if (card.icon) console.log(`  ${rel(iconOut)}  ${ICON}x${ICON}, ${kb(card.icon.bytes)}, drawn from ${card.icon.from}`);
  console.log(`\n  "${c.promise}" at ${fitted.promise}px, ${hex(inkPick.rgb)} on ${c.ground}, ${inkPick.ratio.toFixed(2)}:1`);
  if (c.action) console.log(`  and the way to act: "${c.action}"`);
  for (const n of notes) console.log(`  note: ${n}`);

  const measured = probe.topBg ? hex(toRgb(probe.topBg) || [255, 255, 255]) : null;
  if (measured) {
    const said = probe.themeColour ? hex(toRgb(probe.themeColour) || [0, 0, 0]) : null;
    if (!said) console.log(`\n  The top of the page is painted ${measured}. In the head of every page:\n    <meta name="theme-color" content="${measured}">`);
    else if (said !== measured) console.log(`\n  theme-color says ${said} and the top of the page is painted ${measured}; the browser's own bar takes the first one, so a phone shows a stripe that is not the page.`);
  }
  // The address the card will have once the site has one: where it sits
  // inside the published folder, never where it sits on this laptop.
  const inFolder = path.relative(outRoot, cardOut).split(path.sep).join("/");
  const published = inFolder.startsWith("..") ? `images/${path.basename(cardOut)}` : inFolder;
  console.log(`\n  The card is a file in the folder until deploy gives it an address. In the head of every page, with the live address:\n    <meta property="og:image" content="https://<address>/${published}">\n`);
  return 0;
};

if (process.argv[1]?.endsWith("social-card.mjs")) {
  run(process.argv)
    .then((code) => process.exit(code))
    .catch((e) => {
      console.error(`\nThe card could not be drawn: ${e?.stack || e}`);
      process.exit(2);
    });
}
