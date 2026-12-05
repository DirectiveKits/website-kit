#!/usr/bin/env node
// The set-level checker. tools/check.mjs holds one design to the bar; this
// holds the shipping set against itself, which is the thing nine separate
// reviews cannot see.
//
//   node tools/check-set.mjs                 every design folder under templates/
//   node tools/check-set.mjs a/design b/des  those folders only
//   node tools/check-set.mjs --json          the same run, for a machine
//
// Seven measures, taken the way the cross-reviewer of 2026-09-13 took them by
// hand: palette distance, resolved faces, type scale, headings, copy
// skeletons, section order, and the shape of every empty photo slot.
//
// Warnings only. Exit code is always 0. This is our tool, not the owner's: a
// site built from one design has no set to be distinct from, and a design that
// is a cousin of another design is a conversation, not a blocker.
//
// tools/README.md says why each measure is here.

import fs from "node:fs";
import path from "node:path";
import process from "node:process";
import { fileURLToPath, pathToFileURL } from "node:url";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, "..");

// The bars. Each one is the number the cross-review found by hand.
const GROUND_DE = 4; // two page grounds closer than this are the same paper
const ACCENT_DE = 8; // two accents closer than this are the same colour
const ACCENT_HUE = 15; // degrees
const ACCENT_DL = 15; // "at similar lightness", in L*
const SCALE_NEAR = 0.2; // two h1:body ratios within this fraction
const LEAD_MIN_TOKENS = 5;
const ATTRIB_MIN_TOKENS = 3;
const HEADING_PREFIX_MIN = 3;
const HEADING_EDIT_MAX = 2;

// ---------------------------------------------------------------------------
// Colour. sRGB in, CIELAB out, CIEDE2000 between two of them. No dependency:
// the browser hands over every colour as rgb(), so there is nothing to parse
// but three numbers.
// ---------------------------------------------------------------------------

export const parseRgb = (s) => {
  const m = /rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)/.exec(String(s || ""));
  if (!m) return null;
  return [Number(m[1]), Number(m[2]), Number(m[3])];
};

export const hex = (rgb) => (rgb ? `#${rgb.map((v) => Math.round(v).toString(16).padStart(2, "0")).join("")}` : "");

export const lab = (rgb) => {
  const f = (v) => {
    const x = v / 255;
    return x <= 0.04045 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4);
  };
  const [R, G, B] = rgb.map(f);
  let X = (R * 0.4124564 + G * 0.3575761 + B * 0.1804375) / 0.95047;
  let Y = R * 0.2126729 + G * 0.7151522 + B * 0.072175;
  let Z = (R * 0.0193339 + G * 0.119192 + B * 0.9503041) / 1.08883;
  const g = (t) => (t > 0.008856451679035631 ? Math.cbrt(t) : (903.2962962962963 * t + 16) / 116);
  const fx = g(X);
  const fy = g(Y);
  const fz = g(Z);
  return [116 * fy - 16, 500 * (fx - fy), 200 * (fy - fz)];
};

const rad = (d) => (d * Math.PI) / 180;
const deg = (r) => (r * 180) / Math.PI;

/** CIEDE2000, the whole formula, because ΔE76 calls two reds the same colour. */
export const deltaE2000 = (l1, l2) => {
  const [L1, a1, b1] = l1;
  const [L2, a2, b2] = l2;
  const C1 = Math.hypot(a1, b1);
  const C2 = Math.hypot(a2, b2);
  const Cb = (C1 + C2) / 2;
  const G = 0.5 * (1 - Math.sqrt(Math.pow(Cb, 7) / (Math.pow(Cb, 7) + Math.pow(25, 7))));
  const ap1 = a1 * (1 + G);
  const ap2 = a2 * (1 + G);
  const Cp1 = Math.hypot(ap1, b1);
  const Cp2 = Math.hypot(ap2, b2);
  const hp = (ap, bb) => {
    if (ap === 0 && bb === 0) return 0;
    const h = deg(Math.atan2(bb, ap));
    return h < 0 ? h + 360 : h;
  };
  const hp1 = hp(ap1, b1);
  const hp2 = hp(ap2, b2);
  const dL = L2 - L1;
  const dC = Cp2 - Cp1;
  let dh = 0;
  if (Cp1 * Cp2 !== 0) {
    dh = hp2 - hp1;
    if (dh > 180) dh -= 360;
    else if (dh < -180) dh += 360;
  }
  const dH = 2 * Math.sqrt(Cp1 * Cp2) * Math.sin(rad(dh) / 2);
  const Lb = (L1 + L2) / 2;
  const Cpb = (Cp1 + Cp2) / 2;
  let hpb;
  if (Cp1 * Cp2 === 0) hpb = hp1 + hp2;
  else if (Math.abs(hp1 - hp2) <= 180) hpb = (hp1 + hp2) / 2;
  else hpb = hp1 + hp2 < 360 ? (hp1 + hp2 + 360) / 2 : (hp1 + hp2 - 360) / 2;
  const T = 1 - 0.17 * Math.cos(rad(hpb - 30)) + 0.24 * Math.cos(rad(2 * hpb)) + 0.32 * Math.cos(rad(3 * hpb + 6)) - 0.2 * Math.cos(rad(4 * hpb - 63));
  const dTheta = 30 * Math.exp(-Math.pow((hpb - 275) / 25, 2));
  const Rc = 2 * Math.sqrt(Math.pow(Cpb, 7) / (Math.pow(Cpb, 7) + Math.pow(25, 7)));
  const Sl = 1 + (0.015 * Math.pow(Lb - 50, 2)) / Math.sqrt(20 + Math.pow(Lb - 50, 2));
  const Sc = 1 + 0.045 * Cpb;
  const Sh = 1 + 0.015 * Cpb * T;
  const Rt = -Math.sin(rad(2 * dTheta)) * Rc;
  return Math.sqrt(Math.pow(dL / Sl, 2) + Math.pow(dC / Sc, 2) + Math.pow(dH / Sh, 2) + Rt * (dC / Sc) * (dH / Sh));
};

export const lch = (rgb) => {
  const [L, a, b] = lab(rgb);
  let h = deg(Math.atan2(b, a));
  if (h < 0) h += 360;
  return { L, C: Math.hypot(a, b), h };
};

const hueGap = (h1, h2) => {
  const d = Math.abs(h1 - h2) % 360;
  return d > 180 ? 360 - d : d;
};

// ---------------------------------------------------------------------------
// Copy skeletons. Not a banned list: the set is its own dictionary. A word
// only one design uses is that design's own vocabulary and is masked; a word
// two or more designs use is the shape they share and is kept. Numbers,
// street names, days and proper nouns are masked by their own shape.
// ---------------------------------------------------------------------------

const NUMBER_WORDS = new Set([
  "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen",
  "seventeen", "eighteen", "nineteen", "twenty", "thirty", "forty", "fifty", "sixty", "seventy", "eighty", "ninety", "hundred", "thousand",
  "first", "second", "third", "fourth", "fifth", "sixth", "seventh", "eighth", "ninth", "tenth", "half", "dozen", "single", "couple",
]);
const STREET_WORD = /^(st|street|rd|road|lane|ln|ave|av|avenue|parade|pde|terrace|tce|drive|dr|place|pl|court|ct|crescent|cres|highway|hwy|way|esplanade|esp|quay|mall|row|walk|close|circuit|boulevard|blvd)$/i;
const DAY_WORD = /^(mon|tue|tues|wed|thu|thur|thurs|fri|sat|sun|monday|tuesday|wednesday|thursday|friday|saturday|sunday|weekday|weekdays|weekend|weekends|january|february|march|april|may|june|july|august|september|october|november|december|jan|feb|mar|apr|jun|jul|aug|sep|sept|oct|nov|dec)$/i;
const PUNCT = /^[^A-Za-z0-9]+$/;

export const tokens = (text) => String(text || "").match(/[A-Za-z][A-Za-z'’-]*|\d[\d.,:/–-]*|[^\sA-Za-z0-9]/g) || [];

export const firstSentence = (text) => {
  const t = String(text || "").trim();
  const m = /^[\s\S]*?[.!?](?=\s|$)/.exec(t);
  return (m ? m[0] : t).trim();
};

/** A sentence with its own vocabulary taken out, so only its shape is left. */
export const skeleton = (text, df) => {
  const raw = tokens(text);
  const out = [];
  const rare = (w) => (df.get(w) ?? 0) <= 1;
  for (let i = 0; i < raw.length; i++) {
    const t = raw[i];
    if (/^\d/.test(t)) {
      out.push("#");
      continue;
    }
    if (PUNCT.test(t)) {
      out.push(t);
      continue;
    }
    const low = t.toLowerCase().replace(/[’']s$/, "");
    if (NUMBER_WORDS.has(low) || NUMBER_WORDS.has(low.split("-")[0])) {
      out.push("#");
      continue;
    }
    if (DAY_WORD.test(low)) {
      out.push("<day>");
      continue;
    }
    if (/^[A-Z]/.test(t)) {
      // A run of capitalised words ending in a street word is an address.
      let j = i;
      const run = [t];
      while (j + 1 < raw.length && /^[A-Z][A-Za-z’']*$/.test(raw[j + 1])) {
        run.push(raw[j + 1]);
        j++;
      }
      if (run.length > 1 && STREET_WORD.test(run[run.length - 1])) {
        out.push("<street>");
        i = j;
        continue;
      }
      if ((df.get(low) ?? 0) <= 2) {
        out.push("<name>");
        continue;
      }
    }
    out.push(rare(low) ? "<w>" : low);
  }
  return out;
};

const words = (s) =>
  String(s || "")
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter(Boolean);

/** Levenshtein over words, so "within two words of" is a number. */
export const wordDistance = (a, b) => {
  const m = a.length;
  const n = b.length;
  const d = Array.from({ length: m + 1 }, (_, i) => [i, ...Array(n).fill(0)]);
  for (let j = 0; j <= n; j++) d[0][j] = j;
  for (let i = 1; i <= m; i++) for (let j = 1; j <= n; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return d[m][n];
};

/** A mask stands for a word, so "#" is a token and not a full stop. */
const isMask = (t) => t === "#" || /^<[a-z]+>$/.test(t);
const bare = (list) => list.filter((t) => isMask(t) || !PUNCT.test(t));

/** How many leading tokens two skeletons share, punctuation not counted. */
export const sharedPrefix = (a, b) => {
  const x = bare(a);
  const y = bare(b);
  let n = 0;
  while (n < x.length && n < y.length && x[n] === y[n]) n++;
  return n;
};

// ---------------------------------------------------------------------------
// The page probe. One evaluate per design at 1440, a small one at 390.
// ---------------------------------------------------------------------------

/**
 * Every custom property name the folder's stylesheets declare. Read off the
 * files rather than out of `document.styleSheets`, because a page opened from
 * file:// is its own origin and a linked stylesheet's `cssRules` throws. The
 * names go into the page and are resolved there, so the value measured is the
 * one the browser computed and not the one the file wrote down.
 */
export const declaredProps = (folder) => {
  const names = new Set();
  const walk = (dir) => {
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      if (e.name.startsWith(".")) continue;
      const p = path.join(dir, e.name);
      if (e.isDirectory()) walk(p);
      else if (/\.(css|html)$/i.test(e.name)) for (const m of fs.readFileSync(p, "utf8").matchAll(/(--[a-zA-Z0-9_-]+)\s*:/g)) names.add(m[1]);
    }
  };
  walk(folder);
  return [...names];
};

const PROBE = (names) => {
  const cs = (el) => getComputedStyle(el);
  const clean = (s) => String(s || "").replace(/\s+/g, " ").trim();

  const pen = document.createElement("div");
  pen.setAttribute("style", "position:absolute;left:-9999px;top:0;visibility:hidden");
  document.body.appendChild(pen);
  // Every design carries the reduced-motion block, which sets
  // transition-duration: 0.01ms !important on *, and the initial
  // transition-property is "all". So a colour written onto this element is
  // mid-transition when it is read back, and the value that comes out is the
  // one before it. Two designs measured their neighbour's paper that way.
  pen.style.setProperty("transition", "none", "important");
  pen.style.setProperty("animation", "none", "important");
  const SENTINEL = "rgb(1, 2, 3)";
  /** A custom property value, but only if a browser reads it as a colour. */
  const asColour = (value) => {
    const v = clean(value);
    if (!v) return null;
    pen.style.color = SENTINEL;
    pen.style.color = v;
    const got = cs(pen).color;
    if (got === SENTINEL && !/^(#010203|rgb\(\s*1\s*,\s*2\s*,\s*3\s*\))$/i.test(v.replace(/\s+/g, " "))) return null;
    return got;
  };

  // The folder's own custom properties, resolved off the root.
  const rootStyle = cs(document.documentElement);
  const props = {};
  for (const n of names) props[n] = clean(rootStyle.getPropertyValue(n));

  const pick = (re, reject) => {
    const hits = names.filter((n) => re.test(n) && !(reject && reject.test(n))).sort((a, b) => a.length - b.length || a.localeCompare(b));
    for (const n of hits) {
      const c = asColour(props[n]);
      if (c) return { token: n, declared: props[n], rgb: c };
    }
    return null;
  };

  const ground = pick(/^--(bg|background|page|paper|ground|canvas|surface|sheet)$/i);
  const ink = pick(/^--(ink|text|fg|foreground|type|body)$/i, /font|face|family|size/i);
  const accent = pick(/^--(accent|brand|spot|highlight|action|primary|signal)$/i, /-(ink|text|on|fg|dark|light)$/i);

  // Fallbacks, when a design names its tokens something nobody guessed.
  let bgEl = document.body;
  let bgFallback = cs(bgEl).backgroundColor;
  while (/rgba\(0, 0, 0, 0\)|transparent/.test(bgFallback) && bgEl.parentElement) {
    bgEl = bgEl.parentElement;
    bgFallback = cs(bgEl).backgroundColor;
  }
  if (/rgba\(0, 0, 0, 0\)|transparent/.test(bgFallback)) bgFallback = "rgb(255, 255, 255)";
  const inkFallback = cs(document.body).color;
  const chroma = (c) => {
    const m = /rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)/.exec(c);
    if (!m) return 0;
    const v = [Number(m[1]), Number(m[2]), Number(m[3])];
    return Math.max(...v) - Math.min(...v);
  };
  const tally = new Map();
  for (const el of document.querySelectorAll("a, button, [role=button], .btn, input[type=submit]")) {
    const s = cs(el);
    if (s.display === "none" || s.visibility === "hidden") continue;
    for (const c of [s.backgroundColor, s.color, s.borderTopColor]) {
      if (/rgba\(0, 0, 0, 0\)|transparent/.test(c)) continue;
      if (chroma(c) < 18) continue;
      tally.set(c, (tally.get(c) || 0) + 1);
    }
  }
  const accentFallback = [...tally.entries()].sort((a, b) => b[1] - a[1])[0]?.[0] || null;

  // Faces, probed by canvas width rather than read off the stylesheet.
  const TEST = "Hamburgefonstiv mmmwwwiiill 0123456789";
  const ctx = document.createElement("canvas").getContext("2d");
  const GENERIC = ["monospace", "serif", "sans-serif"];
  const base = {};
  for (const g of GENERIC) {
    ctx.font = `72px ${g}`;
    base[g] = ctx.measureText(TEST).width;
  }
  const isGeneric = (f) => /^(serif|sans-serif|monospace|cursive|fantasy|system-ui|ui-serif|ui-sans-serif|ui-monospace|ui-rounded|-apple-system|blinkmacsystemfont|math|emoji)$/i.test(f);
  const available = (fam) => {
    const q = fam.replace(/["']/g, "");
    return GENERIC.some((g) => {
      ctx.font = `72px "${q}", ${g}`;
      return Math.abs(ctx.measureText(TEST).width - base[g]) > 0.5;
    });
  };
  const resolve = (stack) => {
    const fams = String(stack || "")
      .split(",")
      .map((s) => s.trim().replace(/^["']|["']$/g, ""))
      .filter(Boolean);
    for (const f of fams) {
      if (isGeneric(f)) return { face: f, generic: true, stack: fams };
      if (available(f)) return { face: f, generic: false, stack: fams };
    }
    return { face: fams[fams.length - 1] || "", generic: true, stack: fams };
  };

  // Every visible run of text, with the face and size drawing it.
  const runs = [];
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const node = walker.currentNode;
    const text = clean(node.textContent);
    if (!text) continue;
    const el = node.parentElement;
    if (!el) continue;
    const tag = el.tagName.toLowerCase();
    if (["script", "style", "noscript", "title"].includes(tag)) continue;
    const s = cs(el);
    if (s.display === "none" || s.visibility === "hidden") continue;
    runs.push({ tag, len: text.length, size: Math.round(parseFloat(s.fontSize) * 10) / 10, family: s.fontFamily, heading: /^h[1-6]$/.test(tag), inProse: Boolean(el.closest("p, li, blockquote, dd")) });
  }
  // The body size is the size carrying the most running prose, so a page of
  // labels, figures and captions does not vote on it.
  let prose = runs.filter((r) => r.inProse && !r.heading && r.len > 40);
  if (!prose.length) prose = runs.filter((r) => !r.heading && r.len > 25);
  const most = (key, list) => {
    const t = new Map();
    for (const r of list) t.set(r[key], (t.get(r[key]) || 0) + r.len);
    return [...t.entries()].sort((a, b) => b[1] - a[1])[0]?.[0] ?? null;
  };
  const bodySize = most("size", prose.length ? prose : runs);
  const bodyStack = most("family", prose.length ? prose : runs);

  const h1 = document.querySelector("h1");
  const drawnText = h1 ? h1.querySelector("svg text") : null;
  const displayEl = drawnText || h1;
  const h1Size = h1 ? parseFloat(cs(h1).fontSize) : null;
  const h1Box = h1 ? Math.round(h1.getBoundingClientRect().height) : null;

  const sections = [...document.querySelectorAll("section[id]")].map((s) => s.id);

  const headings = [...document.querySelectorAll("h1, h2, h3, h4, h5, h6")]
    .filter((h) => {
      const s = cs(h);
      return s.display !== "none" && s.visibility !== "hidden";
    })
    .map((h) => ({ level: Number(h.tagName[1]), text: clean(h.textContent) || clean(h.getAttribute("aria-label")), section: h.closest("section[id]")?.id || "" }))
    .filter((h) => h.text);

  const leadOf = (id) => {
    const sec = document.getElementById(id);
    if (!sec) return null;
    for (const p of sec.querySelectorAll("p, .lead, .lede, .say, .strapline")) {
      const s = cs(p);
      if (s.display === "none" || s.visibility === "hidden") continue;
      const text = clean(p.textContent);
      if (text.split(/\s+/).length < 8) continue;
      const linked = [...p.querySelectorAll("a")].reduce((n, a) => n + clean(a.textContent).length, 0);
      if (linked > text.length * 0.6) continue;
      return text;
    }
    return null;
  };

  const attributions = [];
  for (const q of document.querySelectorAll("blockquote")) {
    let who = q.querySelector("cite");
    if (!who) {
      const fig = q.closest("figure");
      if (fig) who = fig.querySelector("figcaption, cite");
    }
    if (!who) {
      const n = q.nextElementSibling;
      if (n && /^(figcaption|cite|footer|p)$/i.test(n.tagName)) who = n;
    }
    const t = who ? clean(who.textContent) : "";
    if (t && t.length < 90) attributions.push(t);
  }

  // The shape of an empty photo slot: tags, with a single-child generic
  // wrapper collapsed and a run of identical siblings collapsed to one, so
  // three fact rows and four fact rows are the same component. A second
  // fingerprint keeps the class-name shape beside it, for the eye.
  const CLASS_NOISE = /^(is-|has-|js-)/;
  const classShape = (el) => {
    const list = [...el.classList].filter((c) => !CLASS_NOISE.test(c));
    if (!list.length) return "";
    return `[${list.map((c) => (c.includes("__") ? "__" : c.includes("--") ? "--" : ".")).sort().join("")}]`;
  };
  const directText = (el) => [...el.childNodes].some((n) => n.nodeType === 3 && clean(n.textContent).length > 1);
  const kidsOf = (el) => [...el.children].filter((c) => !["script", "style"].includes(c.tagName.toLowerCase()));
  const shape = (el, withClass, depth = 0) => {
    let e = el;
    if (depth > 0) {
      while (/^(div|span)$/i.test(e.tagName) && kidsOf(e).length === 1 && !directText(e)) e = kidsOf(e)[0];
    }
    if (depth > 6) return e.tagName.toLowerCase();
    const kids = kidsOf(e).map((c) => shape(c, withClass, depth + 1));
    const runsOut = [];
    for (const k of kids) {
      const last = runsOut[runsOut.length - 1];
      if (last && last.replace(/\+$/, "") === k) runsOut[runsOut.length - 1] = `${k}+`;
      else runsOut.push(k);
    }
    const name = e.tagName.toLowerCase() + (withClass ? classShape(e) : "");
    return runsOut.length ? `${name}(${runsOut.join(",")})` : name;
  };

  const slots = [...document.querySelectorAll("[data-photo]")].map((el) => ({
    name: el.getAttribute("data-photo") || "",
    empty: el.classList.contains("is-empty"),
    tags: shape(el, false),
    classes: shape(el, true),
  }));

  const corpus = clean(document.body.innerText || document.body.textContent);

  pen.remove();
  return { props, ground, ink, accent, bgFallback, inkFallback, accentFallback, bodySize, bodyStack, bodyFace: resolve(bodyStack), displayFace: resolve(displayEl ? cs(displayEl).fontFamily : ""), drawn: Boolean(drawnText), h1Size, h1Box, sections, headings, heroLead: leadOf("hero"), aboutLead: leadOf("about"), attributions, slots, corpus };
};

const SMALL_PROBE = () => {
  const cs = (el) => getComputedStyle(el);
  const runs = [];
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const node = walker.currentNode;
    const text = String(node.textContent || "").replace(/\s+/g, " ").trim();
    if (!text) continue;
    const el = node.parentElement;
    if (!el) continue;
    const tag = el.tagName.toLowerCase();
    if (["script", "style", "noscript", "title"].includes(tag)) continue;
    const s = cs(el);
    if (s.display === "none" || s.visibility === "hidden") continue;
    if (/^h[1-6]$/.test(tag) || text.length <= 40 || !el.closest("p, li, blockquote, dd")) continue;
    runs.push({ len: text.length, size: Math.round(parseFloat(s.fontSize) * 10) / 10 });
  }
  const t = new Map();
  for (const r of runs) t.set(r.size, (t.get(r.size) || 0) + r.len);
  const bodySize = [...t.entries()].sort((a, b) => b[1] - a[1])[0]?.[0] ?? null;
  const h1 = document.querySelector("h1");
  return { bodySize, h1Size: h1 ? parseFloat(cs(h1).fontSize) : null };
};

// ---------------------------------------------------------------------------
// Printing
// ---------------------------------------------------------------------------

const table = (headers, rows) => {
  const all = [headers, ...rows].map((r) => r.map((c) => String(c ?? "")));
  const w = headers.map((_, i) => Math.max(...all.map((r) => (r[i] || "").length)));
  const left = w.map((n, i) => i === 0 || n > 24);
  const line = (r) => ("  " + r.map((c, i) => (left[i] ? c.padEnd(w[i]) : c.padStart(w[i]))).join("  ")).replace(/\s+$/, "");
  const out = [line(all[0]), "  " + w.map((n) => "-".repeat(n)).join("  ")];
  for (const r of all.slice(1)) out.push(line(r));
  return out.join("\n");
};

const title = (s) => `\n${s}\n${"=".repeat(s.length)}`;

// ---------------------------------------------------------------------------
// Run
// ---------------------------------------------------------------------------

const usage = `Usage:
  node tools/check-set.mjs                  every design folder under templates/
  node tools/check-set.mjs <folder> ...     only these folders
  node tools/check-set.mjs --json           the same run as JSON
  node tools/check-set.mjs --library <dir>  also measure an extra designs folder

Warnings only. Exit code is always 0.
`;

const defaultFolders = (libraryDir) => {
  const out = [];
  const templates = path.join(ROOT, "templates");
  if (fs.existsSync(templates)) {
    for (const e of fs.readdirSync(templates, { withFileTypes: true })) {
      if (!e.isDirectory()) continue;
      const p = path.join(templates, e.name);
      if (fs.existsSync(path.join(p, "index.html"))) out.push(p);
    }
  }
  if (libraryDir && fs.existsSync(libraryDir)) {
    for (const e of fs.readdirSync(libraryDir, { withFileTypes: true })) {
      if (!e.isDirectory()) continue;
      const p = path.join(libraryDir, e.name);
      if (fs.existsSync(path.join(p, "index.html"))) out.push(p);
    }
  }
  return out;
};

export const run = async (argv) => {
  const args = argv.slice(2);
  if (args.includes("--help") || args.includes("-h")) {
    console.log(usage);
    return 0;
  }
  const json = args.includes("--json");
  const li = args.indexOf("--library");
  if (li !== -1 && (args[li + 1] == null || args[li + 1].startsWith("-"))) {
    console.log(usage);
    return 1;
  }
  const libraryDir = li === -1 ? null : path.resolve(args[li + 1]);
  const given = args.filter((a, i) => !a.startsWith("-") && !(li !== -1 && i === li + 1));
  const folders = (given.length ? given.map((f) => path.resolve(f)) : defaultFolders(libraryDir)).filter((f) => {
    if (fs.existsSync(path.join(f, "index.html"))) return true;
    console.log(`  skipped ${f}: no index.html`);
    return false;
  });

  if (folders.length < 2) {
    console.log(`\nA set needs at least two designs to measure. Found ${folders.length}.\n\nSET DISTINCT`);
    return 0;
  }

  const { loadPlaywright, launch } = await import("./check-browser.mjs");
  let browser;
  try {
    const pw = await loadPlaywright();
    browser = await launch(pw.chromium);
  } catch (e) {
    const msg = `The set checks need a browser: ${e.message}`;
    if (json) console.log(JSON.stringify({ ran: false, reason: msg, warnings: [] }, null, 2));
    else console.log(`\n${msg}\n\nSET DISTINCT`);
    return 0;
  }

  const settle = async (page) => {
    await page.evaluate(() => document.fonts.ready.then(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))))).catch(() => {});
  };

  const designs = [];
  for (const folder of folders) {
    const name = path.basename(folder);
    const url = pathToFileURL(path.join(folder, "index.html")).href;
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(url, { waitUntil: "load" });
    await settle(page);
    const probe = await page.evaluate(PROBE, declaredProps(folder));
    await page.setViewportSize({ width: 390, height: 844 });
    await settle(page);
    const phone = await page.evaluate(SMALL_PROBE);
    await page.close();
    const rel = path.relative(path.resolve(ROOT, ".."), folder).split(path.sep).join("/");
    designs.push({ name, folder: rel.startsWith("..") ? folder.split(path.sep).join("/") : rel, ...probe, phone });
  }
  await browser.close();

  // Document frequency across the set: how many designs use each word.
  const df = new Map();
  for (const d of designs) {
    for (const w of new Set(words(d.corpus))) df.set(w, (df.get(w) || 0) + 1);
  }

  const warnings = [];
  const warn = (measure, text) => warnings.push({ measure, text });
  const out = [];
  const say = (s) => out.push(s);

  say(`\nThe set, ${designs.length} designs, measured against each other`);
  say(designs.map((d) => `  ${d.name.padEnd(12)} ${d.folder}`).join("\n"));

  // -- 1. Palette ----------------------------------------------------------
  const colourOf = (d) => {
    const g = d.ground?.rgb ? { rgb: parseRgb(d.ground.rgb), from: d.ground.token } : { rgb: parseRgb(d.bgFallback), from: "body background" };
    const i = d.ink?.rgb ? { rgb: parseRgb(d.ink.rgb), from: d.ink.token } : { rgb: parseRgb(d.inkFallback), from: "body colour" };
    const a = d.accent?.rgb ? { rgb: parseRgb(d.accent.rgb), from: d.accent.token } : { rgb: parseRgb(d.accentFallback || ""), from: "buttons and links" };
    return { ground: g, ink: i, accent: a };
  };
  for (const d of designs) d.colour = colourOf(d);

  say(title("1. Palette"));
  say(
    table(
      ["design", "ground", "L*", "from", "ink", "accent", "L*", "C*", "h", "from"],
      designs.map((d) => {
        const c = d.colour;
        const gl = c.ground.rgb ? lch(c.ground.rgb) : null;
        const al = c.accent.rgb ? lch(c.accent.rgb) : null;
        return [
          d.name,
          hex(c.ground.rgb),
          gl ? gl.L.toFixed(1) : "-",
          c.ground.from,
          hex(c.ink.rgb),
          hex(c.accent.rgb) || "-",
          al ? al.L.toFixed(1) : "-",
          al ? al.C.toFixed(1) : "-",
          al ? Math.round(al.h) : "-",
          c.accent.from,
        ];
      }),
    ),
  );

  const pairs = [];
  for (let i = 0; i < designs.length; i++) for (let j = i + 1; j < designs.length; j++) pairs.push([designs[i], designs[j]]);

  const groundPairs = [];
  const accentPairs = [];
  for (const [a, b] of pairs) {
    if (a.colour.ground.rgb && b.colour.ground.rgb) {
      const de = deltaE2000(lab(a.colour.ground.rgb), lab(b.colour.ground.rgb));
      groundPairs.push({ a: a.name, b: b.name, de });
      if (de < GROUND_DE) warn("palette", `${a.name} and ${b.name} are the same paper: grounds ${hex(a.colour.ground.rgb)} and ${hex(b.colour.ground.rgb)} are ${de.toFixed(1)} ΔE2000 apart, and ${GROUND_DE} is the floor`);
    }
    if (a.colour.accent.rgb && b.colour.accent.rgb) {
      const la = lch(a.colour.accent.rgb);
      const lb = lch(b.colour.accent.rgb);
      const de = deltaE2000(lab(a.colour.accent.rgb), lab(b.colour.accent.rgb));
      const dh = hueGap(la.h, lb.h);
      const dl = Math.abs(la.L - lb.L);
      accentPairs.push({ a: a.name, b: b.name, de, dh, dl });
      if (de < ACCENT_DE) warn("palette", `${a.name} and ${b.name} hold the same accent: ${hex(a.colour.accent.rgb)} and ${hex(b.colour.accent.rgb)} are ${de.toFixed(1)} ΔE2000 apart, and ${ACCENT_DE} is the floor`);
      else if (dh <= ACCENT_HUE && dl <= ACCENT_DL) warn("palette", `${a.name} and ${b.name} hold the same hue: accents at ${Math.round(la.h)}° and ${Math.round(lb.h)}°, ${dh.toFixed(1)}° apart at ${dl.toFixed(1)} ΔL*, which reads as one colour family even at ${de.toFixed(1)} ΔE`);
    }
  }
  const near = (list, key, bar) => list.filter((p) => p[key] < bar).sort((x, y) => x[key] - y[key]);
  const closeGrounds = near(groundPairs, "de", GROUND_DE);
  say(`\n  Grounds: ${groundPairs.length} pairs, ${closeGrounds.length} under ${GROUND_DE} ΔE2000${closeGrounds.length ? `. Closest: ${closeGrounds.slice(0, 5).map((p) => `${p.a}/${p.b} ${p.de.toFixed(1)}`).join(", ")}` : ""}`);
  const closeAccents = accentPairs.filter((p) => p.de < ACCENT_DE || (p.dh <= ACCENT_HUE && p.dl <= ACCENT_DL)).sort((x, y) => x.de - y.de);
  say(`  Accents: ${accentPairs.length} pairs, ${closeAccents.length} inside the bar${closeAccents.length ? `. ${closeAccents.map((p) => `${p.a}/${p.b} ΔE ${p.de.toFixed(1)} Δh ${p.dh.toFixed(1)}°`).join(", ")}` : ""}`);

  // -- 2. Faces ------------------------------------------------------------
  say(title("2. Faces"));
  say(
    table(
      ["design", "display face", "body face", "body stack head"],
      designs.map((d) => [d.name, d.displayFace?.face || "-", d.bodyFace?.face || "-", (d.bodyFace?.stack || []).slice(0, 2).join(", ")]),
    ),
  );
  const faceGroups = (key) => {
    const g = new Map();
    for (const d of designs) {
      const f = (d[key]?.face || "").toLowerCase();
      if (!f) continue;
      (g.get(f) || g.set(f, []).get(f)).push(d.name);
    }
    return g;
  };
  for (const [key, label] of [["bodyFace", "body"], ["displayFace", "display"]]) {
    for (const [face, names] of faceGroups(key)) {
      if (names.length < 2) continue;
      warn("faces", `${names.join(" and ")} render the same ${label} face, ${face}${names.length > 2 ? ` (${names.length} designs)` : ""}`);
    }
  }
  say(`\n  Probed by canvas width on this machine (${process.platform}), not read off the stylesheet. A face absent here falls through the stack the same way it will on a customer's machine.`);

  // -- 3. Type scale -------------------------------------------------------
  say(title("3. Type scale"));
  for (const d of designs) {
    d.ratio = d.h1Size && d.bodySize ? d.h1Size / d.bodySize : null;
    d.phoneRatio = d.phone?.h1Size && d.phone?.bodySize ? d.phone.h1Size / d.phone.bodySize : null;
  }
  say(
    table(
      ["design", "h1 @1440", "body", "ratio", "h1 @390", "body", "ratio", "drawn h1"],
      designs.map((d) => [
        d.name,
        d.h1Size ? `${Math.round(d.h1Size)}px` : "-",
        d.bodySize ? `${d.bodySize}px` : "-",
        d.ratio ? d.ratio.toFixed(2) : "-",
        d.phone?.h1Size ? `${Math.round(d.phone.h1Size)}px` : "-",
        d.phone?.bodySize ? `${d.phone.bodySize}px` : "-",
        d.phoneRatio ? d.phoneRatio.toFixed(2) : "-",
        d.drawn ? "yes" : "",
      ]),
    ),
  );
  for (const [a, b] of pairs) {
    if (!a.ratio || !b.ratio) continue;
    if (a.drawn || b.drawn) continue; // a drawn headline has no computed size worth comparing
    const gap = Math.abs(a.ratio - b.ratio) / Math.max(a.ratio, b.ratio);
    if (gap < SCALE_NEAR) warn("scale", `${a.name} and ${b.name} have the same type scale at 1440: h1 to body ${a.ratio.toFixed(2)} against ${b.ratio.toFixed(2)}, ${(gap * 100).toFixed(1)} per cent apart, and the bar is ${SCALE_NEAR * 100}`);
  }
  if (designs.some((d) => d.drawn)) say(`\n  A drawn h1 (${designs.filter((d) => d.drawn).map((d) => d.name).join(", ")}) is left out of the comparison: its computed font-size is not the size anybody sees.`);

  // -- 4. Headings ---------------------------------------------------------
  say(title("4. Headings"));
  const allHeadings = [];
  for (const d of designs) for (const h of d.headings) allHeadings.push({ design: d.name, ...h, words: words(h.text), skel: skeleton(h.text, df) });
  say(
    table(
      ["design", "headings", "about", "process or close"],
      designs.map((d) => {
        const hs = d.headings;
        const about = hs.find((h) => h.section === "about");
        const how = hs.find((h) => h.section === "how" || h.section === "cta");
        return [d.name, hs.length, about ? `"${about.text.slice(0, 42)}"` : "-", how ? `"${how.text.slice(0, 42)}"` : "-"];
      }),
    ),
  );
  const seenPair = new Set();
  for (let i = 0; i < allHeadings.length; i++) {
    for (let j = i + 1; j < allHeadings.length; j++) {
      const x = allHeadings[i];
      const y = allHeadings[j];
      if (x.design === y.design) continue;
      if (x.words.length < 3 || y.words.length < 3) continue;
      const key = `${[x.design, y.design].sort().join("|")}|${x.text.toLowerCase()}|${y.text.toLowerCase()}`;
      if (seenPair.has(key)) continue;
      seenPair.add(key);
      if (x.text.toLowerCase() === y.text.toLowerCase()) {
        warn("headings", `${x.design} and ${y.design} ship the same heading, "${x.text}"`);
        continue;
      }
      // Two words apart only counts when two words is most of the heading:
      // "Wash and tidy" against "Planting and lawn" is two edits and nothing
      // in common but the "and", and three of those in a set of nine service
      // lists is a coincidence, not a formula.
      const d2 = wordDistance(x.words, y.words);
      const longest = Math.max(x.words.length, y.words.length);
      if (d2 <= Math.min(HEADING_EDIT_MAX, Math.floor(longest / 2))) {
        warn("headings", `${x.design} "${x.text}" is ${d2} word${d2 === 1 ? "" : "s"} from ${y.design} "${y.text}"`);
        continue;
      }
      // A shared opening only counts when both headings are long enough for
      // the opening to be a decision: three tokens of a four-token heading is
      // the language, not the writer.
      const p = sharedPrefix(x.skel, y.skel);
      const shortest = Math.min(bare(x.skel).length, bare(y.skel).length);
      if (p >= HEADING_PREFIX_MIN && (p >= 4 || shortest >= 5)) warn("headings", `${x.design} "${x.text}" and ${y.design} "${y.text}" open on the same formula, ${bare(x.skel).slice(0, p).join(" ")}`);
    }
  }

  // -- 5. Copy formulas ----------------------------------------------------
  say(title("5. Copy formulas"));
  const sentences = [];
  for (const d of designs) {
    if (d.heroLead) sentences.push({ design: d.name, kind: "hero lead", text: firstSentence(d.heroLead) });
    if (d.aboutLead) sentences.push({ design: d.name, kind: "about lead", text: firstSentence(d.aboutLead) });
    for (const a of d.attributions) sentences.push({ design: d.name, kind: "attribution", text: a });
  }
  for (const s of sentences) {
    s.skel = skeleton(s.text, df);
    s.n = bare(s.skel).length;
  }
  say(
    table(
      ["design", "hero lead, first sentence", "masked skeleton"],
      designs.map((d) => {
        const s = sentences.find((x) => x.design === d.name && x.kind === "hero lead");
        return [d.name, s ? `"${s.text.slice(0, 58)}"` : "-", s ? s.skel.join(" ").slice(0, 52) : "-"];
      }),
    ),
  );
  const minFor = (kind) => (kind === "attribution" ? ATTRIB_MIN_TOKENS : LEAD_MIN_TOKENS);
  const byKind = new Map();
  for (const s of sentences) (byKind.get(s.kind) || byKind.set(s.kind, []).get(s.kind)).push(s);
  for (const [kind, list] of byKind) {
    const groups = new Map();
    for (const s of list) {
      if (s.n < minFor(kind)) continue;
      const k = s.skel.join(" ");
      (groups.get(k) || groups.set(k, []).get(k)).push(s);
    }
    for (const [skel, hits] of groups) {
      const names = [...new Set(hits.map((h) => h.design))];
      if (names.length < 2) continue;
      warn("copy", `${names.join(" and ")} write the same ${kind}: ${skel} — ${hits.map((h) => `${h.design} "${h.text.slice(0, 46)}"`).join("; ")}`);
    }
  }
  const attribSkels = sentences.filter((s) => s.kind === "attribution");
  say(`\n  ${sentences.filter((s) => s.kind === "hero lead").length} hero leads, ${sentences.filter((s) => s.kind === "about lead").length} about leads, ${attribSkels.length} testimonial attributions. A word only one design in the set uses is masked as <w>; a word two or more share is kept, so the skeleton is what the set has in common.`);

  // -- 6. Section order ----------------------------------------------------
  say(title("6. Section order"));
  say(table(["design", "order", "count"], designs.map((d) => [d.name, d.sections.join(", "), d.sections.length])));
  const orders = new Map();
  for (const d of designs) {
    const k = d.sections.join(">");
    (orders.get(k) || orders.set(k, []).get(k)).push(d.name);
  }
  for (const [order, names] of orders) {
    if (names.length < 2) continue;
    warn("order", `${names.join(" and ")} ship the same section order, ${order.split(">").join(", ")}${names.length > 2 ? ` (${names.length} designs)` : ""}`);
  }
  say(`\n  ${orders.size} distinct order${orders.size === 1 ? "" : "s"} across ${designs.length} designs`);

  // -- 7. Empty photo slots ------------------------------------------------
  say(title("7. Empty photo slots"));
  const slots = [];
  for (const d of designs) for (const s of d.slots) slots.push({ design: d.name, ...s });
  say(table(["design", "slot", "empty", "shape, tags only"], slots.map((s) => [s.design, s.name, s.empty ? "yes" : "no", s.tags])));
  const shapes = new Map();
  for (const s of slots) (shapes.get(s.tags) || shapes.set(s.tags, []).get(s.tags)).push(s);
  say("");
  say(table(["shape", "slots"], [...shapes.entries()].map(([shape, hits]) => [shape, hits.map((h) => `${h.design}/${h.name}`).join(" ")])));
  for (const [shape, hits] of shapes) {
    const names = [...new Set(hits.map((h) => h.design))];
    if (names.length < 2) continue;
    if (/^figure$/.test(shape)) continue; // an empty figure is nothing in common
    warn("slots", `${names.join(", ")} draw their empty slot with the same component, ${shape} — ${hits.length} slots: ${hits.map((h) => `${h.design}/${h.name}`).join(", ")}`);
  }
  say(`\n  ${slots.length} slots, ${shapes.size} distinct shapes. Class names are folded to their BEM shape only, because two designs with different vocabularies ship the same component.`);

  // -- The verdict ---------------------------------------------------------
  if (json) {
    console.log(
      JSON.stringify(
        {
          ran: true,
          designs: designs.map((d) => ({
            name: d.name,
            folder: d.folder,
            tokens: { ground: d.ground, ink: d.ink, accent: d.accent },
            ground: { hex: hex(d.colour.ground.rgb), from: d.colour.ground.from, lch: d.colour.ground.rgb ? lch(d.colour.ground.rgb) : null },
            ink: { hex: hex(d.colour.ink.rgb), from: d.colour.ink.from },
            accent: { hex: hex(d.colour.accent.rgb), from: d.colour.accent.from, lch: d.colour.accent.rgb ? lch(d.colour.accent.rgb) : null },
            displayFace: d.displayFace,
            bodyFace: d.bodyFace,
            h1Size: d.h1Size,
            bodySize: d.bodySize,
            ratio: d.ratio,
            phone: { h1Size: d.phone?.h1Size ?? null, bodySize: d.phone?.bodySize ?? null, ratio: d.phoneRatio },
            drawn: d.drawn,
            sections: d.sections,
            headings: d.headings,
            heroLead: d.heroLead,
            aboutLead: d.aboutLead,
            attributions: d.attributions,
            slots: d.slots,
          })),
          groundPairs,
          accentPairs,
          sentences: sentences.map((s) => ({ design: s.design, kind: s.kind, text: s.text, skeleton: s.skel.join(" ") })),
          orders: [...orders.entries()].map(([order, names]) => ({ order: order.split(">"), designs: names })),
          slotShapes: [...shapes.entries()].map(([shape, hits]) => ({ shape, slots: hits.map((h) => `${h.design}/${h.name}`) })),
          warnings,
          distinct: warnings.length === 0,
        },
        null,
        2,
      ),
    );
    return 0;
  }

  console.log(out.join("\n"));
  if (warnings.length) {
    console.log(title("Warnings"));
    const groups = new Map();
    for (const w of warnings) (groups.get(w.measure) || groups.set(w.measure, []).get(w.measure)).push(w.text);
    for (const [measure, list] of groups) {
      console.log(`\n  ${measure}`);
      for (const t of list) console.log(`  - ${t}`);
    }
  }
  console.log(warnings.length === 0 ? `\nSET DISTINCT` : `\n${warnings.length} SET WARNING${warnings.length === 1 ? "" : "S"}`);
  return 0;
};

if (process.argv[1]?.endsWith("check-set.mjs")) {
  run(process.argv)
    .then((code) => process.exit(code))
    .catch((e) => {
      console.error(`\nThe set checker itself fell over: ${e?.stack || e}`);
      process.exit(0);
    });
}
