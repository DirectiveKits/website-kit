#!/usr/bin/env node
// The checker's own test: run it on the two fixtures under tools/fixtures/
// and assert what it says. The good site has to come out SITE READY; the bad
// site has to trip every blocker the multi-page work added, at least once.
//
//   node tools/check.test.mjs            or: npm test
//
// Exit code 1 on any failed assertion, with one line per failure.

import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { locationIn, stripped } from "./strip-exif.mjs";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, "..");

const run = (folder, extra = []) => {
  const r = spawnSync(process.execPath, [path.join(HERE, "check.mjs"), folder, "--json", ...extra], { cwd: ROOT, encoding: "utf8", maxBuffer: 64 * 1024 * 1024 });
  const text = r.stdout.trim();
  try {
    return { code: r.status, out: JSON.parse(text) };
  } catch {
    throw new Error(`${folder}: the checker did not print JSON (exit ${r.status}).\n${r.stderr}\n${text.slice(0, 800)}`);
  }
};

const failures = [];
const ok = (cond, what) => {
  if (!cond) failures.push(what);
};
const find = (out, id, page) => out.checks.find((c) => c.id === id && (page === undefined || c.page === page));
const status = (out, id, page) => find(out, id, page)?.status ?? "(absent)";
const expect = (out, id, page, want, why = "") => {
  const got = status(out, id, page);
  ok(got === want, `${out.folder} ${page ?? "site"} ${id}: expected ${want}, got ${got}${why ? ` (${why})` : ""}`);
};

// -- The good site ---------------------------------------------------------
const good = run(path.join(HERE, "fixtures", "good-site"));
const g = good.out;
ok(good.code === 0, `good-site: exit code ${good.code}, expected 0`);
ok(g.ready === true && g.blockers === 0, `good-site: ${g.blockers} blockers: ${g.checks.filter((c) => c.status === "block").map((c) => `${c.page ?? "site"} ${c.id}: ${c.detail}`).join("; ")}`);
ok(g.pages.map((p) => p.site).join(",") === "/,/about/,/menu/,/404.html", `good-site: pages walked in the wrong order or number: ${g.pages.map((p) => p.site).join(",")}`);
for (const page of ["/", "/about/", "/menu/", "/404.html"]) {
  expect(g, "shell", page, "pass");
  expect(g, "skip-link", page, "pass");
  expect(g, "href", page, "pass");
  expect(g, "aria-current", page, "pass");
  expect(g, "h1", page, "pass");
}
expect(g, "section-count", "/", "pass");
ok(!find(g, "section-count", "/about/"), "good-site: the section-count rule ran on a sub-page");
ok(!find(g, "map", "/menu/"), "good-site: the map-link warning ran on a sub-page");
expect(g, "canonical", "/about/", "pass");
expect(g, "canonical", "/404.html", "skip");
expect(g, "not-found-links", "/404.html", "pass", "root-relative links on the 404");
expect(g, "not-found", null, "pass");
expect(g, "redirects", null, "pass");
expect(g, "folder-urls", null, "pass");
expect(g, "unique-head", null, "pass");
expect(g, "reachable", null, "pass");
expect(g, "sitemap", null, "pass");
expect(g, "local-business", null, "pass");
expect(g, "chrome-drift", null, "pass");
expect(g, "nav-count", null, "pass");
expect(g, "similar-pages", null, "pass");
expect(g, "place-names", "/", "pass");
expect(g, "image-names", "/", "pass");
for (const page of ["/", "/about/", "/menu/"]) expect(g, "og-image", page, "pass", "a drawn card, at its full address, on every page that can be shared");
expect(g, "og-image", "/404.html", "skip");
expect(g, "card-words", null, "pass", "the card carries the h1 it was drawn from, and the page still says it");
for (const page of ["/", "/about/", "/menu/", "/404.html"]) expect(g, "home-screen", page, "pass", "apple-touch-icon and theme-color");
expect(g, "nav-pdf", "/", "pass");
if (g.meta?.browser) {
  expect(g, "contrast", "/", "pass");
  expect(g, "contrast", "/menu/", "pass");
  expect(g, "overflow", "/404.html", "pass");
  expect(g, "lazy-first-screen", "/", "pass", "the lazy image is below the first screen");
  expect(g, "primary-action", "/", "pass");
  expect(g, "stranded", "/404.html", "skip");
  expect(g, "subset", null, "skip", "no self-hosted font in the fixture");
  ok(!find(g, "midword", "/404.html") || status(g, "midword", "/404.html") === "skip", "good-site: the 320 walk ran on the 404");
  ok(g.meta.pagesRendered === 4, `good-site: ${g.meta.pagesRendered} pages rendered, expected 4`);
} else if (process.env.CI || process.env.GITHUB_ACTIONS) {
  ok(false, "browser checks did not run. CI installs Chromium and these assertions have to run; a laptop without one still skips them");
} else console.log("  (no browser here, so the rendered assertions were skipped)");

// -- The bad site ----------------------------------------------------------
const bad = run(path.join(HERE, "fixtures", "bad-site"));
const b = bad.out;
ok(bad.code === 1, `bad-site: exit code ${bad.code}, expected 1`);
ok(b.ready === false, "bad-site: reported ready");
expect(b, "folder-urls", null, "block", "contact.html");
expect(b, "href", "/", "block", "about without its slash, http:// link");
expect(b, "href", "/about/", "block", "bare #services on a sub-page, ../#nothing");
expect(b, "href", "/menu/", "block", "../Styles.CSS against styles.css on disk: a host serves case-sensitively, this laptop does not");
expect(b, "canonical", "/", "block", "canonical without a trailing slash");
expect(b, "unique-head", null, "block", "home and about share a title and description");
expect(b, "skip-link", "/about/", "block");
expect(b, "aria-current", "/about/", "block", "two aria-current=page");
expect(b, "h1", "/menu/", "block", "no h1");
expect(b, "reachable", null, "block", "hidden/ is linked from nowhere");
expect(b, "sitemap", null, "block", "priority, changefreq, /menu without slash, 404.html listed, about missing");
expect(b, "local-business", null, "block", "two business blocks");
expect(b, "place-names", "/", "warn", "ten suburbs in a row: a warning now, not a blocker, because the same shape is opening days, brands and a real service area — see true-site");
expect(b, "nav-pdf", "/", "block", "menu.pdf in the nav");
expect(b, "og-image", "/", "block", "og:image points at an SVG, which no platform draws");
expect(b, "og-image", "/about/", "block", "the page knows its own address and has no og:image");
expect(b, "og-image", "/menu/", "warn", "no address yet, and no card drawn either");
expect(b, "home-screen", "/", "warn", "no apple-touch-icon and no theme-color");
expect(b, "card-words", null, "skip", "no card drawn by the kit in that folder");
expect(b, "redirects", null, "block", "a line without a status code");
expect(b, "not-found", null, "block", "meta refresh on the 404");
expect(b, "chrome-drift", null, "warn");
expect(b, "nav-count", null, "warn", "six items");
expect(b, "similar-pages", null, "warn", "menu/ and hidden/ share their copy");
expect(b, "image-names", "/", "warn", "IMG_1234 with alt IMG_1234");
if (b.meta?.browser) expect(b, "lazy-first-screen", "/", "warn", "a lazy image in the hero");

// A few messages the owner reads: the fix has to be in them.
const msg = (id, page) => `${find(b, id, page)?.detail ?? ""} ${(find(b, id, page)?.findings ?? []).join(" ")}`;
ok(/contact\/index\.html/.test(msg("folder-urls", null)), "bad-site: the folder-urls message does not say where to move the file");
ok(/about\//.test(msg("href", "/")), "bad-site: the link message does not say to add the slash");
ok(/\.\.\/#services/.test(msg("href", "/about/")), "bad-site: the dead-fragment message does not say ../#services");
ok(/second premises/.test(msg("local-business", null)), "bad-site: the LocalBusiness message does not say what was looked for in the brief");
ok(/301/.test(msg("redirects", null)), "bad-site: the _redirects message does not name a status code");
ok(/social-card\.mjs/.test(msg("og-image", "/about/")), "bad-site: the missing-card message does not say what draws one");
ok(/PNG or a JPEG/.test(msg("og-image", "/")), "bad-site: the SVG message does not say what a card has to be");

// -- The true site ---------------------------------------------------------
// The negative control. Every sentence in it is copy a real cafe would write,
// including the shapes the heuristic rules look for: a run of days, a run of
// suburbs it really delivers to, a run of coffee roasters, a run of the owners'
// own qualifications, a real phone number with 555 in it, a labelled field with
// a placeholder, and the two headings AGENTS.md itself recommends. A rule that
// blocks any of this is blocking the owner's own true words, and the owner has
// no override: review, update and deploy all refuse on a blocker.
const tru = run(path.join(HERE, "fixtures", "true-site"));
const t = tru.out;
ok(tru.code === 0, `true-site: exit code ${tru.code}, expected 0`);
ok(t.ready === true && t.blockers === 0, `true-site: ${t.blockers} blockers: ${t.checks.filter((c) => c.status === "block").map((c) => `${c.page ?? "site"} ${c.id}: ${c.detail}`).join("; ")}`);
expect(t, "place-names", "/", "pass", "a run of days, a run of roasters, and a true delivery area");
expect(t, "leftovers", null, "pass", "(02) 9555-1234 is a real number and placeholder is a real attribute");
expect(t, "banned-headings", "/", "pass", "How we work and What clients say are what AGENTS.md recommends");
expect(t, "chrome-drift", null, "pass");
expect(t, "og-image", "/", "pass", "the card is drawn from this site's own words and tokens");
expect(t, "similar-pages", null, "pass");
for (const page of ["/", "/about/", "/menu/", "/404.html"]) expect(t, "href", page, "pass");

// -- The location a camera writes into a photograph ------------------------
// Two halves, tested separately: the reader that says a picture carries a GPS
// block, and the stripper that takes it out. The fixtures hold no photographs,
// so the JPEG is built here: SOI, a JFIF segment, an Exif segment whose IFD0
// carries tag 0x8825 (the GPS pointer), then a minimal scan.
{
  const tiff = () => {
    const b = Buffer.alloc(78);
    b.write("II", 0, "latin1");
    b.writeUInt16LE(42, 2);
    b.writeUInt32LE(8, 4);
    b.writeUInt16LE(2, 8);
    b.writeUInt16LE(0x010f, 10); b.writeUInt16LE(2, 12); b.writeUInt32LE(6, 14); b.writeUInt32LE(46, 18);
    b.writeUInt16LE(0x8825, 22); b.writeUInt16LE(4, 24); b.writeUInt32LE(1, 26); b.writeUInt32LE(60, 30);
    b.write("Apple\0", 46, "latin1");
    return b;
  };
  const segment = (marker, payload) => {
    const head = Buffer.alloc(4);
    head[0] = 0xff;
    head[1] = marker;
    head.writeUInt16BE(payload.length + 2, 2);
    return Buffer.concat([head, payload]);
  };
  const jfif = segment(0xe0, Buffer.from("JFIF\0\x01\x02\x00\x00\x01\x00\x01\x00\x00", "latin1"));
  const exif = segment(0xe1, Buffer.concat([Buffer.from("Exif\0\0", "latin1"), tiff()]));
  const scan = Buffer.from([0xff, 0xda, 0x00, 0x08, 0x01, 0x01, 0x00, 0x00, 0x3f, 0x00, 0x12, 0x34, 0xff, 0xd9]);
  const located = Buffer.concat([Buffer.from([0xff, 0xd8]), jfif, exif, scan]);
  const clean = Buffer.concat([Buffer.from([0xff, 0xd8]), jfif, scan]);

  ok(locationIn(located) === "Exif GPS", `strip-exif: locationIn did not see the GPS block, it said ${locationIn(located)}`);
  ok(locationIn(clean) === null, "strip-exif: locationIn saw a location in a photograph that has none");
  const out = stripped(located);
  ok(out !== null && out.gone.join() === "Exif, GPS included", `strip-exif: nothing was taken out, or the wrong thing: ${out && out.gone.join()}`);
  ok(out && Buffer.compare(out.buf, clean) === 0, "strip-exif: the stripped photograph is not byte for byte the one without the Exif segment");
  ok(out && locationIn(out.buf) === null, "strip-exif: a location survived the strip");
  ok(stripped(clean) === null, "strip-exif: it claimed to change a photograph that was already clean");

  // And the checker's own wiring: a warning, never a blocker, so the owner is
  // never left unable to publish a photograph of their own shopfront.
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "kit-photo-"));
  fs.cpSync(path.join(HERE, "fixtures", "good-site"), tmp, { recursive: true });
  fs.writeFileSync(path.join(tmp, "images", "van-outside-shop.jpg"), located);
  const geo = run(tmp, ["--no-browser"]);
  expect(geo.out, "photo-location", null, "warn", "a photograph carrying the coordinates the camera wrote");
  ok(geo.out.ready === true && geo.code === 0, `photo-location: it blocked the site (${geo.out.blockers} blockers), and it must only warn`);
  ok(/strip-exif/.test(geo.out.checks.find((c) => c.id === "photo-location")?.findings?.[0] ?? ""), "photo-location: the message does not say how to take it out");
  fs.rmSync(tmp, { recursive: true, force: true });
}

// -- Mode from the Build line ---------------------------------------------
const help = spawnSync(process.execPath, [path.join(HERE, "check.mjs"), "--help"], { cwd: ROOT, encoding: "utf8" });
ok(/dist\//.test(help.stdout), "the usage text does not mention dist/");

if (failures.length) {
  console.log(`\n${failures.length} assertion${failures.length === 1 ? "" : "s"} failed:`);
  for (const f of failures) console.log(`  - ${f}`);
  process.exit(1);
}
console.log(`\nchecker tests: good-site SITE READY (${g.checks.length} checks, ${g.warnings} warnings), bad-site ${b.blockers} blockers and ${b.warnings} warnings, every expected id and status seen${g.meta?.renderMs ? `; browser ${g.meta.renderMs} ms for ${g.meta.pagesRendered} pages` : ""}`);
