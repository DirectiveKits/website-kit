// The half of the checker that needs a real browser, because a page is only
// broken in a browser. Loaded by tools/check.mjs; never imported otherwise, so
// the file checks still run on a machine with nothing installed.
//
// The contrast check is the reason this file exists. It does not read hex
// values out of the CSS and hope. It paints the page, hides every glyph, takes
// a picture of what is left, and reads the actual pixels behind every line of
// type. A headline that falls off the bottom of its colour block, or sits on a
// photograph with no scrim, fails here and cannot fail anywhere else.

import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";
import { pathToFileURL } from "node:url";

const BLOCK = "block";
const WARN = "warn";
const PASS = "pass";
const SKIP = "skip";

const WIDTHS = [1440, 390, 320];

// The folder is served to the browser at this made-up origin, through a
// Playwright route that answers every request from the files on disk. No
// server process, and both link forms work: a relative ../styles.css and a
// root-relative /styles.css land on the same file, which is what a host does
// and what a file:// render cannot do.
export const ORIGIN = "http://kit.local";
const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".avif": "image/avif",
  ".gif": "image/gif",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
  ".woff": "font/woff",
  ".ttf": "font/ttf",
  ".otf": "font/otf",
  ".json": "application/json",
  ".webmanifest": "application/manifest+json",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml",
  ".pdf": "application/pdf",
  ".mp4": "video/mp4",
  ".webm": "video/webm",
  ".mp3": "audio/mpeg",
};

// A host serves from Linux, where Styles.CSS and styles.css are two different
// files. Windows and macOS hand back the file whatever its capital letters, so
// the served folder has to be stricter than the disk it reads: every segment
// is compared against the real directory listing, letter for letter, the way
// Cloudflare Pages and Netlify would. Same rule as onDiskPath in check.mjs,
// written again here because this half loads on its own.
const casedRight = (folder, abs) => {
  const rel = path.relative(folder, abs);
  if (!rel || rel.startsWith("..") || path.isAbsolute(rel)) return true;
  let dir = path.resolve(folder);
  for (const seg of rel.split(path.sep)) {
    let list;
    try {
      list = fs.readdirSync(dir);
    } catch {
      return false;
    }
    if (!list.includes(seg)) return false;
    dir = path.join(dir, seg);
  }
  return true;
};

/** Answer a request for the served folder from disk, the way a static host would. */
export const serveFolder = (folder) => async (route) => {
  const u = new URL(route.request().url());
  let rel = decodeURIComponent(u.pathname);
  let abs = path.join(folder, rel);
  if (!path.resolve(abs).startsWith(path.resolve(folder))) return route.fulfill({ status: 403, body: "" });
  if (fs.existsSync(abs) && fs.statSync(abs).isDirectory()) abs = path.join(abs, "index.html");
  if (!fs.existsSync(abs) || !fs.statSync(abs).isFile() || !casedRight(folder, abs)) return route.fulfill({ status: 404, contentType: "text/plain", body: "not found" });
  const ext = path.extname(abs).toLowerCase();
  return route.fulfill({ status: 200, contentType: MIME[ext] || "application/octet-stream", body: fs.readFileSync(abs) });
};

// Use the same boundary for every pass, including clicks, popup windows and
// screenshots. Observing a request after it leaves is too late. Only report
// the destination origin, as a query string could contain private values.
const localPage = async (browser, folder, opts, external = []) => {
  const p = await browser.newPage({ ...opts, serviceWorkers: "block" });
  const context = p.context();
  const serve = serveFolder(folder);
  const record = (url) => external.push(`${opts.viewport?.width ?? DESK}px: blocked a request to ${new URL(url).origin} outside the site`);
  await context.route(/^https?:/i, (route) => {
    const url = route.request().url();
    if (url.startsWith(`${ORIGIN}/`)) return serve(route);
    record(url);
    return route.abort("blockedbyclient");
  });
  await context.routeWebSocket(/.*/, (socket) => {
    record(socket.url());
    return socket.close();
  });
  context.on("response", (r) => {
    const u = r.url();
    if (u.startsWith(`${ORIGIN}/`) && r.status() === 404) external.push(`${opts.viewport?.width ?? DESK}px: the page asked for ${new URL(u).pathname}, which is not in the folder`);
  });
  return p;
};

const PHONE = 390;
const DESK = 1440;
const MAX_PHONE_HEIGHT = 4500;
const MEASURE_MIN = 45;
const MEASURE_HARD_MIN = 22;
const MEASURE_MAX = 75;
const FIRST_SCREEN = 640;

// A stand-in photograph: light, mid and dark in one frame, so any type laid
// over it without a scrim fails, exactly as a real photograph would.
const PHOTO_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 80" preserveAspectRatio="none"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="0.5" stop-color="#8a8f7a"/><stop offset="1" stop-color="#141008"/></linearGradient></defs><rect width="120" height="80" fill="url(#g)"/><circle cx="28" cy="58" r="20" fill="#ffffff"/><circle cx="96" cy="22" r="16" fill="#0a0a0a"/><rect x="52" y="8" width="18" height="64" fill="#f2efe6"/></svg>`;
const PHOTO_URI = `data:image/svg+xml;base64,${Buffer.from(PHOTO_SVG).toString("base64")}`;

/**
 * Wait until the page has stopped moving. Every measurement and every
 * photograph goes through here.
 *
 * `document.fonts.ready` resolves when the faces have loaded, not when the
 * text has been laid out again in them, and a screenshot taken in that gap is
 * a picture of a layout the probe never saw: on one design the hero button
 * moved further than the ring the button test samples, and the first run of a
 * cold batch failed where the next fifteen passed. Two animation frames after
 * fonts.ready is the point where the swap has been painted.
 */
const settle = async (page) => {
  await page
    .evaluate(async () => {
      await document.fonts.ready;
      // An optional face can be loaded and still unpainted: the first real
      // paint is what decides to use it, and a full-page screenshot is that
      // paint. Measuring before the shot and reading pixels after it compares
      // two layouts. Apply the loaded file first, once, so the numbers and
      // the picture are the same page. Faces that are not optional are left
      // alone; swap and block already settle through fonts.ready.
      if (!window.__dkFonts) {
        const jobs = [];
        for (const sheet of document.styleSheets) {
          let rules;
          try { rules = sheet.cssRules; } catch { continue; }
          if (!sheet.href) continue;
          for (const rule of rules) {
            if (rule.type !== CSSRule.FONT_FACE_RULE) continue;
            if (rule.style.getPropertyValue("font-display").trim() !== "optional") continue;
            const src = rule.style.getPropertyValue("src");
            const m = /url\(\s*["']?([^"')]+)/.exec(src);
            if (!m) continue;
            jobs.push({
              family: rule.style.getPropertyValue("font-family").replace(/["']/g, "").trim(),
              url: new URL(m[1], sheet.href).href,
              weight: rule.style.getPropertyValue("font-weight").trim() || "normal",
              style: rule.style.getPropertyValue("font-style").trim() || "normal",
            });
          }
        }
        await Promise.all(jobs.map(async (job) => {
          const face = new FontFace(job.family, `url("${job.url}")`, { weight: job.weight, style: job.style, display: "block" });
          await face.load();
          document.fonts.add(face);
        }));
        await document.fonts.ready;
        window.__dkFonts = true;
      }
      await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
    })
    .catch(() => {});
};

// ---------------------------------------------------------------------------
// Getting a browser. Playwright from this folder, from a sibling kit, or the
// Chrome or Edge already on the machine.
// ---------------------------------------------------------------------------

export const loadPlaywright = async () => {
  const tries = [];
  const fromEnv = process.env.WEBSITE_KIT_PLAYWRIGHT;
  if (fromEnv) tries.push(pathToFileURL(path.resolve(fromEnv)).href);
  tries.push("playwright", "playwright-core");
  let last;
  for (const spec of tries) {
    try {
      const mod = await import(spec);
      if (mod?.chromium) return mod;
    } catch (e) {
      last = e;
    }
  }
  throw new Error(`Playwright is not installed here. Run "npm install" in the kit folder once, and the browser checks run every time after. (${last?.message?.split("\n")[0] ?? "not found"})`);
};

export const launch = async (chromium) => {
  const tries = [{}, { channel: "chrome" }, { channel: "msedge" }];
  let last;
  for (const opts of tries) {
    try {
      return await chromium.launch({ headless: true, ...opts });
    } catch (e) {
      last = e;
    }
  }
  throw new Error(`no browser to render with: ${last?.message?.split("\n")[0]}. Install Chrome, or run: npx playwright install chromium`);
};

// ---------------------------------------------------------------------------
// PNG in, pixels out. No dependency: Node already has zlib.
// ---------------------------------------------------------------------------

export const decodePng = (buf) => {
  let pos = 8;
  let width = 0;
  let height = 0;
  let bitDepth = 0;
  let colorType = 0;
  const idat = [];
  while (pos + 8 <= buf.length) {
    const len = buf.readUInt32BE(pos);
    const type = buf.toString("ascii", pos + 4, pos + 8);
    const data = buf.subarray(pos + 8, pos + 8 + len);
    if (type === "IHDR") {
      width = data.readUInt32BE(0);
      height = data.readUInt32BE(4);
      bitDepth = data[8];
      colorType = data[9];
      if (data[12] !== 0) throw new Error("interlaced PNG");
    } else if (type === "IDAT") idat.push(Buffer.from(data));
    else if (type === "IEND") break;
    pos += 12 + len;
  }
  if (bitDepth !== 8) throw new Error(`unexpected PNG bit depth ${bitDepth}`);
  const channels = { 0: 1, 2: 3, 4: 2, 6: 4 }[colorType];
  if (!channels) throw new Error(`unexpected PNG colour type ${colorType}`);
  const raw = zlib.inflateSync(Buffer.concat(idat));
  const stride = width * channels;
  const out = Buffer.alloc(height * stride);
  let p = 0;
  for (let y = 0; y < height; y++) {
    const filter = raw[p++];
    const row = raw.subarray(p, p + stride);
    p += stride;
    const cur = out.subarray(y * stride, (y + 1) * stride);
    const prev = y > 0 ? out.subarray((y - 1) * stride, y * stride) : null;
    for (let x = 0; x < stride; x++) {
      const a = x >= channels ? cur[x - channels] : 0;
      const b = prev ? prev[x] : 0;
      const c = x >= channels && prev ? prev[x - channels] : 0;
      let v = row[x];
      if (filter === 1) v += a;
      else if (filter === 2) v += b;
      else if (filter === 3) v += (a + b) >> 1;
      else if (filter === 4) {
        const pa = Math.abs(b - c);
        const pb = Math.abs(a - c);
        const pc = Math.abs(a + b - 2 * c);
        v += pa <= pb && pa <= pc ? a : pb <= pc ? b : c;
      }
      cur[x] = v & 255;
    }
  }
  return { width, height, channels, data: out };
};

const pixelAt = (img, x, y) => {
  if (x < 0 || y < 0 || x >= img.width || y >= img.height) return null;
  const i = (y * img.width + x) * img.channels;
  const d = img.data;
  if (img.channels >= 3) return [d[i], d[i + 1], d[i + 2]];
  return [d[i], d[i], d[i]];
};

const lum = ([r, g, b]) => {
  const f = (v) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
};
export const contrast = (a, b) => {
  const [l1, l2] = [lum(a), lum(b)].sort((x, y) => y - x);
  return (l1 + 0.05) / (l2 + 0.05);
};
const hex = ([r, g, b]) => `#${[r, g, b].map((v) => v.toString(16).padStart(2, "0")).join("")}`;

/** The colours actually painted inside a rectangle, biggest share first. */
const sampleRect = (img, rect, scale = 1, maxSamples = 160) => {
  const x0 = Math.max(0, Math.round(rect.x * scale));
  const y0 = Math.max(0, Math.round(rect.y * scale));
  const x1 = Math.min(img.width - 1, Math.round((rect.x + rect.width) * scale));
  const y1 = Math.min(img.height - 1, Math.round((rect.y + rect.height) * scale));
  const w = x1 - x0;
  const h = y1 - y0;
  if (w <= 0 || h <= 0) return [];
  const cols = Math.max(2, Math.min(20, w));
  const rows = Math.max(2, Math.min(Math.ceil(maxSamples / cols), h));
  const buckets = new Map();
  let n = 0;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const x = x0 + Math.round(((c + 0.5) / cols) * w);
      const y = y0 + Math.round(((r + 0.5) / rows) * h);
      const px = pixelAt(img, x, y);
      if (!px) continue;
      const key = (px[0] >> 4) * 4096 + (px[1] >> 4) * 256 + (px[2] >> 4);
      const b = buckets.get(key);
      if (b) {
        b.n++;
        b.sum[0] += px[0];
        b.sum[1] += px[1];
        b.sum[2] += px[2];
      } else buckets.set(key, { n: 1, sum: [...px] });
      n++;
    }
  }
  return [...buckets.values()]
    .map((b) => ({ share: b.n / n, colour: b.sum.map((s) => Math.round(s / b.n)) }))
    .sort((a, b) => b.share - a.share);
};

/**
 * One tall picture out of screen-sized ones. Each tile is a plain screenshot of
 * the window with the page scrolled to `y`; a later tile paints over the
 * overlap an earlier one left, which is the same pixels anyway.
 *
 * This replaces a full-page screenshot. That one asks Chrome to paint beyond
 * the window, and under load Chrome sometimes lays the page out shorter for the
 * length of that capture, so a button is photographed 30 or 40 pixels above
 * where the page measured it and the checker reports a contrast failure the
 * design does not have. A window-sized shot never asks for that, and nothing
 * about the layout changes, so `vh` heights and fixed furniture stay as the
 * owner's visitor sees them.
 */
export const stitchTiles = (tiles, width, height) => {
  const channels = tiles[0].img.channels;
  const out = Buffer.alloc(width * height * channels);
  for (const { img, y } of tiles) {
    const rows = Math.min(img.height, height - y);
    const cols = Math.min(img.width, width) * channels;
    for (let row = 0; row < rows; row++) img.data.copy(out, ((y + row) * width) * channels, row * img.width * channels, row * img.width * channels + cols);
  }
  return { width, height, channels, data: out };
};

/**
 * Does the photograph show the page that was measured? The probe lists plain
 * boxes in one opaque colour and, `landmarks`, points just inside their top
 * and bottom edges where nothing else is painted over them. The picture has to
 * be that box's colour at every one of them. A picture painted from a different
 * layout, even one only 30 pixels out, fails the points on the moved boxes,
 * because an edge is exactly where a colour changes. A couple of misses are
 * allowed, for a design that stripes or shadows the edge of a box with a
 * pseudo-element the browser does not report as a separate thing.
 */
export const ALIGNED_AT_LEAST = 0.95;
export const MISSES_ALLOWED = 2;
export const alignmentOf = (plate, probe, scale = 1) => {
  if (Math.abs(plate.height - probe.pageHeight * scale) > 2) return { aligned: false, why: `the picture is ${plate.height}px tall and the page measured ${probe.pageHeight * scale}px`, tested: 0, matched: 0 };
  let tested = 0;
  let matched = 0;
  const misses = [];
  for (const l of probe.landmarks || []) {
    const px = pixelAt(plate, Math.round(l.x * scale), Math.round(l.y * scale));
    if (!px) continue;
    tested++;
    if (px.every((v, i) => Math.abs(v - l.colour[i]) <= 8)) matched++;
    else if (misses.length < 3) misses.push(`${Math.round(l.x)},${Math.round(l.y)} should be ${hex(l.colour)} and is ${hex(px)}`);
  }
  // Too few boxes to say anything: the height is all there is to go on.
  if (tested < 6) return { aligned: true, tested, matched };
  return { aligned: tested - matched <= Math.max(MISSES_ALLOWED, tested * (1 - ALIGNED_AT_LEAST)), why: `${tested - matched} of ${tested} points just inside a box are not that box's colour (${misses.join("; ")})`, tested, matched };
};

// ---------------------------------------------------------------------------
// What the page says about itself
// ---------------------------------------------------------------------------

const PROBE = () => {
  const px = (v) => parseFloat(v) || 0;
  const parseColour = (s) => {
    const m = /rgba?\(([^)]+)\)/.exec(s || "");
    if (!m) return null;
    const parts = m[1].split(/[\s,/]+/).filter(Boolean).map(Number);
    return { rgb: [parts[0], parts[1], parts[2]], a: parts.length > 3 ? parts[3] : 1 };
  };
  const label = (el) => {
    const bits = [];
    let n = el;
    for (let i = 0; i < 3 && n && n.nodeType === 1; i++, n = n.parentElement) {
      let s = n.tagName.toLowerCase();
      if (n.id) s += `#${n.id}`;
      else if (n.className && typeof n.className === "string") s += `.${n.className.trim().split(/\s+/)[0]}`;
      bits.unshift(s);
      if (n.id) break;
    }
    return bits.join(" ");
  };
  const visible = (el, cs, r) => {
    if (cs.display === "none" || cs.visibility === "hidden" || px(cs.opacity) < 0.05) return false;
    if (r.width < 1 || r.height < 1) return false;
    if (r.right + scrollX < -20 || r.bottom + scrollY < -20) return false;
    if (r.left + scrollX > document.documentElement.scrollWidth + 50) return false;
    return true;
  };
  const doc = (r) => ({ x: r.left + scrollX, y: r.top + scrollY, width: r.width, height: r.height });

  const texts = [];
  const buttons = [];
  const landmarkBoxes = [];
  const paragraphs = [];
  const clipped = [];
  const overflowing = [];
  const fixed = [];
  const actions = [];
  const all = [...document.querySelectorAll("body *")];
  const vw = window.innerWidth;

  for (const el of all) {
    const cs = getComputedStyle(el);
    const r = el.getBoundingClientRect();
    if (!visible(el, cs, r)) continue;
    const tag = el.tagName.toLowerCase();
    if (tag === "script" || tag === "style" || tag === "noscript") continue;

    if (cs.position === "fixed" || cs.position === "sticky") fixed.push({ sel: label(el), rect: doc(r), position: cs.position });
    if (r.right > vw + 1) overflowing.push({ sel: label(el), right: Math.round(r.right), width: Math.round(r.width) });

    // A landmark is a plain box painted in one opaque colour, which is what
    // the photograph has to show again at the same place: it is how the
    // checker knows the picture and the measurements are of the same page.
    // Anything that paints other than its own flat box is left out.
    {
      const lbg = parseColour(cs.backgroundColor);
      if (lbg && lbg.a === 1 && cs.backgroundImage === "none" && r.width >= 24 && r.height >= 16 && cs.clipPath === "none") {
        let plain = true;
        for (let n = el; n && n !== document.documentElement; n = n.parentElement) {
          const c = n === el ? cs : getComputedStyle(n);
          if (c.position === "fixed" || c.position === "sticky" || px(c.opacity) < 1 || c.transform !== "none" || c.filter !== "none" || c.mixBlendMode !== "normal" || c.backdropFilter !== "none" || c.clipPath !== "none") {
            plain = false;
            break;
          }
        }
        if (plain) landmarkBoxes.push({ el, rect: doc(r), colour: lbg.rgb, top: px(cs.borderTopWidth) + 3, bottom: px(cs.borderBottomWidth) + 4 });
      }
    }

    const own = [...el.childNodes].filter((n) => n.nodeType === 3 && n.textContent.trim().length);
    // Type drawn as SVG is type. It is painted with `fill` rather than
    // `color`, and it is usually inside an aria-hidden wrapper with the words
    // repeated in an aria-label, which took the biggest headline in the
    // library out of the contrast walk entirely. Presentational to a screen
    // reader is not invisible to an eye.
    const drawn = el.namespaceURI === "http://www.w3.org/2000/svg" && (tag === "text" || tag === "tspan" || tag === "textpath");
    if (own.length && (drawn || !el.closest('[aria-hidden="true"]'))) {
      const colour = parseColour(drawn ? cs.fill : cs.color);
      const rects = [];
      for (const node of own) {
        const range = document.createRange();
        range.selectNodeContents(node);
        for (const lr of range.getClientRects()) if (lr.width > 2 && lr.height > 2) rects.push(doc(lr));
      }
      if (rects.length && colour) {
        const text = el.textContent.trim().replace(/\s+/g, " ");
        // Inside a viewBox the computed font size is in user units and the
        // rect is in CSS pixels, so the drawn size is read off the paint.
        const size = drawn ? Math.max(px(cs.fontSize), Math.max(...rects.map((r) => r.height)) * 0.8) : px(cs.fontSize);
        let pinned = false;
        for (let n = el; n && n !== document.body; n = n.parentElement) {
          const p = getComputedStyle(n).position;
          if (p === "fixed" || p === "sticky") {
            pinned = true;
            break;
          }
        }
        texts.push({
          sel: label(el),
          text: text.slice(0, 60),
          pinned,
          drawn,
          colour: colour.rgb,
          alpha: colour.a,
          size,
          weight: Number(cs.fontWeight) || 400,
          rects: rects.slice(0, 40),
        });
      }
      const bg = parseColour(cs.backgroundColor);
      const isButton = tag === "button" || el.getAttribute("role") === "button" || (tag === "a" && bg && bg.a > 0.5 && px(cs.paddingLeft) >= 8 && px(cs.paddingTop) >= 4);
      if (isButton && bg && bg.a > 0.5) {
        const border = px(cs.borderTopWidth) > 0 || px(cs.borderBottomWidth) > 0;
        buttons.push({ sel: label(el), rect: doc(r), colour: bg.rgb, border, text: el.textContent.trim().slice(0, 40) });
      }
    }

    // Clipping, but only where it is the words being cut. A decorative shape
    // running past the edge of a section is the design, not a defect, so the
    // test is whether a line of type falls outside the box that hides it.
    if (/hidden|clip/.test(cs.overflow) && el.textContent.trim() && (el.scrollWidth > el.clientWidth + 2 || el.scrollHeight > el.clientHeight + 2)) {
      const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
      let worst = null;
      let n = 0;
      while (walker.nextNode() && n < 300) {
        const node = walker.currentNode;
        if (!node.textContent.trim()) continue;
        n++;
        const range = document.createRange();
        range.selectNodeContents(node);
        for (const lr of range.getClientRects()) {
          if (lr.width < 2 || lr.height < 2) continue;
          const over = Math.max(lr.right - r.right, lr.bottom - r.bottom, r.left - lr.left, r.top - lr.top);
          if (over > 2 && (!worst || over > worst.over)) worst = { over, text: node.textContent.trim().replace(/\s+/g, " ").slice(0, 50) };
        }
      }
      if (worst) clipped.push({ sel: label(el), by: Math.round(worst.over), text: worst.text });
    }
  }

  // Measure, the innermost block that holds the words, so <p><span> counts too.
  const BLOCKY = ["block", "list-item", "flow-root", "table-cell"];
  for (const el of all) {
    const cs = getComputedStyle(el);
    const r = el.getBoundingClientRect();
    if (!visible(el, cs, r)) continue;
    const tag = el.tagName.toLowerCase();
    if (/^h[1-6]$/.test(tag) || tag === "svg" || tag === "figure") continue;
    if (!BLOCKY.includes(cs.display) && !["p", "li", "blockquote", "figcaption", "dd", "td"].includes(tag)) continue;
    const chars = el.textContent.trim().replace(/\s+/g, " ").length;
    if (chars < 60) continue;
    // The innermost block that holds the words: every child of it is inline.
    if ([...el.children].some((c) => !getComputedStyle(c).display.startsWith("inline"))) continue;

    const range = document.createRange();
    range.selectNodeContents(el);
    const lines = [...range.getClientRects()].filter((x) => x.width > 4 && x.height > 4);
    if (!lines.length) continue;
    const width = Math.max(...lines.map((x) => x.width));
    const size = px(cs.fontSize);
    if (size < 8) continue;
    // Average glyph width of this element's own text in its own face, so a
    // narrow display face or a wide slab is measured as it renders, not as
    // a half-em guess.
    let avg = size * 0.5;
    try {
      const mctx = document.createElement("canvas").getContext("2d");
      mctx.font = `${cs.fontStyle} ${cs.fontWeight} ${size}px ${cs.fontFamily}`;
      const sample = el.textContent.trim().replace(/\s+/g, " ").slice(0, 240);
      const w = mctx.measureText(sample).width + (px(cs.letterSpacing) || 0) * sample.length;
      if (w > 0 && sample.length) avg = w / sample.length;
    } catch (e) {}
    paragraphs.push({ sel: label(el), chars, width: Math.round(width), size, perLine: Math.round(width / avg), text: el.textContent.trim().replace(/\s+/g, " ").slice(0, 50) });
  }

  for (const a of document.querySelectorAll("a[href], button")) {
    const href = a.getAttribute("href") || "";
    const cs = getComputedStyle(a);
    const r = a.getBoundingClientRect();
    if (!visible(a, cs, r)) continue;
    const cls = typeof a.className === "string" ? a.className : "";
    const looksLikeAButton = a.tagName === "BUTTON" || a.getAttribute("role") === "button" || /(btn|button|cta)/.test(cls) || (parseColour(cs.backgroundColor)?.a > 0.5 && px(cs.paddingLeft) >= 10 && px(cs.paddingTop) >= 6);
    const kind = href.startsWith("sms:")
      ? "sms"
      : href.startsWith("tel:")
      ? "phone"
      : href.startsWith("mailto:")
        ? "email"
        : /book|quote|enquir|contact|order|reserve|maps\.|\/maps|menu/i.test(href + " " + a.textContent)
          ? "action"
          : looksLikeAButton
            ? "action"
            : null;
    if (kind) {
      // An sms: link beside a tel: link for the same number is not a dead end: a
      // visitor on a laptop can ring the number that is right there. Numbers are
      // compared with spaces and any ?body= text left out, so "sms:+61 400 000 000"
      // matches "tel:+61400000000".
      let paired = false;
      if (kind === "sms") {
        const box = a.closest("p, li");
        const number = (h) => (h || "").replace(/^\s*(?:sms|tel):/i, "").split("?")[0].replace(/[^\d+]/g, "");
        const mine = number(href);
        if (box && mine) {
          paired = [...box.querySelectorAll("a[href]")].some((other) => {
            if (other === a || !/^tel:/i.test(other.getAttribute("href") || "")) return false;
            if (number(other.getAttribute("href")) !== mine) return false;
            const ocs = getComputedStyle(other);
            return visible(other, ocs, other.getBoundingClientRect());
          });
        }
      }
      actions.push({ kind, paired, sel: label(a), text: a.textContent.trim().replace(/\s+/g, " ").slice(0, 40), top: Math.round(r.top + scrollY), bottom: Math.round(r.bottom + scrollY) });
    }
  }

  // Tap targets: every link and button a finger has to land on. WCAG 2.2
  // asks for 24 by 24 CSS pixels; a plumber's number is the one that matters.
  const smallTargets = [];
  for (const a of document.querySelectorAll("a[href], button")) {
    const cs = getComputedStyle(a);
    const r = a.getBoundingClientRect();
    if (!visible(a, cs, r)) continue;
    if (cs.display === "inline" && a.closest("p, li, td, figcaption, small")) continue;
    if (r.width < 24 || r.height < 24) smallTargets.push({ sel: label(a), text: a.textContent.trim().replace(/\s+/g, " ").slice(0, 40), w: Math.round(r.width), h: Math.round(r.height) });
  }

  // Sections: how much of the width the content actually uses, and whether
  // what is there is centred or stranded against one edge.
  const sections = [];
  for (const s of document.querySelectorAll("section[id], main > section, footer")) {
    const cs = getComputedStyle(s);
    const sr = s.getBoundingClientRect();
    if (sr.height < 20) continue;
    const inner = sr.width - px(cs.paddingLeft) - px(cs.paddingRight);
    let left = Infinity;
    let right = -Infinity;
    // The same span measured twice. `left`/`right` count anything that paints,
    // a rule or a bordered frame included, which is why a band whose rules run
    // the full width always reports full width. `ink`/`inkRight` count only
    // what a reader reads: the line boxes of the words and the pictures.
    let ink = Infinity;
    let inkRight = -Infinity;
    let inkWhat = "";
    for (const el of s.querySelectorAll("*")) {
      const ecs = getComputedStyle(el);
      const r = el.getBoundingClientRect();
      if (!visible(el, ecs, r)) continue;
      const own = [...el.childNodes].filter((n) => n.nodeType === 3 && n.textContent.trim());
      const paints = own.length > 0;
      const media = ["img", "svg", "video", "canvas", "picture"].includes(el.tagName.toLowerCase()) || el.hasAttribute("data-photo") || /url\(/.test(ecs.backgroundImage);
      const box = parseColour(ecs.backgroundColor)?.a > 0.05 && r.width < sr.width * 0.98;
      if (!paints && !media && !box) continue;
      left = Math.min(left, r.left);
      right = Math.max(right, r.right);
      if (paints) {
        // The line boxes, not the block: a centred or short line inside a
        // full-width paragraph ends where the glyphs end.
        for (const node of own) {
          const range = document.createRange();
          range.selectNodeContents(node);
          for (const lr of range.getClientRects()) {
            if (lr.width < 2 || lr.height < 2) continue;
            ink = Math.min(ink, lr.left);
            if (lr.right > inkRight) {
              inkRight = lr.right;
              inkWhat = node.textContent.trim().replace(/\s+/g, " ").slice(0, 40);
            }
          }
        }
      }
      if (media && r.width > 8 && r.height > 8) {
        ink = Math.min(ink, r.left);
        if (r.right > inkRight) {
          inkRight = r.right;
          inkWhat = `the ${el.tagName.toLowerCase()}`;
        }
      }
    }
    if (!isFinite(left)) continue;
    const used = right - left;
    const gapLeft = left - (sr.left + px(cs.paddingLeft));
    const gapRight = sr.right - px(cs.paddingRight) - right;
    // The container is where the design itself reaches: the widest thing it
    // paints, rule, frame or ground. That edge is what makes the emptiness
    // read as emptiness, and it is the edge every box measure agrees with.
    const boxLeft = Math.max(left, sr.left + px(cs.paddingLeft));
    const boxRight = Math.min(right, sr.right - px(cs.paddingRight));
    const inkLeftGap = isFinite(ink) ? ink - boxLeft : 0;
    const inkRightGap = isFinite(inkRight) ? boxRight - inkRight : 0;
    sections.push({
      id: s.id || s.tagName.toLowerCase(),
      top: Math.round(sr.top + scrollY),
      bottom: Math.round(sr.bottom + scrollY),
      inner: Math.round(inner),
      used: Math.round(used),
      ratio: inner > 0 ? used / inner : 1,
      centred: Math.abs(gapLeft - gapRight) < Math.max(24, inner * 0.1),
      inkUsed: isFinite(inkRight) ? Math.round(inkRight - ink) : 0,
      inkLeft: Math.round(inkLeftGap),
      inkRight: Math.round(inkRightGap),
      span: Math.round(Math.max(0, boxRight - boxLeft)),
      inkCentred: Math.abs(inkLeftGap - inkRightGap) < Math.max(32, (boxRight - boxLeft) * 0.12),
      inkWhat,
    });
  }

  // Two pieces of text sitting on top of each other, in different branches.
  const overlaps = [];
  const boxes = texts.filter((t) => !t.drawn).map((t) => ({ sel: t.sel, text: t.text, r: t.rects[0] }));
  for (let i = 0; i < boxes.length && overlaps.length < 20; i++) {
    for (let j = i + 1; j < boxes.length && overlaps.length < 20; j++) {
      const a = boxes[i].r;
      const b = boxes[j].r;
      const ow = Math.min(a.x + a.width, b.x + b.width) - Math.max(a.x, b.x);
      const oh = Math.min(a.y + a.height, b.y + b.height) - Math.max(a.y, b.y);
      if (ow <= 1 || oh <= 1) continue;
      const area = ow * oh;
      const smaller = Math.min(a.width * a.height, b.width * b.height);
      if (area / smaller < 0.3) continue;
      overlaps.push({ a: `${boxes[i].sel} "${boxes[i].text}"`, b: `${boxes[j].sel} "${boxes[j].text}"`, same: boxes[i].text === boxes[j].text, share: Math.round((area / smaller) * 100) });
    }
  }

  // Heading size against the body size. Nothing else in the checker reads
  // type size, so an h2 set smaller than the paragraphs under it ships as a
  // heading nobody reads as one.
  const bodySize = Math.round(px(getComputedStyle(document.body).fontSize) * 10) / 10;
  const headings = [];
  for (const h of document.querySelectorAll("h2, h3")) {
    const cs = getComputedStyle(h);
    const r = h.getBoundingClientRect();
    if (!visible(h, cs, r)) continue;
    headings.push({
      tag: h.tagName.toLowerCase(),
      sel: label(h),
      size: Math.round(px(cs.fontSize) * 10) / 10,
      text: h.textContent.trim().replace(/\s+/g, " ").slice(0, 40),
    });
  }

  // A heading against the headings under it, inside its own section. An h2
  // the same size and weight as its own h3s is a level nobody sees.
  const hierarchy = [];
  for (const s of document.querySelectorAll("section[id]")) {
    const h2 = s.querySelector("h2");
    if (!h2) continue;
    const c2 = getComputedStyle(h2);
    if (!visible(h2, c2, h2.getBoundingClientRect())) continue;
    const size2 = Math.round(px(c2.fontSize) * 10) / 10;
    for (const h3 of s.querySelectorAll("h3")) {
      const c3 = getComputedStyle(h3);
      if (!visible(h3, c3, h3.getBoundingClientRect())) continue;
      const size3 = Math.round(px(c3.fontSize) * 10) / 10;
      const same = size3 === size2 && c3.fontWeight === c2.fontWeight && c3.textTransform === c2.textTransform && c3.color === c2.color;
      if (size3 > size2 || same)
        hierarchy.push({
          section: s.id,
          h2: h2.textContent.trim().replace(/\s+/g, " ").slice(0, 30),
          h3: h3.textContent.trim().replace(/\s+/g, " ").slice(0, 30),
          size2,
          size3,
          same,
        });
    }
  }

  // Type drawn as SVG: the accessible name is a second copy of the words and
  // the two drift apart the moment one of them is edited.
  const drawnBlocks = [];
  for (const svg of document.querySelectorAll("svg")) {
    const t = [...svg.querySelectorAll("text, tspan")].map((n) => n.textContent.trim()).filter(Boolean);
    const role = svg.getAttribute("role") || "";
    const labelled = svg.getAttribute("aria-label") || svg.querySelector("title")?.textContent?.trim() || "";
    const hiddenWrap = Boolean(svg.closest('[aria-hidden="true"]')) || svg.getAttribute("aria-hidden") === "true";
    if (!t.length && role !== "img") continue;
    const r = svg.getBoundingClientRect();
    if (r.width < 2 || r.height < 2) continue;
    drawnBlocks.push({
      sel: label(svg),
      role,
      aria: labelled,
      hiddenWrap,
      drawn: t.join(" ").replace(/\s+/g, " ").slice(0, 120),
      texts: t.length,
    });
  }

  // Which face the body text actually renders in, on this machine. Measured,
  // because document.fonts.check answers optimistically for a family that is
  // not installed: a family that is missing measures exactly like the fallback.
  const bodyStack = getComputedStyle(document.body).fontFamily;
  let resolved = "";
  {
    const ctx = document.createElement("canvas").getContext("2d");
    const probe = "mmmwwwiiilll0123 Handgloves";
    const base = {};
    for (const fb of ["monospace", "serif", "sans-serif"]) {
      ctx.font = `24px ${fb}`;
      base[fb] = ctx.measureText(probe).width;
    }
    for (const raw of bodyStack.split(",")) {
      const fam = raw.trim().replace(/^["']|["']$/g, "");
      if (!fam) continue;
      if (/^(system-ui|-apple-system|blinkmacsystemfont|ui-sans-serif|ui-serif|ui-monospace|sans-serif|serif|monospace|cursive|fantasy)$/i.test(fam)) {
        resolved = fam;
        break;
      }
      let here = false;
      for (const fb of ["monospace", "serif", "sans-serif"]) {
        ctx.font = `24px "${fam}", ${fb}`;
        if (Math.abs(ctx.measureText(probe).width - base[fb]) > 0.5) here = true;
      }
      if (here) {
        resolved = fam;
        break;
      }
    }
  }

  // Images marked lazy, with where they sit: one in the first screen is
  // asked to wait for a scroll that has already happened.
  const lazyImages = [...document.querySelectorAll('img[loading="lazy"]')].map((img) => ({
    sel: label(img),
    src: (img.getAttribute("src") || "").split("/").pop().slice(0, 40),
    top: Math.round(img.getBoundingClientRect().top + scrollY),
  }));

  // Just inside the top edge and the bottom edge of each plain box, the page
  // is that box's colour, provided nothing else is painted on top of the
  // point. Ask the browser what is topmost there, a screen at a time, and keep
  // only the points where it is the box itself or bare text inside it: a point
  // under a photograph or an overlapping card says nothing about the picture.
  const landmarks = [];
  {
    const sx = window.scrollX;
    const sy = window.scrollY;
    const bare = (el, top) => {
      for (let n = top; n; n = n.parentElement) {
        if (n.closest("img, svg, video, canvas, picture, iframe, object")) return false;
        const c = getComputedStyle(n);
        if (n !== el && (c.backgroundImage !== "none" || parseColour(c.backgroundColor)?.a > 0)) return false;
        if (n === el) return true;
      }
      return false;
    };
    const step = Math.max(1, Math.ceil(landmarkBoxes.length / 80));
    for (let i = 0; i < landmarkBoxes.length; i += step) {
      const b = landmarkBoxes[i];
      const x = b.rect.x + b.rect.width / 2;
      // Inside the border, which is painted over the background.
      for (const y of [b.rect.y + b.top, b.rect.y + b.rect.height - b.bottom]) {
        window.scrollTo({ top: Math.max(0, y - window.innerHeight / 2), left: 0, behavior: "instant" });
        const top = document.elementFromPoint(x - window.scrollX, y - window.scrollY);
        if (top && (top === b.el || (b.el.contains(top) && bare(b.el, top)))) landmarks.push({ x, y, colour: b.colour });
      }
    }
    window.scrollTo({ top: sy, left: sx, behavior: "instant" });
  }

  return {
    smallTargets,
    lazyImages,
    viewportHeight: window.innerHeight,
    pageHeight: document.documentElement.scrollHeight,
    scrollWidth: document.documentElement.scrollWidth,
    innerWidth: window.innerWidth,
    bodyStack,
    bodyFont: resolved,
    bodySize,
    headings,
    hierarchy,
    drawnBlocks,
    texts,
    buttons,
    landmarks,
    paragraphs,
    clipped,
    overflowing,
    overlaps,
    fixed,
    actions,
    sections,
    photoSlots: document.querySelectorAll("[data-photo]").length,
  };
};

const STICKY_PROBE = () => {
  const out = [];
  const px = (v) => parseFloat(v) || 0;
  const sticky = [...document.querySelectorAll("body *")].filter((el) => {
    const cs = getComputedStyle(el);
    return (cs.position === "fixed" || cs.position === "sticky") && cs.display !== "none" && px(cs.opacity) > 0.05;
  });
  if (!sticky.length) return out;
  const stops = [...document.querySelectorAll("section[id], footer")].map((s) => s.getBoundingClientRect().bottom + scrollY);
  stops.push(document.documentElement.scrollHeight);
  for (const stop of stops) {
    window.scrollTo(0, Math.max(0, stop - window.innerHeight));
    for (const s of sticky) {
      const sr = s.getBoundingClientRect();
      if (sr.width < 2 || sr.height < 2) continue;
      const csS = getComputedStyle(s);
      if (parseFloat(csS.opacity) < 0.05) continue;
      for (const el of document.querySelectorAll("p, li, h1, h2, h3, h4, a, span, td, figcaption")) {
        if (s.contains(el) || el.contains(s)) continue;
        const t = el.textContent.trim();
        if (!t) continue;
        const cs = getComputedStyle(el);
        if (cs.display === "none" || cs.visibility === "hidden") continue;
        const r = el.getBoundingClientRect();
        if (r.width < 2 || r.height < 2) continue;
        const ow = Math.min(sr.right, r.right) - Math.max(sr.left, r.left);
        const oh = Math.min(sr.bottom, r.bottom) - Math.max(sr.top, r.top);
        if (ow <= 1 || oh <= 1) continue;
        if ((ow * oh) / (r.width * r.height) < 0.25) continue;
        out.push({ sticky: s.className || s.tagName.toLowerCase(), over: `${el.tagName.toLowerCase()} "${t.replace(/\s+/g, " ").slice(0, 40)}"`, at: Math.round(Math.max(0, stop - window.innerHeight)) });
        if (out.length > 12) return out;
      }
    }
  }
  window.scrollTo(0, 0);
  return out;
};

const FILL_PHOTOS = (uri) => {
  const slots = [...document.querySelectorAll("[data-photo]")];
  const report = [];
  for (const f of slots) {
    f.classList.remove("is-empty");
    let img = f.querySelector("img");
    if (!img) {
      img = document.createElement("img");
      img.alt = "";
      const aspect = (f.getAttribute("data-aspect") || "3:2").split(":").map(Number);
      img.width = 1200;
      img.height = Math.round((1200 * (aspect[1] || 2)) / (aspect[0] || 3));
      img.src = uri;
      f.prepend(img);
    } else if (!img.getAttribute("src")) img.src = uri;
    report.push({ slot: f.getAttribute("data-photo") || "unnamed", aspect: f.getAttribute("data-aspect") || "" });
  }
  return report;
};

/**
 * Every focusable element, before and after it takes focus the way a keyboard
 * gives it. `focus({ focusVisible: true })` is what makes `:focus-visible`
 * match without pressing Tab through the whole page first.
 */
const FOCUS_WALK = () => {
  const name = (el) => {
    const cls = (el.getAttribute("class") || "").trim().split(/\s+/).filter(Boolean)[0];
    return el.id ? `${el.tagName.toLowerCase()}#${el.id}` : cls ? `${el.tagName.toLowerCase()}.${cls}` : el.tagName.toLowerCase();
  };
  const snapshot = (el) => {
    const cs = getComputedStyle(el);
    const r = el.getBoundingClientRect();
    return {
      outlineStyle: cs.outlineStyle,
      outlineWidth: cs.outlineWidth,
      outlineColor: cs.outlineColor,
      borderWidth: cs.borderTopWidth,
      borderStyle: cs.borderTopStyle,
      borderColor: cs.borderTopColor,
      background: cs.backgroundColor,
      shadow: cs.boxShadow,
      decoration: `${cs.textDecorationLine} ${cs.textDecorationColor}`,
      size: `${Math.round(r.width)}x${Math.round(r.height)}`,
    };
  };
  // The ring sits outside the element's own box, so the colour behind it is
  // the first opaque background on its ancestors, not its own.
  const band = (el) => {
    for (let n = el.parentElement; n && n.nodeType === 1; n = n.parentElement) {
      const c = getComputedStyle(n).backgroundColor;
      const m = /rgba?\(([^)]+)\)/.exec(c || "");
      if (!m) continue;
      const parts = m[1].split(/[\s,/]+/).filter(Boolean).map(Number);
      if ((parts.length > 3 ? parts[3] : 1) > 0.5) return c;
    }
    return "rgb(255, 255, 255)";
  };
  const out = [];
  const all = [...document.querySelectorAll('a[href], button, input, select, textarea, summary, [tabindex]:not([tabindex="-1"])')];
  for (const el of all) {
    const cs = getComputedStyle(el);
    if (cs.display === "none" || cs.visibility === "hidden") continue;
    const before = snapshot(el);
    try {
      el.focus({ focusVisible: true });
    } catch {
      el.focus();
    }
    if (document.activeElement !== el) continue;
    const after = snapshot(el);
    const visible = el.matches(":focus-visible");
    const text = (el.textContent || el.getAttribute("aria-label") || el.getAttribute("value") || "").trim().replace(/\s+/g, " ").slice(0, 40);
    out.push({ sel: name(el), text, before, after, focusVisible: visible, band: band(el) });
    el.blur();
  }
  return out;
};

const PHOTO_STYLES = () =>
  [...document.querySelectorAll("[data-photo]")].map((f) => {
    const img = f.querySelector("img");
    const cs = img ? getComputedStyle(img) : null;
    const fcs = getComputedStyle(f);
    return {
      slot: f.getAttribute("data-photo") || "unnamed",
      declaredAspect: f.getAttribute("data-aspect") || "",
      objectFit: cs?.objectFit || "",
      aspectRatio: fcs.aspectRatio && fcs.aspectRatio !== "auto" ? fcs.aspectRatio : cs?.aspectRatio && cs.aspectRatio !== "auto" ? cs.aspectRatio : "",
      overflow: fcs.overflow,
    };
  });

/** How tall the page is, and how tall each photo slot is, in this state. */
const SLOT_SIZES = () => ({
  pageHeight: document.documentElement.scrollHeight,
  slots: [...document.querySelectorAll("[data-photo]")].map((f) => ({
    slot: f.getAttribute("data-photo") || "unnamed",
    height: Math.round(f.getBoundingClientRect().height),
  })),
});

// A hole beside a column. The stranded-column test measures width, so a
// two-column row whose content spans the container passes even when one
// column stops 300px above the other and leaves a void under it. This one
// measures the two columns against each other instead.
const VOIDS = (state) => {
  const px = (v) => parseFloat(v) || 0;
  const label = (el) => {
    const bits = [];
    let n = el;
    for (let i = 0; i < 3 && n && n.nodeType === 1; i++, n = n.parentElement) {
      let s = n.tagName.toLowerCase();
      if (n.id) s += `#${n.id}`;
      else if (n.className && typeof n.className === "string") s += `.${n.className.trim().split(/\s+/)[0]}`;
      bits.unshift(s);
      if (n.id) break;
    }
    return bits.join(" ");
  };
  const shown = (el) => {
    const cs = getComputedStyle(el);
    const r = el.getBoundingClientRect();
    if (cs.display === "none" || cs.visibility === "hidden" || px(cs.opacity) < 0.05) return null;
    if (cs.position === "absolute" || cs.position === "fixed") return null;
    if (r.width < 1 || r.height < 1) return null;
    return r;
  };

  const voids = [];
  let pairs = 0;
  for (const el of document.querySelectorAll("body *")) {
    const cs = getComputedStyle(el);
    if (!/grid|flex/.test(cs.display)) continue;
    const r = el.getBoundingClientRect();
    if (r.width < 320 || r.height < 80) continue;
    const kids = [];
    for (const c of el.children) {
      const cr = shown(c);
      if (cr) kids.push({ el: c, r: cr });
    }
    if (kids.length !== 2) continue;
    const [a, b] = kids;
    // Side by side, not stacked: their horizontal ranges barely overlap and
    // their vertical ranges do.
    const ox = Math.min(a.r.right, b.r.right) - Math.max(a.r.left, b.r.left);
    const oy = Math.min(a.r.bottom, b.r.bottom) - Math.max(a.r.top, b.r.top);
    if (ox > Math.min(a.r.width, b.r.width) * 0.25) continue;
    if (oy < Math.min(a.r.height, b.r.height) * 0.5) continue;
    pairs++;
    const shorter = a.r.height <= b.r.height ? a : b;
    const taller = a.r.height <= b.r.height ? b : a;
    const gap = taller.r.height - shorter.r.height;
    if (gap <= 100) continue;
    if (shorter.r.height / taller.r.height >= 0.6) continue;
    // An empty photo slot drawn short is the design's answer to having no
    // photograph, and the empty-state check already judges that. The same
    // row is measured again with a picture in it, which is where a hole that
    // outlives the first week shows up.
    if (state === "empty" && (shorter.el.matches("[data-photo]") || shorter.el.querySelector("[data-photo]"))) continue;
    voids.push({
      sel: label(el),
      shorter: label(shorter.el),
      short: Math.round(shorter.r.height),
      tall: Math.round(taller.r.height),
      gap: Math.round(gap),
      pct: Math.round((shorter.r.height / taller.r.height) * 100),
    });
  }
  return { pairs, voids };
};

// Which characters the page actually asks a self-hosted face to draw. The
// file's own character map is read in check.mjs; this is the other half of
// the question, and it has to be asked of the rendered page because
// text-transform: uppercase is what turns a sample "Canapés" into the "É"
// the subset does not carry.
const FACES = (families) => {
  const want = families.map((f) => f.toLowerCase());
  const norm = (s) => s.trim().replace(/^["']|["']$/g, "").toLowerCase();
  const out = {};
  const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (walk.nextNode()) {
    const node = walk.currentNode;
    if (!node.textContent.trim()) continue;
    const el = node.parentElement;
    if (!el) continue;
    const tag = el.tagName.toLowerCase();
    if (tag === "script" || tag === "style" || tag === "noscript" || tag === "title") continue;
    const cs = getComputedStyle(el);
    if (cs.display === "none" || cs.visibility === "hidden") continue;
    const list = cs.fontFamily.split(",").map(norm);
    // Only when the self-hosted face is the first choice. Second in the list
    // it draws only what the face before it is missing, which is a different
    // question and not one worth guessing at.
    if (!want.includes(list[0])) continue;
    const fam = list[0];
    let text = node.textContent;
    if (cs.textTransform === "uppercase") text = text.toUpperCase();
    else if (cs.textTransform === "lowercase") text = text.toLowerCase();
    else if (cs.textTransform === "capitalize") text = text.replace(/(^|\s)(\S)/g, (m, a, b) => a + b.toUpperCase());
    const bucket = (out[fam] ||= {});
    for (const ch of text) {
      if (/\s/.test(ch)) continue;
      if (!bucket[ch]) bucket[ch] = text.trim().replace(/\s+/g, " ").slice(0, 40);
    }
  }
  return out;
};

// A word broken across two lines in the middle of itself. Legal wherever
// overflow-wrap allows it, and unreadable in a headline: "Seventie / s soul".
const MIDWORD = () => {
  const out = [];
  let ranges = 0;
  const label = (el) => {
    const bits = [];
    let n = el;
    for (let i = 0; i < 3 && n && n.nodeType === 1; i++, n = n.parentElement) {
      let s = n.tagName.toLowerCase();
      if (n.id) s += `#${n.id}`;
      else if (n.className && typeof n.className === "string") s += `.${n.className.trim().split(/\s+/)[0]}`;
      bits.unshift(s);
      if (n.id) break;
    }
    return bits.join(" ");
  };
  for (const el of document.querySelectorAll("body *")) {
    if (ranges > 1500 || out.length >= 6) break;
    const cs = getComputedStyle(el);
    if (!/break-word|anywhere|break-all/.test(`${cs.overflowWrap} ${cs.wordBreak}`)) continue;
    if (cs.display === "none" || cs.visibility === "hidden") continue;
    if (cs.hyphens === "auto") continue;
    for (const node of [...el.childNodes].filter((n) => n.nodeType === 3 && n.textContent.trim())) {
      const text = node.textContent;
      // A hyphen, a slash or a soft hyphen is a break the writer put there;
      // only a run with no break of its own counts as broken mid-word.
      for (const m of text.matchAll(/[^\s\-‐‑–—/­]{6,}/g)) {
        if (ranges++ > 1500) break;
        const range = document.createRange();
        range.setStart(node, m.index);
        range.setEnd(node, m.index + m[0].length);
        const rects = [...range.getClientRects()].filter((r) => r.width > 1 && r.height > 1);
        const tops = new Set(rects.map((r) => Math.round(r.top)));
        if (tops.size > 1) out.push({ word: m[0].slice(0, 30), sel: label(el) });
      }
    }
  }
  return out;
};

// A drawn headline is set to a measured width with textLength, and the
// browser stretches or squeezes the glyphs to reach it. Edit the words
// without re-measuring and the line is quietly distorted, which nothing else
// can see, because the text is exactly as wide as it was told to be.
const DRAWN_FIT = () => {
  const out = [];
  for (const t of document.querySelectorAll("svg text[textLength], svg tspan[textLength]")) {
    const declared = parseFloat(t.getAttribute("textLength"));
    if (!declared) continue;
    t.removeAttribute("textLength");
    let natural = 0;
    try {
      natural = t.getComputedTextLength();
    } catch (e) {}
    t.setAttribute("textLength", String(declared));
    if (!natural) continue;
    out.push({ text: t.textContent.trim().replace(/\s+/g, " ").slice(0, 30), declared: Math.round(declared), natural: Math.round(natural) });
  }
  return out;
};

// What survives Windows high contrast. A background painted on an empty
// element is the usual way to draw a block, and forced colours erases it,
// which on more than one design takes the design's whole device with it.
const PAINTED = () => {
  const px = (v) => parseFloat(v) || 0;
  const out = [];
  const els = [...document.querySelectorAll("body *")];
  els.forEach((el, i) => {
    const cs = getComputedStyle(el);
    const r = el.getBoundingClientRect();
    if (cs.display === "none" || cs.visibility === "hidden" || px(cs.opacity) < 0.05) return;
    if (r.width < 8 || r.height < 8) return;
    const tag = el.tagName.toLowerCase();
    if (["script", "style", "svg", "img", "path", "rect", "circle", "text", "tspan"].includes(tag)) return;
    out.push({
      i,
      sel: (el.id ? `${tag}#${el.id}` : el.className && typeof el.className === "string" ? `${tag}.${el.className.trim().split(/\s+/)[0]}` : tag) || tag,
      bg: cs.backgroundColor,
      image: cs.backgroundImage !== "none",
      border: px(cs.borderTopWidth) + px(cs.borderRightWidth) + px(cs.borderBottomWidth) + px(cs.borderLeftWidth) > 0,
      // Anything at all inside it. A band whose ground goes flat in forced
      // colours is forced colours working; an empty element whose whole job
      // is the colour on it is a drawing that disappears.
      text: el.textContent.trim().length > 0 || Boolean(el.querySelector("img, svg, picture, video")),
      area: Math.round(r.width * r.height),
    });
  });
  return { canvas: getComputedStyle(document.body).backgroundColor, els: out };
};

// ---------------------------------------------------------------------------
// Contrast, measured against the picture
// ---------------------------------------------------------------------------

/** Where every box on the page is, so two runs can be compared for movement. */
const ANCHORS = () =>
  [...document.querySelectorAll("body *")].map((el) => {
    const r = el.getBoundingClientRect();
    return [Math.round(r.left + scrollX), Math.round(r.top + scrollY), Math.round(r.width)];
  });

const TAG_PINNED = () => {
  let n = 0;
  for (const el of document.querySelectorAll("body *")) {
    const p = getComputedStyle(el).position;
    if (p === "fixed" || p === "sticky") {
      el.classList.add("dk-pinned");
      n++;
    }
  }
  return n;
};
const HIDE_PINNED = `.dk-pinned { visibility: hidden !important; }`;

const HIDE_TEXT = `*, *::before, *::after { color: transparent !important; -webkit-text-fill-color: transparent !important; text-shadow: none !important; caret-color: transparent !important; text-decoration-color: transparent !important; }
text, tspan, textPath { fill: transparent !important; stroke: transparent !important; }`;

const contrastFindings = (probe, plate, { label, scale = 1, pinned = false, origin = { x: 0, y: 0 } }) => {
  const problems = [];
  const seen = new Set();
  for (const t of probe.texts) {
    if (t.size < 8) continue;
    if (Boolean(t.pinned) !== pinned) continue;
    const large = t.size >= 24 || (t.size >= 18.66 && t.weight >= 700);
    const need = large ? 3 : 4.5;
    let worst = null;
    for (const r of t.rects) {
      const band = { x: r.x - origin.x + 1, y: r.y - origin.y + Math.max(0, r.height * 0.15), width: Math.max(2, r.width - 2), height: Math.max(2, r.height * 0.7) };
      for (const s of sampleRect(plate, band, scale)) {
        if (s.share < 0.08) continue;
        const ratio = contrast(t.colour, s.colour);
        if (!worst || ratio < worst.ratio) worst = { ratio, colour: s.colour, share: s.share };
      }
    }
    if (!worst) continue;
    if (worst.ratio + 0.05 < need) {
      const key = `${t.sel}|${Math.round(worst.ratio * 10)}`;
      if (seen.has(key)) continue;
      seen.add(key);
      problems.push(`${label}: "${t.text}" in ${t.sel} is ${worst.ratio.toFixed(2)}:1 against ${hex(worst.colour)} behind it, and ${large ? "large text" : "text"} needs ${need}:1`);
    }
  }
  return problems;
};

const buttonFindings = (probe, plate, { label, scale = 1 }) => {
  const problems = [];
  for (const b of probe.buttons) {
    if (b.border) continue;
    const r = b.rect;
    const ring = [
      { x: r.x - 6, y: r.y + r.height / 2 - 2, width: 4, height: 4 },
      { x: r.x + r.width + 2, y: r.y + r.height / 2 - 2, width: 4, height: 4 },
      { x: r.x + r.width / 2 - 2, y: r.y - 6, width: 4, height: 4 },
      { x: r.x + r.width / 2 - 2, y: r.y + r.height + 2, width: 4, height: 4 },
    ];
    let worst = null;
    for (const box of ring) {
      for (const s of sampleRect(plate, box, scale, 16)) {
        if (s.share < 0.4) continue;
        const ratio = contrast(b.colour, s.colour);
        if (!worst || ratio < worst.ratio) worst = { ratio, colour: s.colour };
      }
    }
    if (worst && worst.ratio + 0.05 < 3) problems.push(`${label}: the button "${b.text}" is ${worst.ratio.toFixed(2)}:1 against the page behind it (${hex(worst.colour)}), and a button needs 3:1 or a border`);
  }
  return problems;
};

// ---------------------------------------------------------------------------
// The run
// ---------------------------------------------------------------------------

/**
 * `--shots <dir>`: a picture of every page as a visitor sees it, for whoever is
 * judging the look. Separate from the measurements above on purpose: those
 * photographs have the text made transparent, and these do not. Per page,
 * `<slug>-390.png` and `<slug>-1440.png`, and the same two again as
 * `<slug>-390-photos.png` and `<slug>-1440-photos.png` with the checker's
 * stand-in photograph in every photo slot, on a page that has any.
 */
export const shotSlug = (site) => site.replace(/\.html$/i, "").replace(/^\/+|\/+$/g, "").replace(/\//g, "-") || "home";

const savePageShots = async (browser, page, ctx) => {
  const slug = shotSlug(page.site);
  for (const photos of [false, true]) {
    for (const width of [PHONE, DESK]) {
      const p = await localPage(browser, ctx.folder, { viewport: { width, height: width === DESK ? 900 : 844 }, deviceScaleFactor: 1, reducedMotion: "reduce" });
      try {
        await p.goto(`${ORIGIN}${page.site}`, { waitUntil: "load" });
        await settle(p);
        if (photos) {
          const slots = await p.evaluate(FILL_PHOTOS, PHOTO_URI);
          if (!slots.length) break;
          await settle(p);
        } else {
          const first = path.join(ctx.shots, `${slug}-${width}-first.png`);
          fs.writeFileSync(first, await p.screenshot({ fullPage: false, type: "png" }));
          ctx.shotFiles.push(first);
        }
        const file = path.join(ctx.shots, `${slug}-${width}${photos ? "-photos" : ""}.png`);
        fs.writeFileSync(file, await p.screenshot({ fullPage: true, type: "png" }));
        ctx.shotFiles.push(file);
      } finally {
        await p.close().catch(() => {});
      }
    }
  }
};

/**
 * Every page through the browser. The home page gets the whole run: three
 * widths, both photo states, forced colours, the word-break walk at 320. A
 * sub-page and the 404 get the second-page run: 1440 and 390, both photo
 * states, the same contrast, overflow, clipping and type checks, and the
 * composition checks as warnings rather than blockers, because a sub-page's
 * length and layout are the owner's content. One browser for all of them.
 */
export const renderChecks = async (ctx) => {
  const group = "On screen";
  const checks = [];
  const add = (id, name, status, detail = "", findings = []) => checks.push({ group, id, name, status, detail, findings, page: null });

  let pw;
  try {
    pw = await loadPlaywright();
  } catch (e) {
    add("browser", "Browser checks", WARN, e.message);
    return { checks, meta: { browser: false } };
  }
  let browser;
  try {
    browser = await launch(pw.chromium);
  } catch (e) {
    add("browser", "Browser checks", WARN, e.message);
    return { checks, meta: { browser: false } };
  }

  const pages = ctx.pages || [{ site: "/", rel: "index.html", path: path.join(ctx.folder, "index.html"), isHome: true, is404: false }];
  const started = Date.now();
  let meta = {};
  const faces = {};
  const timings = [];
  try {
    for (const page of pages) {
      const t0 = Date.now();
      const r = await renderPage(browser, page, ctx);
      timings.push({ page: page.site, ms: Date.now() - t0 });
      if (ctx.shots) await savePageShots(browser, page, ctx);
      checks.push(...r.checks);
      if (page.isHome) meta = r.meta;
      for (const [fam, chars] of Object.entries(r.faces || {})) {
        const bucket = (faces[fam] ||= {});
        for (const [ch, sample] of Object.entries(chars)) if (!bucket[ch]) bucket[ch] = sample;
      }
    }
  } finally {
    await browser.close().catch(() => {});
  }

  // -- What the self-hosted face can actually draw, on every page ----------
  {
    const coverage = ctx.fonts || [];
    if (!coverage.length) add("subset", "The subset covers the words on the page", SKIP, "no self-hosted font in the folder");
    else {
      const problems = [];
      const notes = [];
      const lines = [];
      for (const f of coverage) {
        if (f.error) {
          notes.push(`${f.file} could not be read for a character map (${f.error}), so what it covers is unknown`);
          continue;
        }
        const used = new Map();
        for (const fam of f.families) for (const [ch, sample] of Object.entries(faces[fam.toLowerCase()] || {})) if (!used.has(ch)) used.set(ch, sample);
        const missing = [...used.entries()].filter(([ch]) => !f.codepoints.has(ch.codePointAt(0)));
        lines.push(`${f.file}: ${f.codepoints.size} characters in the file, ${used.size} asked of it across ${pages.length} page${pages.length === 1 ? "" : "s"}`);
        for (const [ch, sample] of missing.slice(0, 6))
          problems.push(
            `${f.file} does not carry "${ch}" (U+${ch.codePointAt(0).toString(16).toUpperCase().padStart(4, "0")}), and a page draws it in ${f.families[0]} in "${sample}", so it falls back to another face mid-word`,
          );
        if (missing.length > 6) problems.push(`${f.file} is missing ${missing.length - 6} more characters the pages use`);
      }
      add(
        "subset",
        "The subset covers the words on the page",
        problems.length ? BLOCK : notes.length ? WARN : PASS,
        problems.length ? `${problems.length} character${problems.length === 1 ? "" : "s"} the pages draw and the file does not carry` : notes.length ? notes[0] : lines.join("; ") || "no text on the page uses a self-hosted face",
        problems.length || notes.length ? [...problems, ...notes, ...lines] : [],
      );
    }
  }

  return { checks, meta: { ...meta, pagesRendered: pages.length, renderMs: Date.now() - started, timings } };
};

/**
 * What a showcase and an interactive site add in the browser: the page read
 * with JavaScript off, with reduced motion asked for, and, for interactive,
 * with errors and unnamed controls watched. Each opens its own page, so none
 * of it disturbs the measurements above.
 */
const tierRender = async (newPage, page, ctx) => {
  const checks = [];
  const add = (id, name, status, detail = "", findings = []) => checks.push({ group: "On screen", id, name, status, detail, findings, page: page.site });
  const url = `${ORIGIN}${page.site}`;
  const opts = { viewport: { width: DESK, height: 900 }, deviceScaleFactor: 1 };

  // -- With JavaScript off ---------------------------------------------------
  {
    const p = await newPage({ ...opts, javaScriptEnabled: false });
    try {
      await p.goto(url, { waitUntil: "load" });
      const r = await p.evaluate(() => {
        // Hidden means this element or anything around it is not painted.
        const hidden = (el) => {
          for (let e = el; e; e = e.parentElement) {
            const c = getComputedStyle(e);
            if (c.display === "none" || c.visibility === "hidden" || Number(c.opacity) === 0) return true;
          }
          return false;
        };
        const h1 = document.querySelector("h1");
        const main = document.querySelector("main");
        return {
          chars: (document.body.innerText || "").trim().length,
          h1: h1 ? (h1.textContent || "").trim().length > 0 : false,
          h1Hidden: h1 ? hidden(h1) : false,
          main: main ? main.getBoundingClientRect().height : null,
        };
      });
      const problems = [];
      if (!page.is404 && r.chars < 80) problems.push(`only ${r.chars} characters of text are on the page without JavaScript; render the words in the HTML and let the script only enhance them, because a visitor whose script fails sees what is here`);
      if (!r.h1) problems.push("there is no h1 on the page without JavaScript; write the heading in the HTML itself, not from the script");
      else if (r.h1Hidden) problems.push("the h1 is invisible without JavaScript (opacity 0, display none or visibility hidden); start it visible and let the script add the hiding, so a reveal effect never leaves the heading blank");
      if (r.main !== null && r.main === 0) problems.push("main has no height without JavaScript; put the content in the HTML and let the script enhance it");
      add("js-off", "Readable with JavaScript off", problems.length ? BLOCK : PASS, problems.length ? `${problems.length} thing${problems.length === 1 ? "" : "s"} missing without JavaScript` : `${r.chars} characters of text and a visible heading with no script`, problems);
    } catch (e) {
      add("js-off", "Readable with JavaScript off", WARN, `the page could not be read with JavaScript off: ${String(e.message).split("\n")[0].slice(0, 100)}`);
    } finally {
      await p.close().catch(() => {});
    }
  }

  // -- With reduced motion asked for ---------------------------------------
  {
    const p = await newPage(opts);
    try {
      await p.emulateMedia({ reducedMotion: "reduce" });
      await p.goto(url, { waitUntil: "load" });
      await settle(p);
      // Walk the page once so anything that waits to scroll into view has had
      // its chance; under reduced motion it should be there either way.
      await p.evaluate(async () => {
        const h = document.documentElement.scrollHeight;
        for (let y = 0; y < h; y += window.innerHeight) {
          window.scrollTo(0, y);
          await new Promise((r) => setTimeout(r, 30));
        }
        window.scrollTo(0, 0);
        await new Promise((r) => setTimeout(r, 150));
      });
      const r = await p.evaluate(() => {
        const seen = (el) => !el.closest("[hidden], [aria-hidden='true'], template, noscript");
        const stuck = [];
        for (const el of document.querySelectorAll("main *, header *, #hero *")) {
          if (!seen(el)) continue;
          const c = getComputedStyle(el);
          const b = el.getBoundingClientRect();
          if (c.display === "none" || c.visibility === "hidden" || b.width < 2 || b.height < 2 || !(el.textContent || "").trim() && !el.querySelector("img, svg, canvas")) continue;
          let o = 1;
          for (let e = el; e; e = e.parentElement) o *= Number(getComputedStyle(e).opacity);
          if (o === 0) {
            const label = `${el.tagName.toLowerCase()}${el.id ? `#${el.id}` : ""}${el.classList.length ? `.${[...el.classList].slice(0, 2).join(".")}` : ""}`;
            if (!stuck.includes(label)) stuck.push(label);
          }
        }
        const running = document
          .getAnimations()
          .filter((a) => a.playState === "running" && a.effect && a.effect.getComputedTiming().iterations === Infinity && a.effect.getComputedTiming().duration > 50)
          .map((a) => `${a.effect.target ? a.effect.target.tagName.toLowerCase() + (a.effect.target.id ? `#${a.effect.target.id}` : a.effect.target.classList.length ? `.${a.effect.target.classList[0]}` : "") : "an element"} ${a.animationName || a.constructor.name}`);
        return { stuck, running: [...new Set(running)] };
      });
      const problems = [
        ...r.stuck.slice(0, 6).map((s) => `${s} is still at opacity 0 with reduced motion asked for; show it at once when prefers-reduced-motion is reduce, because a reveal that never plays leaves the words invisible`),
        ...r.running.slice(0, 6).map((s) => `${s} keeps running forever with reduced motion asked for; stop it inside @media (prefers-reduced-motion: reduce), because a visitor who asked for less motion should get none`),
      ];
      add("reduced-motion-live", "Calm when reduced motion is asked for", problems.length ? BLOCK : PASS, problems.length ? `${r.stuck.length} hidden, ${r.running.length} still moving` : "nothing hidden and nothing looping on and on", problems);
    } finally {
      await p.close().catch(() => {});
    }
  }

  // -- Interactive: errors, and names on what the script built ------------
  if (ctx.tier === "interactive" && !page.is404) {
    const p = await newPage(opts);
    const errors = [];
    try {
      p.on("console", (m) => m.type() === "error" && errors.push(`console.error: ${m.text().slice(0, 90)}`));
      p.on("pageerror", (e) => errors.push(`uncaught: ${String(e).slice(0, 90)}`));
      await p.goto(url, { waitUntil: "load" });
      await settle(p);
      // The basic interaction: Tab through the page, then press the first few
      // buttons and tabs that are not going to leave it.
      for (let i = 0; i < 6; i++) await p.keyboard.press("Tab").catch(() => {});
      const targets = await p.$$("button:not([type=submit]):not([disabled]), [role=tab]");
      for (const el of targets.slice(0, 8)) {
        if (await el.isVisible().catch(() => false)) await el.click({ timeout: 1500 }).catch(() => {});
      }
      await p.waitForTimeout(150);
      add("interactive-errors", "No errors while it loads and is used", errors.length ? BLOCK : PASS, errors.length ? `${errors.length} error${errors.length === 1 ? "" : "s"}` : "not one console error or uncaught exception", [...new Set(errors)].map((e) => `${e}; open the browser console on this page, fix what it names, and run the check again`));
      const unnamed = await p.evaluate(() => {
        const out = [];
        for (const el of document.querySelectorAll("button, input:not([type=hidden]), select, [role=tab], [role=slider]")) {
          if (el.closest("[hidden], [aria-hidden='true']")) continue;
          const ids = (el.getAttribute("aria-labelledby") || "").split(/\s+/).filter(Boolean);
          const type = (el.getAttribute("type") || "").toLowerCase();
          const named =
            (el.getAttribute("aria-label") || "").trim() ||
            ids.some((id) => (document.getElementById(id)?.textContent || "").trim()) ||
            [...(el.labels || [])].some((l) => (l.textContent || "").trim()) ||
            (/^(submit|button|reset)$/.test(type) && (el.value || "").trim()) ||
            (el.tagName !== "INPUT" && el.tagName !== "SELECT" && ((el.textContent || "").trim() || [...el.querySelectorAll("img[alt]")].some((i) => i.alt.trim())));
          if (!named) out.push(`${el.tagName.toLowerCase()}${el.getAttribute("role") ? `[role=${el.getAttribute("role")}]` : ""}${el.id ? `#${el.id}` : ""}`);
        }
        return out;
      });
      add("controls-named-live", "Every control the page draws has a name", unnamed.length ? BLOCK : PASS, unnamed.length ? `${unnamed.length} unnamed control${unnamed.length === 1 ? "" : "s"} once the script has run` : "every control, including any the script built, is named", unnamed.slice(0, 8).map((u) => `${u} has no name once the script has run; give it visible text, an aria-label, or a label that points at it`));
    } finally {
      await p.close().catch(() => {});
    }
  }
  return checks;
};

const renderPage = async (browser, page, ctx) => {
  const { mode, tier = "brochure", budget } = ctx;
  // A brochure's phone scroll is capped at 4,500px and warns at nine tenths of
  // that; a showcase or interactive site tells a longer story.
  const maxH = !budget ? MAX_PHONE_HEIGHT : budget.phoneBlock;
  const warnH = !budget ? MAX_PHONE_HEIGHT * 0.9 : budget.phoneWarn;
  const full = page.isHome;
  const widths = full ? WIDTHS : [DESK, PHONE];
  const group = "On screen";
  const checks = [];
  const add = (id, name, status, detail = "", findings = []) => checks.push({ group, id, name, status, detail, findings, page: page.site });
  // The composition checks block on a design's home page and warn elsewhere.
  const soft = (status) => (full ? status : status === BLOCK ? WARN : status);

  const url = `${ORIGIN}${page.site}`;
  const external = [];
  /** A page that sees the folder as a website, at the made-up origin. */
  const newPage = (opts) => localPage(browser, ctx.folder, opts, external);
  const probes = {};
  const plates = {};
  const pinnedPlates = {};
  let sticky = [];
  let photoStyles = [];
  let filledProbe = null;
  let filledPlate = null;
  let voids = { pairs: 0, voids: [] };
  let filledVoids = { pairs: 0, voids: [] };
  const emptySizes = {};
  const filledSizes = {};
  let faces = {};
  let midword = [];
  let drawnFit = [];
  let painted = null;
  let forced = null;
  let buttonProblems = [];
  let reshot = 0;
  // Photographs that still disagree with the page after a second try.
  const misaligned = [];
  const unusable = new Set();
  const points = { tested: 0, matched: 0 };
  const textPlates = [
    { width: DESK, label: "1440px", pinned: false },
    { width: PHONE, label: "390px", pinned: false },
    { width: DESK, label: "1440px", pinned: true },
    { width: PHONE, label: "390px", pinned: true },
  ];
  const selfHosted = [...new Set((ctx.fonts || []).flatMap((f) => f.families))];

  const openAt = async (width) => {
    const page = await newPage({ viewport: { width, height: width === DESK ? 900 : 844 }, deviceScaleFactor: 1 });
    page.on("pageerror", (e) => external.push(`${width}px: a script on the page threw "${String(e).slice(0, 80)}"`));
    await page.goto(url, { waitUntil: "load" });
    await page.emulateMedia({ reducedMotion: "reduce" });
    // A self-hosted face can still be loading at "load", and the layout it
    // forces has still to be painted after that; measure nothing until both
    // have happened, or the probe and the photograph disagree.
    await settle(page);
    return page;
  };

  /** The whole page as one picture, a window at a time (see stitchTiles). */
  const captureFull = async (page) => {
    const { height, inner, width } = await page.evaluate(() => ({ height: document.documentElement.scrollHeight, inner: window.innerHeight, width: window.innerWidth }));
    const tiles = [];
    for (let y = 0; y < height; y += inner) {
      await page.evaluate((top) => window.scrollTo({ top, behavior: "instant" }), Math.min(y, Math.max(0, height - inner)));
      await settle(page);
      // Where the window really is, which is not where it was asked to be if
      // the page is shorter than it was a moment ago.
      const at = await page.evaluate(() => Math.round(window.scrollY));
      tiles.push({ img: decodePng(await page.screenshot({ fullPage: false, type: "png" })), y: at });
    }
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
    await settle(page);
    return stitchTiles(tiles, width, height);
  };

  /**
   * The picture of the page, checked against the page. If the paint and the
   * measurements disagree, take it once more; if they still do, say so rather
   * than hand a wrong picture to the contrast checks, which would blame the
   * design for what the screenshot did.
   */
  const shootPlate = async (page, probe) => {
    let plate = await captureFull(page);
    let seen = alignmentOf(plate, probe);
    if (!seen.aligned) {
      reshot++;
      await settle(page);
      plate = await captureFull(page);
      seen = alignmentOf(plate, probe);
    }
    points.tested += seen.tested;
    points.matched += seen.matched;
    return { plate, misaligned: seen.aligned ? null : seen.why };
  };

  /** The probe and the plate, taken from the same layout or taken again. */
  const photograph = async (page) => {
    let last;
    for (let attempt = 0; attempt < 2; attempt++) {
      await page.evaluate(() => window.scrollTo(0, 0));
      await settle(page);
      const before = await page.evaluate(ANCHORS);
      const probe = await page.evaluate(PROBE);
      await page.evaluate(TAG_PINNED);
      await page.addStyleTag({ content: HIDE_TEXT });
      await settle(page);
      const pinnedPlate = decodePng(await page.screenshot({ fullPage: false, type: "png" }));
      await page.addStyleTag({ content: HIDE_PINNED });
      await settle(page);
      const { plate, misaligned } = await shootPlate(page, probe);
      last = { probe, plate, pinnedPlate, misaligned };
      // Making a glyph transparent moves no box, so if anything has moved
      // between the probe and the picture then the page was still settling
      // and the two do not describe the same layout. Take them again, once.
      const after = await page.evaluate(ANCHORS);
      const moved = before.length !== after.length || before.some((b, i) => Math.abs(b[0] - after[i][0]) > 2 || Math.abs(b[1] - after[i][1]) > 2 || Math.abs(b[2] - after[i][2]) > 2);
      if (!moved) return last;
      if (attempt === 0) {
        reshot++;
        await page.reload({ waitUntil: "load" });
        await page.emulateMedia({ reducedMotion: "reduce" });
        await settle(page);
      }
    }
    return last;
  };

  {
    for (const width of widths) {
      const page = await openAt(width);
      emptySizes[width] = await page.evaluate(SLOT_SIZES);
      if (width === DESK) {
        voids = await page.evaluate(VOIDS, "empty");
        if (selfHosted.length) faces = await page.evaluate(FACES, selfHosted);
        if (full) painted = await page.evaluate(PAINTED);
      }
      if (width === 320) {
        midword = await page.evaluate(MIDWORD);
        drawnFit = await page.evaluate(DRAWN_FIT);
      }
      if (width === PHONE) sticky = await page.evaluate(STICKY_PROBE);
      if (width === DESK || width === PHONE) {
        // Two pictures of the page with every glyph made transparent: one with
        // the fixed and sticky furniture hidden, which is what sits behind the
        // ordinary text, and one of the first screen with it showing, which is
        // what sits behind the words in a call bar. The probe comes out of
        // the same settled layout as the picture, or both are taken again.
        const shot = await photograph(page);
        probes[width] = shot.probe;
        pinnedPlates[width] = shot.pinnedPlate;
        plates[width] = shot.plate;
        if (shot.misaligned) {
          misaligned.push(`${width}px: ${shot.misaligned}`);
          unusable.add(width);
        }
      } else probes[width] = await page.evaluate(PROBE);
      if (width === DESK || probes[width].photoSlots) {
        // Again with a photograph in every slot, which is what the owner does
        // next. At every width, because a page that fits a phone empty is not
        // the page the owner ends up with.
        const p2 = await newPage({ viewport: { width, height: width === DESK ? 900 : 844 }, deviceScaleFactor: 1 });
        await p2.goto(url, { waitUntil: "load" });
        await p2.evaluate(FILL_PHOTOS, PHOTO_URI);
        await settle(p2);
        filledSizes[width] = await p2.evaluate(SLOT_SIZES);
        if (width === DESK) {
          photoStyles = await p2.evaluate(PHOTO_STYLES);
          filledProbe = await p2.evaluate(PROBE);
          filledVoids = await p2.evaluate(VOIDS, "filled");
          await p2.evaluate(TAG_PINNED);
          await p2.addStyleTag({ content: HIDE_TEXT });
          // Fixed furniture would be photographed again in every window of
          // the stitched picture, and its words are not read from this one.
          await p2.addStyleTag({ content: HIDE_PINNED });
          await settle(p2);
          const shot = await shootPlate(p2, filledProbe);
          filledPlate = shot.plate;
          if (shot.misaligned) {
            misaligned.push(`1440px with photos: ${shot.misaligned}`);
            unusable.add("filled");
          }
        }
        await p2.close();
      }
      await page.close();
    }

    // The button ring is the one sample small enough that a few pixels of
    // movement land it inside the button it is measuring, which is how a
    // cold first run reported 1.00:1 and the next fifteen passed. Anything
    // it finds is photographed a second time on a fresh page, and only what
    // survives both is reported.
    //
    // The same second photograph backs up the text contrast below, under the
    // same rule. A finding is matched on who and what it names, never on its
    // ratio, which is the part that moves.
    const key = (s) => s.slice(0, s.indexOf(" is ") + 1);
    const survivors = (first, second) => first.filter((p) => second.some((q) => key(q) === key(p)));
    buttonProblems = unusable.has(DESK) ? [] : buttonFindings(probes[DESK], plates[DESK], { label: "1440px" });
    for (const sp of textPlates) {
      const from = sp.pinned ? pinnedPlates[sp.width] : plates[sp.width];
      sp.found = unusable.has(sp.width) && !sp.pinned ? [] : contrastFindings(probes[sp.width], from, sp);
    }
    for (const width of [DESK, PHONE]) {
      const mine = textPlates.filter((sp) => sp.width === width && sp.found.length);
      const wantButtons = width === DESK && buttonProblems.length > 0;
      if (!mine.length && !wantButtons) continue;
      const again = await openAt(width);
      const shot = await photograph(again);
      await again.close();
      if (shot.misaligned) {
        // A second picture that does not match its page proves nothing
        // either way, so nothing is reported from it.
        misaligned.push(`${width}px, second photograph: ${shot.misaligned}`);
        if (wantButtons) buttonProblems = [];
      } else if (wantButtons) buttonProblems = survivors(buttonProblems, buttonFindings(shot.probe, shot.plate, { label: "1440px" }));
      for (const sp of mine) sp.found = shot.misaligned && !sp.pinned ? [] : survivors(sp.found, contrastFindings(shot.probe, sp.pinned ? shot.pinnedPlate : shot.plate, sp));
    }

    // One render in Windows high contrast. A background painted on an empty
    // element is the usual way to draw a block and forced colours erases it,
    // which on more than one design takes the design's own device with it.
    if (painted) {
      const hc = await newPage({ viewport: { width: DESK, height: 900 }, deviceScaleFactor: 1, forcedColors: "active" });
      await hc.goto(url, { waitUntil: "load" });
      await settle(hc);
      forced = await hc.evaluate(PAINTED);
      await hc.close();
    }
  }

  // -- Contrast ------------------------------------------------------------
  {
    const problems = textPlates.flatMap((sp) => sp.found);
    const n = probes[DESK].texts.length + probes[PHONE].texts.length;
    add("contrast", "Contrast, measured against what is painted behind", problems.length ? BLOCK : PASS, problems.length ? `${problems.length} piece${problems.length === 1 ? "" : "s"} of text below the floor` : `${n} piece${n === 1 ? "" : "s"} of text at two widths, every one above 4.5:1 (3:1 for large)`, problems);
  }
  {
    // Said once and plainly, apart from the contrast checks: a design is never
    // blamed for a photograph that did not match the page it was taken of.
    add(
      "screenshot-alignment",
      "The photographs match the page",
      misaligned.length ? BLOCK : PASS,
      misaligned.length ? `${misaligned.length} photograph${misaligned.length === 1 ? "" : "s"} the checker took did not match the page it measured, even after taking it again` : `every photograph matches the page it was taken of (${points.matched} of ${points.tested} points just inside a box were that box's colour${reshot ? `; ${reshot} taken again` : ""})`,
      misaligned.length ? [...misaligned, "The picture the checker took and the page it measured disagree, so the contrast of what was in them could not be judged; the design is not at fault. Run the checker again. If it keeps happening, report it with this line."] : [],
    );
  }
  {
    const problems = buttonProblems;
    add(
      "contrast-buttons",
      "Buttons stand out from the page",
      problems.length ? BLOCK : PASS,
      problems.length ? `${problems.length} button${problems.length === 1 ? "" : "s"} under 3:1, photographed twice` : `${probes[DESK].buttons.length} button${probes[DESK].buttons.length === 1 ? "" : "s"}, each clear of the page behind it`,
      problems,
    );
  }

  // -- The filled photo state ---------------------------------------------
  {
    if (!photoStyles.length) add("photos", "With a photograph in every slot", SKIP, "this design has no photo slots");
    else {
      const problems = [];
      for (const s of photoStyles) {
        if (!s.objectFit || s.objectFit === "fill") problems.push(`the ${s.slot} slot has no object-fit, so a photo of the wrong shape is stretched`);
        if (!s.aspectRatio && s.overflow !== "hidden") problems.push(`the ${s.slot} slot declares no aspect-ratio and does not clip, so the page moves depending on the photo`);
      }
      const scrim = unusable.has("filled") ? [] : contrastFindings(filledProbe, filledPlate, { label: "1440px with photos" }).filter((f) => !f.includes("undefined"));
      const before = new Set(textPlates[0].found.map((s) => s.replace("1440px: ", "")));
      const onlyWithPhoto = scrim.filter((s) => !before.has(s.replace("1440px with photos: ", "")));
      problems.push(...onlyWithPhoto.map((s) => `${s} (this one only fails once a photograph is in the slot: it needs a scrim)`));
      add("photos", "With a photograph in every slot", problems.length ? BLOCK : PASS, problems.length ? `${problems.length} problem${problems.length === 1 ? "" : "s"} across ${photoStyles.length} slot${photoStyles.length === 1 ? "" : "s"}` : `${photoStyles.length} slot${photoStyles.length === 1 ? "" : "s"}, each cropped, and type over a photo still readable`, problems);
    }
  }

  // -- Measure -------------------------------------------------------------
  {
    const problems = [];
    for (const [width, p] of [[DESK, probes[DESK]], [320, probes[320]]].filter(([, p]) => p)) {
      for (const par of p.paragraphs) {
        if (par.perLine > MEASURE_MAX) problems.push(`${width}px: ${par.sel} runs about ${par.perLine} characters a line ("${par.text}…"); over ${MEASURE_MAX} and the eye loses the next line`);
        else if (width === DESK && par.perLine < MEASURE_HARD_MIN) problems.push(`${width}px: ${par.sel} is about ${par.perLine} characters a line ("${par.text}…"), a column too narrow to read`);
      }
    }
    const narrow = probes[DESK].paragraphs.filter((p) => p.perLine >= MEASURE_HARD_MIN && p.perLine < MEASURE_MIN).map((p) => `1440px: ${p.sel} is about ${p.perLine} characters a line, and 45 to 75 is the comfortable band`);
    // The widest paragraph, printed on every run whether it passes or not. A
    // design that ships at 75 blocks on the owner's first rewritten sentence
    // and a design that ships at 71 does not, and the difference is worth
    // seeing before it is a blocker.
    const widest = probes[DESK].paragraphs.reduce((a, b) => (b.perLine > (a?.perLine ?? 0) ? b : a), null);
    const tight = !problems.length && widest && widest.perLine >= MEASURE_MAX - 3 ? [`1440px: the widest is ${widest.sel} at about ${widest.perLine} characters ("${widest.text}…"), inside the gate with ${MEASURE_MAX - widest.perLine} to spare; one longer sentence blocks it`] : [];
    const wide = widest ? `, the widest ${widest.perLine}` : "";
    add(
      "measure",
      "Line length",
      problems.length ? BLOCK : narrow.length || tight.length ? WARN : PASS,
      problems.length ? `${problems.length} paragraph${problems.length === 1 ? "" : "s"} outside 45 to 75 characters` : narrow.length ? `${narrow.length} short column${narrow.length === 1 ? "" : "s"}${wide}` : `${probes[DESK].paragraphs.length} paragraph${probes[DESK].paragraphs.length === 1 ? "" : "s"}, all between ${MEASURE_MIN} and ${MEASURE_MAX} characters${wide}`,
      [...problems, ...narrow, ...tight],
    );
  }

  // -- Overflow, clipping, overlap ----------------------------------------
  {
    const problems = [];
    for (const width of widths) {
      const p = probes[width];
      if (p.scrollWidth > p.innerWidth + 1) {
        problems.push(`${width}px: the page is ${p.scrollWidth}px wide in a ${p.innerWidth}px window, so it scrolls sideways`);
        for (const o of p.overflowing.slice(0, 4)) problems.push(`${width}px: ${o.sel} reaches ${o.right}px`);
      }
    }
    add("overflow", "Nothing runs off the side", problems.length ? BLOCK : PASS, problems.length ? `sideways scroll at ${[...new Set(problems.map((p) => p.split("px:")[0]))].join(", ")}px` : `no sideways scroll at ${widths.join(", ")}`, problems);
  }
  {
    const problems = [];
    const phones = widths.filter((w) => w !== DESK);
    for (const width of phones) {
      for (const c of probes[width].clipped) problems.push(`${width}px: ${c.sel} cuts ${c.by}px off "${c.text}…"`);
      for (const o of probes[width].overlaps) problems.push(o.same ? `${width}px: the same words are painted twice, one on top of the other, in ${o.a.split(" \"")[0]} and ${o.b.split(" \"")[0]}; a screen reader reads them both` : `${width}px: ${o.a} and ${o.b} sit on top of each other (${o.share}% of the smaller one)`);
    }
    add("clipping", "Nothing clipped, nothing on top of anything", problems.length ? BLOCK : PASS, problems.length ? `${problems.length} at phone widths` : `clean at ${phones.join(" and ")}`, problems);
  }
  {
    const problems = sticky.map((s) => `390px: the ${s.sticky} bar covers ${s.over} once the page is scrolled to ${s.at}px`);
    add("sticky", "A sticky bar never covers the words", problems.length ? BLOCK : PASS, problems.length ? `${problems.length} place${problems.length === 1 ? "" : "s"}` : probes[PHONE].fixed.length ? `${probes[PHONE].fixed.length} fixed or sticky element, and it clears the content everywhere` : "nothing fixed or sticky", problems);
  }
  {
    const h = probes[PHONE].pageHeight;
    const h320 = probes[320] ? probes[320].pageHeight : h;
    const worst = Math.max(h, h320);
    const fPhone = filledSizes[PHONE]?.pageHeight ?? 0;
    const f320 = filledSizes[320]?.pageHeight ?? 0;
    const worstFilled = Math.max(fPhone, f320);
    const findings = [];
    let detail = `${h}px at 390px wide, ${h320}px at 320`;
    if (worstFilled) detail += `; with a photograph in every slot, ${fPhone || "—"}px and ${f320 || "—"}px`;
    let status = worst > maxH ? soft(BLOCK) : worst > warnH ? WARN : PASS;
    if (worst > maxH) {
      detail += full ? `, and ${maxH} is the ceiling: that is a scroll, not a page` : `, and ${maxH} is the home page's ceiling; a menu or a gallery may run longer, so this is worth knowing rather than a blocker`;
    } else if (worstFilled > maxH) {
      // It passes as it ships and blocks the moment the owner does the one
      // thing the design asks of them, so say which slot costs the most.
      // A design is what an owner's page starts from, so one that cannot take
      // their photographs inside the ceiling blocks; an owner's own site
      // warns, and so does any page that is not the front page (a menu or a
      // gallery may run longer), as every length check does.
      status = mode === "design" && full ? BLOCK : WARN;
      const at = f320 >= fPhone ? 320 : PHONE;
      const before = emptySizes[at]?.slots || [];
      const after = filledSizes[at]?.slots || [];
      const costs = after
        .map((s, i) => ({ slot: s.slot, cost: s.height - (before[i]?.height ?? s.height) }))
        .sort((a, b) => b.cost - a.cost);
      detail += `, and ${maxH} is the ceiling: it fits empty and goes over the moment the owner adds photographs${status === BLOCK ? ", so the design ships passing and fails on the owner's first change" : ""}`;
      if (costs.length && costs[0].cost > 0) findings.push(`the ${costs[0].slot} slot costs the most: ${costs[0].cost}px more filled than empty at ${at}px`);
      findings.push(`${worstFilled - maxH}px over filled at ${at}px; shorten a section, or give that slot a shorter shape on a phone`);
    }
    add("height", "Page length on a phone", status, detail, findings);
  }

  {
    const small = (probes[PHONE].smallTargets || []).map((t) => `${t.sel} "${t.text}" is ${t.w} by ${t.h}px at 390px; a finger needs 24 by 24`);
    add("targets", "Links and buttons big enough for a finger", small.length > 3 ? BLOCK : small.length ? WARN : PASS, small.length ? `${small.length} target${small.length === 1 ? "" : "s"} under 24 by 24px` : "every link and button clears 24 by 24px on a phone", small);
  }

  // -- The empty photo state ----------------------------------------------
  if (page.is404) {
    // One sentence and a button, on purpose. The composition measures are
    // for a page of sections, and a short centred headline is not a hole.
    add("stranded", "The empty state is composed", SKIP, "a not-found page is one sentence and a button; composition is not measured on it");
    add("voids", "No column leaves a hole beside it", SKIP, "not measured on the 404 page");
    add("hvoids", "No section leaves a hole beside the words", SKIP, "not measured on the 404 page");
  } else {
  {
    const narrow = probes[DESK].sections.filter((s) => s.ratio < 0.6 && s.inner > 400);
    const problems = narrow
      .filter((s) => !s.centred)
      .map((s) => `1440px: the ${s.id} section uses ${Math.round(s.ratio * 100)}% of its width and leaves the rest blank on one side; with no photograph the layout has to reflow, not strand a column`);
    const centred = narrow
      .filter((s) => s.centred)
      .map((s) => `1440px: the ${s.id} section uses ${Math.round(s.ratio * 100)}% of its width, centred, so it reads as a composition rather than a hole; worth knowing it is narrow`);
    add("stranded", "The empty state is composed", problems.length ? soft(mode === "design" ? BLOCK : WARN) : centred.length ? WARN : PASS, problems.length ? `${problems.length} stranded column${problems.length === 1 ? "" : "s"}` : centred.length ? `${centred.length} narrow but centred section${centred.length === 1 ? "" : "s"}` : `${probes[DESK].sections.length} section${probes[DESK].sections.length === 1 ? "" : "s"}, each one filling its width or centred on purpose`, [...problems, ...centred]);
  }

  // -- A hole beside a short column ---------------------------------------
  {
    const line = (v, label) => `${label}: ${v.sel} sets two columns side by side and the short one stops at ${v.short}px against ${v.tall}px, leaving a ${v.gap}px hole under ${v.shorter}`;
    const seen = new Set();
    const problems = [];
    for (const v of voids.voids) {
      seen.add(v.sel);
      problems.push(line(v, "1440px"));
    }
    for (const v of filledVoids.voids) if (!seen.has(v.sel)) problems.push(line(v, "1440px with photos"));
    const pairs = Math.max(voids.pairs, filledVoids.pairs);
    add(
      "voids",
      "No column leaves a hole beside it",
      problems.length ? WARN : PASS,
      problems.length ? `${problems.length} hole${problems.length === 1 ? "" : "s"} under a short column at 1440` : pairs ? `${pairs} row${pairs === 1 ? "" : "s"} of two columns at 1440, empty and filled, none of them lopsided` : "no two-column row to go wrong",
      problems,
    );
  }

  // -- A hole beside the words --------------------------------------------
  {
    // The same blindness as the two-column test had, on the other axis. Both
    // of the other measures compare boxes, and a full-width rule, border or
    // ground touches the container by definition, so a band whose every line
    // of type stops 456px short of its own edge reports 91 per cent and
    // passes. This one compares where the glyphs and the pictures actually
    // stop with where the container stops.
    const report = [];
    const seen = new Set();
    const look = (list, label) => {
      for (const s of list || []) {
        const span = s.span || s.inner;
        if (span < 400 || !s.inkUsed) continue;
        if (s.inkCentred) continue;
        // A quarter of the measure, and never less than 200px. A third was
        // the first gate and it let the worst section in the library through
        // at 27 per cent; every design that has closed its holes sits under
        // 100px, so the band between is where the hole is.
        const gate = Math.max(200, span / 4);
        const side = s.inkRight >= s.inkLeft ? "right" : "left";
        const gap = Math.max(s.inkRight, s.inkLeft);
        if (gap <= gate) continue;
        const key = `${s.id}|${side}`;
        if (seen.has(key)) continue;
        seen.add(key);
        report.push(
          `${label}: the ${s.id} section leaves ${Math.round(gap)}px of empty ground to the ${side} of everything in it, in a ${span}px measure; the type and the pictures stop at ${s.inkUsed}px wide${s.inkWhat ? ` (the last of them "${s.inkWhat}")` : ""}, and only a rule, a border or a ground reaches the edge`,
        );
      }
    };
    look(probes[DESK].sections, "1440px");
    look(filledProbe?.sections, "1440px with photos");
    const counted = (probes[DESK].sections || []).filter((s) => (s.span || s.inner) >= 400 && s.inkUsed).length;
    add(
      "hvoids",
      "No section leaves a hole beside the words",
      report.length ? WARN : PASS,
      report.length ? `${report.length} section${report.length === 1 ? "" : "s"} with over a quarter of the measure empty on one side` : `${counted} section${counted === 1 ? "" : "s"} measured from the type and the pictures, empty and filled, none of them stranded`,
      report,
    );
  }
  }

  // -- Type drawn as SVG ---------------------------------------------------
  {
    const blocks = probes[DESK].drawnBlocks || [];
    const withText = blocks.filter((b) => b.texts > 0);
    const problems = [];
    const notes = [];
    for (const b of blocks) {
      if (b.role === "img" && !b.aria) problems.push(`${b.sel}${b.drawn ? ` drawing "${b.drawn.slice(0, 30)}"` : ""} is role="img" with no aria-label and no <title>, so a screen reader announces an image and says nothing about it`);
      if (!b.texts) continue;
      if (!b.aria && b.hiddenWrap) problems.push(`${b.sel} draws "${b.drawn.slice(0, 40)}" inside an aria-hidden wrapper with no accessible name anywhere, so those words are on the screen and not on the page`);
      if (b.aria && b.drawn) {
        const flat = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
        if (flat(b.aria) !== flat(b.drawn)) notes.push(`${b.sel} draws "${b.drawn.slice(0, 50)}" and its accessible name reads "${b.aria.slice(0, 50)}"; two copies of the same words drift the moment one is edited`);
      }
    }
    for (const f of drawnFit || []) {
      const out = Math.abs(f.natural - f.declared) / f.declared;
      if (out > 0.08) notes.push(`the drawn line "${f.text}" is set to a textLength of ${f.declared} and measures ${f.natural} in its own face, ${Math.round(out * 100)} per cent out, so the browser is stretching or squeezing every glyph in it; re-measure after editing the words`);
    }
    const drawnTexts = probes[DESK].texts.filter((t) => t.drawn).length;
    add(
      "drawn-text",
      "Type drawn as SVG is named and measured",
      problems.length ? BLOCK : notes.length ? WARN : blocks.length ? PASS : SKIP,
      blocks.length ? (problems.length ? `${problems.length} drawn block${problems.length === 1 ? "" : "s"} with no accessible name` : notes.length ? `${notes.length} drawn line${notes.length === 1 ? "" : "s"} that no longer matches what it says it is` : `${withText.length} drawn block${withText.length === 1 ? "" : "s"} holding ${drawnTexts} line${drawnTexts === 1 ? "" : "s"} of type, each named and each measured for contrast with the rest of the type`) : "no type is drawn as SVG on this page",
      [...problems, ...notes],
    );
  }

  // -- Windows high contrast ----------------------------------------------
  {
    if (!full) add("forced-colours", "It survives Windows high contrast", SKIP, "checked on the home page, where the design's device lives");
    else if (!painted || !forced) add("forced-colours", "It survives Windows high contrast", SKIP, "the forced-colours render did not run");
    else {
      const after = new Map(forced.els.map((e) => [e.i, e]));
      const lost = [];
      for (const e of painted.els) {
        const f = after.get(e.i);
        if (!f) continue;
        if (e.text || e.border) continue;
        if (e.bg === painted.canvas || !/rgba?\(/.test(e.bg) || /, 0\)$/.test(e.bg)) continue;
        if (e.area < 600) continue;
        if (f.bg === forced.canvas || /, 0\)$/.test(f.bg)) lost.push(`${e.sel} is drawn with a background and nothing else, so in Windows high contrast it disappears; draw it as a border, an SVG or a character instead`);
      }
      const unlucky = [...new Set(lost)].slice(0, 6);
      add(
        "forced-colours",
        "It survives Windows high contrast",
        unlucky.length ? WARN : PASS,
        unlucky.length ? `${unlucky.length} painted block${unlucky.length === 1 ? " vanishes" : "s vanish"} when colours are forced` : "nothing drawn only with a background colour disappears when colours are forced",
        unlucky,
      );
    }
  }

  // -- A heading against the headings under it -----------------------------
  {
    const seen = new Set();
    const problems = [];
    for (const h of probes[DESK].hierarchy || []) {
      const key = `${h.section}|${h.h3}`;
      if (seen.has(key)) continue;
      seen.add(key);
      problems.push(
        h.same
          ? `1440px: in ${h.section} the h2 "${h.h2}" and the h3 "${h.h3}" are the same size, weight, case and colour, so the page has one level where the markup has two`
          : `1440px: in ${h.section} the h3 "${h.h3}" renders at ${h.size3}px, larger than its own h2 "${h.h2}" at ${h.size2}px`,
      );
    }
    add("heading-rank", "A heading outranks the headings under it", problems.length ? WARN : PASS, problems.length ? `${problems.length} h3 at or above its own h2` : "every h2 reads as a level above the h3s in its section", problems);
  }

  // -- A word broken in the middle -----------------------------------------
  {
    const problems = (midword || []).map((m) => `320px: "${m.word}" in ${m.sel} breaks in the middle of the word onto the next line; overflow-wrap allows it, and a reader reads it as two words`);
    if (!full) add("midword", "No word breaks in the middle", SKIP, "the 320px walk runs on the home page");
    else add("midword", "No word breaks in the middle", problems.length ? WARN : PASS, problems.length ? `${problems.length} word${problems.length === 1 ? "" : "s"} broken mid-word at 320px` : "no word is broken in the middle at 320", problems);
  }

  // -- Heading size against body size -------------------------------------
  {
    const by = new Map();
    let counted = 0;
    for (const width of widths) {
      const p = probes[width];
      if (!p?.headings) continue;
      counted = Math.max(counted, p.headings.length);
      for (const h of p.headings) {
        if (h.size >= p.bodySize) continue;
        const key = `${h.sel}|${h.text}`;
        const e = by.get(key) || { tag: h.tag, text: h.text, sel: h.sel, smallest: h.size, body: p.bodySize, widths: [] };
        e.widths.push(width);
        if (h.size < e.smallest) {
          e.smallest = h.size;
          e.body = p.bodySize;
        }
        by.set(key, e);
      }
    }
    const problems = [...by.values()].map((e) => `${e.tag} "${e.text}" in ${e.sel} renders at ${e.smallest}px against ${e.body}px body text, at ${e.widths.join(", ")}px; a heading smaller than the words under it is not read as a heading`);
    add("heading-size", "Headings are bigger than the body text", problems.length ? WARN : PASS, problems.length ? `${problems.length} heading${problems.length === 1 ? "" : "s"} under the body size` : `${counted} h2 and h3 heading${counted === 1 ? "" : "s"}, each one at least the body size at ${widths.length === 3 ? "all three widths" : "both widths"}`, problems);
  }

  // -- Images lazy-loaded in the first screen ------------------------------
  {
    const problems = [];
    for (const width of widths) {
      const p = probes[width];
      for (const img of p.lazyImages || []) if (img.top < p.viewportHeight) problems.push(`${width}px: ${img.sel} (${img.src}) is loading="lazy" and sits at ${img.top}px, inside the first screen; the browser waits to fetch a picture that is already on screen, so take the attribute off this one`);
    }
    const n = Math.max(...widths.map((w) => (probes[w].lazyImages || []).length), 0);
    if (n) add("lazy-first-screen", "Nothing in the first screen is lazy", problems.length ? WARN : PASS, problems.length ? `${problems.length} lazy image${problems.length === 1 ? "" : "s"} in the first screen` : `${n} lazy image${n === 1 ? "" : "s"}, all below the first screen`, problems);
  }

  // -- The primary action --------------------------------------------------
  {
    const p = probes[PHONE];
    const acts = p.actions.filter((a) => a.kind !== "sms");
    const sms = p.actions.filter((a) => a.kind === "sms" && !a.paired);
    const early = acts.filter((a) => a.top < FIRST_SCREEN);
    const late = acts.filter((a) => a.bottom > p.pageHeight * 0.8);
    const problems = [];
    if (!acts.length) problems.push("there is nothing on the page to call, email or book");
    else if (full) {
      // The top-and-foot rule is the home page's: a sub-page carries the
      // header and footer, and the 404 is one sentence and a button.
      if (!early.length) problems.push(`nothing to act on in the first ${FIRST_SCREEN}px on a phone; the first is at ${Math.min(...acts.map((a) => a.top))}px`);
      if (!late.length) problems.push("nothing to act on at the foot of the page, where a reader who got that far is ready");
    }
    add("primary-action", full ? "Something to do, at the top and at the end" : "Something to do", problems.length ? soft(BLOCK) : PASS, problems.length ? problems[0] : full ? `${acts.length} way${acts.length === 1 ? "" : "s"} to act, ${early.length} in the first screen` : `${acts.length} way${acts.length === 1 ? "" : "s"} to act`, problems);
    if (sms.length) {
      const phones = p.actions.filter((a) => a.kind === "phone").length;
      add("sms-links", "Text-message links have a phone link beside them", phones ? WARN : BLOCK, `${sms.length} sms: link${sms.length === 1 ? "" : "s"}; an sms: link does nothing on a desktop${phones ? ", and no tel: link for the same number sits beside it" : ", and there is no tel: link on the page for the same number"}`, sms.map((a) => `${a.sel} "${a.text}" is sms:, so a visitor on a laptop cannot use it; give the number a tel: link and keep sms: as a second choice`));
    }
  }

  // -- Keyboard focus ------------------------------------------------------
  {
    // Someone moving with the Tab key has to see where they are. The page is
    // walked once at phone width, each focusable element focused the way a
    // keyboard focuses it, and its painted state compared with the state
    // before. A ring that is drawn but is the colour of the band behind it
    // fails here too, because the ring is measured against that band.
    const problems = [];
    let counted = 0;
    const p = await openAt(PHONE);
    try {
      const found = await p.evaluate(FOCUS_WALK);
      for (const f of found) {
        if (f.before.size === "0x0" && f.after.size === "0x0") continue;
        counted++;
        const what = f.text ? `${f.sel} "${f.text}"` : f.sel;
        const moved = f.before.size !== f.after.size;
        const changed = ["outlineStyle", "outlineWidth", "outlineColor", "borderWidth", "borderStyle", "borderColor", "background", "shadow", "decoration"].filter((k) => f.before[k] !== f.after[k]);
        if (!changed.length && !moved) {
          problems.push(`${what} shows nothing when it takes focus; give it a focus style, an outline or a border in a colour that stands out from the band it sits on, so a reader using the Tab key can see where they are`);
          continue;
        }
        const ring = changed.includes("outlineColor") && f.after.outlineStyle !== "none" && parseFloat(f.after.outlineWidth) > 0 ? f.after.outlineColor : changed.includes("borderColor") ? f.after.borderColor : null;
        if (!ring) continue;
        const rgb = (v) => {
          const m = /rgba?\(([^)]+)\)/.exec(v || "");
          return m ? m[1].split(/[\s,/]+/).filter(Boolean).map(Number).slice(0, 3) : null;
        };
        const [ringRgb, bandRgb] = [rgb(ring), rgb(f.band)];
        if (!ringRgb || !bandRgb) continue;
        const ratio = contrast(ringRgb, bandRgb);
        if (ratio + 0.05 < 3) problems.push(`${what} takes focus but its ${changed.includes("outlineColor") ? "outline" : "border"} is ${ratio.toFixed(2)}:1 against the ${hex(bandRgb)} band behind it, and a focus ring needs 3:1; give it a ring colour that stands out on that band`);
      }
    } finally {
      await p.close().catch(() => {});
    }
    add("focus", "Keyboard focus is visible", problems.length ? WARN : PASS, problems.length ? `${problems.length} of ${counted} focusable element${counted === 1 ? "" : "s"} without a visible focus indicator` : `${counted} focusable element${counted === 1 ? "" : "s"}, each one visibly different when it takes focus`, problems);
  }

  if (tier !== "brochure") checks.push(...(await tierRender(newPage, page, ctx)));

  // -- Live requests -------------------------------------------------------
  {
    const uniq = [...new Set(external)];
    add("live-requests", "The rendered page asks the internet for nothing", uniq.length ? BLOCK : PASS, uniq.length ? `${uniq.length} request${uniq.length === 1 ? "" : "s"} or page error` : "not one request left the folder", uniq);
  }

  return {
    checks,
    faces,
    meta: {
      browser: true,
      bodyFont: probes[DESK].bodyFont,
      bodyStack: probes[DESK].bodyStack,
      heightPhone: probes[PHONE].pageHeight,
      heightDesktop: probes[DESK].pageHeight,
      heightPhoneFilled: filledSizes[PHONE]?.pageHeight ?? null,
      height320Filled: filledSizes[320]?.pageHeight ?? null,
      voids: voids.voids.length + filledVoids.voids.filter((v) => !voids.voids.some((e) => e.sel === v.sel)).length,
      sections: probes[DESK].sections.length,
      narrowSections: probes[DESK].sections.filter((x) => x.ratio < 0.6).map((x) => `${x.id} ${Math.round(x.ratio * 100)}%${x.centred ? " centred" : ""}`),
      photoSlots: probes[DESK].photoSlots,
      worstMeasure: Math.max(0, ...probes[DESK].paragraphs.map((p) => p.perLine)),
      reshot,
      drawnText: probes[DESK].texts.filter((t) => t.drawn).length,
      horizontalVoids: (probes[DESK].sections || []).filter((s) => (s.span || s.inner) >= 400 && s.inkUsed && !s.inkCentred && Math.max(s.inkRight, s.inkLeft) > Math.max(200, (s.span || s.inner) / 4)).length,
      inkGaps: (probes[DESK].sections || []).map((s) => `${s.id} ${Math.max(s.inkRight, s.inkLeft)} of ${s.span || s.inner}${s.inkCentred ? " centred" : ""}`),
    },
  };
};
