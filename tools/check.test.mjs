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
import { fixList, fastLoops, neverPublishValues, readProgress, sameWords, theseAreOursValues, withoutCssComments, withoutHtmlComments } from "./check.mjs";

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

const runDesign = (folder, extra = []) => {
  const r = spawnSync(process.execPath, [path.join(HERE, "check.mjs"), "--design", folder, "--json", ...extra], { cwd: ROOT, encoding: "utf8", maxBuffer: 64 * 1024 * 1024 });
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
expect(g, "robots", null, "pass", "the Sitemap: line points at this site's own sitemap");
for (const page of ["/", "/about/", "/menu/", "/404.html"]) expect(g, "focus", page, "pass", "a visible focus indicator on every link and button");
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

// -- Sample details left behind, and the ones that are really the owner's ---
// The checker reads content/brief.md and content/these-are-ours.local.md from
// the kit root it sits in, so these runs happen in a throwaway copy of the
// engine with a brief of its own. The real content/ is never written to.
{
  const kit = fs.mkdtempSync(path.join(os.tmpdir(), "kit-samples-"));
  fs.cpSync(HERE, path.join(kit, "tools"), { recursive: true, filter: (src) => !src.includes(`${path.sep}fixtures${path.sep}`) && !src.endsWith("fixtures") });
  fs.mkdirSync(path.join(kit, "templates", "bold-trade"), { recursive: true });
  fs.copyFileSync(path.join(ROOT, "templates", "bold-trade", "README.md"), path.join(kit, "templates", "bold-trade", "README.md"));
  fs.mkdirSync(path.join(kit, "content"));
  fs.writeFileSync(path.join(kit, "content", "brief.md"), "# Brief\n\n## Decisions\n\n- Template: bold-trade\n");
  fs.writeFileSync(path.join(kit, "PROGRESS.md"), fs.readFileSync(path.join(ROOT, "PROGRESS.md")));
  const site = path.join(kit, "site");
  const ours = path.join(kit, "content", "these-are-ours.local.md");
  const HOURS = "7am to 7pm, seven days. Emergencies any hour.";
  const runIn = () => {
    const r = spawnSync(process.execPath, [path.join(kit, "tools", "check.mjs"), site, "--json", "--no-browser"], { cwd: kit, encoding: "utf8", maxBuffer: 64 * 1024 * 1024 });
    return JSON.parse(r.stdout.trim()).checks.find((c) => c.id === "replace-these");
  };
  const fresh = () => {
    fs.rmSync(site, { recursive: true, force: true });
    fs.rmSync(ours, { force: true });
    fs.cpSync(path.join(HERE, "fixtures", "good-site"), site, { recursive: true });
  };
  const put = (rel, edit) => {
    const f = path.join(site, rel);
    fs.writeFileSync(f, edit(fs.readFileSync(f, "utf8")));
  };
  const hours = () => put("index.html", (h) => h.replace("</footer>", `<p>${HOURS}</p></footer>`));
  const say = (what, c, want) => ok(c?.status === want, `sample details, ${what}: expected ${want}, got ${c?.status} (${c?.detail})`);
  const hit = (c, word) => (c?.findings ?? []).some((f) => f.includes(word));

  fresh();
  say("a site with none of them", runIn(), "pass");

  // The distinctive ones still block, in the copy and in an attribute.
  for (const [what, text] of [["business name", "Northside Plumbing"], ["phone", "0400 000 001"], ["email", "dave@northsideplumbing.example"]]) {
    fresh();
    put("index.html", (h) => h.replace("</footer>", `<p>${text}</p></footer>`));
    const c = runIn();
    say(`${what} in visible copy`, c, "block");
    ok(hit(c, text), `sample details, ${what}: the finding does not name it`);
  }
  fresh();
  put("index.html", (h) => h.replace("<html", '<html data-x="Northside Plumbing"'));
  say("a name in an attribute", runIn(), "block");

  // Comments are not the page.
  fresh();
  put("styles.css", (css) => `/* Northside Plumbing: Lena, Marco, The Corner Grind. 0400 000 001 */\n${css}`);
  put("index.html", (h) => h.replace("<body", "<!-- Northside Plumbing, dave@northsideplumbing.example -->\n<body"));
  say("names only in a CSS comment and an HTML comment", runIn(), "pass");
  fresh();
  put("styles.css", (css) => `/* Northside Plumbing */\n${css}`);
  put("index.html", (h) => h.replace("</footer>", "<p>Northside Plumbing</p></footer>"));
  say("the same name in a comment and in the copy", runIn(), "block");
  fresh();
  put("styles.css", (css) => `${css}\n.x::after { content: "Northside Plumbing"; }\n`);
  say("a name in a CSS content string", runIn(), "block");
  fresh();
  put("styles.css", (css) => `${css}\n/* never closed, Northside Plumbing`);
  say("a name after a comment that never closes", runIn(), "block");

  // True hours that happen to equal the sample's: blocked until confirmed.
  fresh();
  hours();
  let c = runIn();
  say("true hours equal to the sample's", c, "block");
  ok(/these-are-ours\.local\.md/.test(c?.detail ?? ""), "sample details: the message does not say where to confirm a value that is true");
  ok(hit(c, HOURS), "sample details: the finding does not give the hours to copy");
  fs.writeFileSync(ours, `# Ours\n\n- \`${HOURS}\` — real hours, checked with Dave\n`);
  c = runIn();
  say("the same hours once confirmed", c, "pass");
  ok(c.detail.includes("confirmed as yours") && c.detail.includes(HOURS), `sample details: a confirmed value was passed without being named (${c.detail})`);
  fs.writeFileSync(ours, `- 7AM to 7PM seven days Emergencies any hour\n`);
  say("the same hours typed in capitals, no stops", runIn(), "pass");
  fs.writeFileSync(ours, `- 7am to 7pm\n`);
  say("only the start of the sample listed", runIn(), "block");

  // Confirming one value forgives nothing else.
  fs.writeFileSync(ours, `- ${HOURS}\n`);
  put("index.html", (h) => h.replace("</footer>", "<p>0400 000 001</p></footer>"));
  c = runIn();
  say("hours confirmed, a sample phone still there", c, "block");
  ok(hit(c, "0400 000 001") && !hit(c, "7am to 7pm"), `sample details: the wrong values were named (${(c?.findings ?? []).join(" | ")})`);
  fs.rmSync(ours);

  // The owner's project can start from a showcase as well as a brochure.
  fresh();
  fs.mkdirSync(path.join(kit, "showcases", "example-studio"), { recursive: true });
  fs.writeFileSync(path.join(kit, "showcases", "example-studio", "README.md"), "## Replace these\n\n| Sample | Change |\n|---|---|\n| Raven Audio | Business name |\n| Example Studio | Studio name |\n");
  fs.writeFileSync(path.join(kit, "content", "brief.md"), "## Decisions\n\nTemplate: example-studio\n");
  put("index.html", (h) => h.replace("</footer>", "<p>Raven Audio</p></footer>"));
  say("the showcase's sample business", runIn(), "block");
  put("index.html", (h) => h.replace("Raven Audio", "Custom Studio"));
  say("the owner's business instead of the showcase's", runIn(), "pass");
  fs.rmSync(path.join(kit, "content", "brief.md"));
  const config = path.join(site, "site.json");
  fs.writeFileSync(config, '{"tier":"interactive","template":"example-studio"}');
  say("the Studio source name alone, before a brief", runIn(), "pass");
  fs.writeFileSync(path.join(site, "app.js"), 'const downloadLabel = "Raven Audio";\n');
  say("a sample in an imported calculator's script, before a brief", runIn(), "block");
  fs.writeFileSync(path.join(site, "app.js"), 'const downloadLabel = "My shop";\n');
  fs.writeFileSync(config, '{"template":"example-studio","brand":"Raven Audio"}');
  say("a sample in an ordinary JSON field", runIn(), "block");
  for (const template of ["../templates/bold-trade", "../content", "unknown-folder", ["example-studio"]]) {
    fs.writeFileSync(config, JSON.stringify({ template }));
    say("a missing or invalid Studio design", runIn(), "block");
  }
  fs.rmSync(kit, { recursive: true, force: true });
}

// -- The helpers behind it -------------------------------------------------
{
  const list = theseAreOursValues(["# Ours", "", "Some prose with - a dash", "- 7am to 7pm, seven days.", "* `Monday to Friday` — checked", "  - Open 7am – 7pm  # the en dash is the time", "- ab", "- <!-- note -->", "-", "1. numbered"].join("\n"));
  ok(JSON.stringify(list) === JSON.stringify(["7am to 7pm, seven days.", "Monday to Friday", "Open 7am – 7pm"]), `theseAreOursValues: got ${JSON.stringify(list)}`);
  ok(theseAreOursValues("").length === 0 && theseAreOursValues(undefined).length === 0, "theseAreOursValues: an empty file gave values");
  ok(theseAreOursValues("- a\r\n- Ten past\r\n").join() === "Ten past", "theseAreOursValues: CRLF or the three-character floor");
  ok(neverPublishValues("- ab\n- abcd").join() === "abcd", "neverPublishValues: its four-character floor moved");
  ok(sameWords("7AM  to 7pm,\n seven days. ") === sameWords("7am to 7pm, seven days") && sameWords("Maude&rsquo;s") === sameWords("Maude’s"), "sameWords: case, spacing, stops or entities");
  ok(sameWords("Northside Plumbing") !== sameWords("Northside Plumbing Co"), "sameWords: a longer name matched a shorter one");
  ok(withoutCssComments("/* a */x{}/* b */") === " x{} ", "withoutCssComments: plain comments");
  ok(withoutCssComments('a{content:"/* Lena */";b:url(x/*y*/.png)}') === 'a{content:"/* Lena */";b:url(x/*y*/.png)}', "withoutCssComments: a string or an address was taken for a comment");
  ok(withoutCssComments("a{} /* Lena").includes("Lena"), "withoutCssComments: an unclosed comment hid what followed");
  ok(!withoutCssComments("a/* Lena */b").includes("Lena") && withoutCssComments("a/* Lena */b") === "a b", "withoutCssComments: the comment stayed, or the words ran together");
  ok(withoutHtmlComments("a<!-- Lena -->b") === "a b", "withoutHtmlComments: plain comment");
  ok(withoutHtmlComments('<img alt="<!-- Lena -->">').includes("Lena") && withoutHtmlComments("<script>x='<!-- Lena -->'</script>").includes("Lena"), "withoutHtmlComments: an attribute or a script was taken for a comment");
  ok(withoutHtmlComments("<p>hi<!-- Lena").includes("Lena"), "withoutHtmlComments: an unclosed comment hid what followed");
}

// -- A design is still held to its own table -------------------------------
// The leftover search skips comments on a site. On a design the table is the
// contract and the sample is allowed to live in a comment, so a row whose only
// home is the first comment line of styles.css has to stay real.
{
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "kit-design-"));
  fs.cpSync(path.join(ROOT, "templates", "bold-trade"), tmp, { recursive: true });
  const row = "facebook.com/northsideplumbingsyd";
  let moved = 0;
  for (const name of fs.readdirSync(tmp, { recursive: true })) {
    const full = path.join(tmp, name);
    if (!/\.(html|svg|css|txt|json|webmanifest)$/i.test(name) || !fs.statSync(full).isFile()) continue;
    const before = fs.readFileSync(full, "utf8");
    const after = before.replaceAll(row, "facebook.com/someoneelse");
    if (after !== before) moved++;
    fs.writeFileSync(full, after);
  }
  ok(moved > 0, "design contract: the sample row was not in the Bold Trade folder to begin with, so this test says nothing");
  const rows = (extra) => {
    fs.writeFileSync(path.join(tmp, "styles.css"), `${extra}${fs.readFileSync(path.join(tmp, "styles.css"), "utf8").replace(/^\/\* \/\*/, "/*")}`);
    const r = spawnSync(process.execPath, [path.join(HERE, "check.mjs"), "--design", tmp, "--json", "--no-browser"], { cwd: ROOT, encoding: "utf8", maxBuffer: 64 * 1024 * 1024 });
    return JSON.parse(r.stdout.trim()).checks.find((c) => c.id === "replace-rows");
  };
  ok(rows("").status === "warn", "design contract: a row that matches nothing in the folder no longer warns");
  const c = rows(`/* ${row} */\n`);
  ok(c.status === "pass", `design contract: a row found only in a CSS comment stopped counting as real (${c.status}: ${c.detail})`);
  fs.rmSync(tmp, { recursive: true, force: true });
}

// -- The photograph has to be of the page that was measured ---------------
// Under load Chrome has painted a page 30 to 45px shorter than it measured it,
// and the contrast checks then blamed the design. The verifier compares what is
// painted just inside each measured box with that box's colour.
{
  const { alignmentOf, stitchTiles } = await import("./check-browser.mjs");
  const W = 200;
  const H = 1000;
  const bands = [[22, 40, 60], [200, 120, 40], [30, 90, 30], [240, 230, 210], [70, 20, 110]];
  const colourAt = (y) => bands[Math.floor(y / 100) % bands.length];
  const paint = (shift) => {
    const data = Buffer.alloc(W * H * 3);
    for (let y = 0; y < H; y++) {
      // Everything from y = 300 down painted `shift` pixels too high.
      const from = y >= 300 - shift && shift ? Math.min(H - 1, y + shift) : y;
      const [r, g, b] = colourAt(from);
      for (let x = 0; x < W; x++) data.set([r, g, b], (y * W + x) * 3);
    }
    return { width: W, height: H, channels: 3, data };
  };
  const probe = { pageHeight: H, landmarks: [] };
  for (let band = 0; band < 10; band++) for (const y of [band * 100 + 3, band * 100 + 96]) probe.landmarks.push({ x: 100, y, colour: colourAt(y) });
  ok(alignmentOf(paint(0), probe).aligned, "alignment: a picture painted where the page measured it was refused");
  for (const shift of [31, 38, 45]) {
    const seen = alignmentOf(paint(shift), probe);
    ok(!seen.aligned, `alignment: a picture painted ${shift}px out was accepted (${seen.matched} of ${seen.tested} points matched)`);
  }
  const short = { ...paint(0), height: H - 40, data: paint(0).data.subarray(0, W * (H - 40) * 3) };
  ok(!alignmentOf(short, probe).aligned, "alignment: a picture 40px shorter than the page was accepted");
  ok(alignmentOf(paint(31), { pageHeight: H, landmarks: [] }).aligned, "alignment: with no boxes measured, only the height should be held against the picture");
  // Windows of the page stitched back into one picture, the last one overlapping.
  const whole = paint(0);
  const tile = (y, h) => ({ y, img: { width: W, height: h, channels: 3, data: whole.data.subarray(y * W * 3, (y + h) * W * 3) } });
  const joined = stitchTiles([tile(0, 400), tile(400, 400), tile(600, 400)], W, H);
  ok(joined.height === H && joined.data.equals(whole.data), "stitching: tiles did not join into the picture they were cut from");
}

// The same design, run together, over and over. The flake this guards against
// only showed with the machine busy, so the load is the other runs. None of
// them may call the design's contrast wrong, and none may report that its own
// photograph did not match the page.
{
  const { spawn } = await import("node:child_process");
  const runOne = () =>
    new Promise((resolve) => {
      const child = spawn(process.execPath, [path.join(HERE, "check.mjs"), "--design", path.join(ROOT, "templates", "late-table"), "--json"], { cwd: ROOT });
      let out = "";
      child.stdout.on("data", (d) => (out += d));
      child.on("close", (code) => resolve({ code, out }));
    });
  const RUNS = 16;
  const AT_ONCE = 8;
  const results = [];
  let next = 0;
  await Promise.all(
    Array.from({ length: AT_ONCE }, async () => {
      while (next < RUNS) {
        next++;
        results.push(await runOne());
      }
    }),
  );
  const blocked = [];
  for (const r of results) {
    let parsed;
    try {
      parsed = JSON.parse(r.out);
    } catch {
      blocked.push("no JSON");
      continue;
    }
    for (const c of parsed.checks) if (["contrast", "contrast-buttons", "screenshot-alignment"].includes(c.id) && c.status === "block") blocked.push(`${c.id}: ${c.findings[0] ?? c.detail}`);
  }
  ok(results.length === RUNS, `late-table under load: ${results.length} runs finished of ${RUNS}`);
  ok(!blocked.length, `late-table under load: ${blocked.length} of ${RUNS} runs blocked on a picture, not on the design: ${[...new Set(blocked)].slice(0, 3).join(" | ")}`);
}

// -- The fix list ----------------------------------------------------------
{
  ok(Array.isArray(g.fixes) && g.fixes.every((f) => f.severity === "warning"), "fixes: a ready site listed a blocker or the array is missing");
  const fx = b.fixes || [];
  ok(fx.filter((f) => f.severity === "blocker").length >= b.blockers, `fixes: ${fx.length} entries for ${b.blockers} blockers`);
  ok(fx.every((f) => f.check && f.fix && "page" in f && "selector" in f), "fixes: an entry lacks check, page, selector or fix");
  ok(fx.some((f) => f.check === "href" && f.page === "/" && f.line === 30 && /about\//.test(f.fix)), "fixes: the page link without its slash lost its line or its fix");
  // The home page's line lengths vary by installed font. The deliberately
  // unstyled menu has a long paragraph on every platform with a browser.
  if (b.browserChecked) ok(fx.some((f) => f.page === "/menu/" && f.check === "measure" && f.selector === "section#breakfast div.hold p"), "fixes: the unstyled menu paragraph lost its selector");
  const selectorFinding = fixList({ items: [{ status: "warn", id: "measure", page: "/", findings: ["1440px: section#services div.hold p is too narrow"] }] }, [{ site: "/" }]);
  ok(selectorFinding[0]?.selector === "section#services div.hold p", "fixes: a selector named in a finding was not lifted out");
  ok(!fx.some((f) => f.selector && !/[#.]/.test(f.selector)), "fixes: a selector with no id or class was reported");
  const r = spawnSync(process.execPath, [path.join(HERE, "check.mjs"), path.join(HERE, "fixtures", "bad-site"), "--fixes", "--no-browser"], { cwd: ROOT, encoding: "utf8" });
  const lines = r.stdout.trim().split("\n");
  ok(r.status === 1 && /^\d+ BLOCKERS?, \d+ warnings?$/.test(lines[0]), `fixes: compact mode header was "${lines[0]}" with exit ${r.status}`);
  ok(lines.slice(1).every((l) => /^(BLOCK|warn |      )/.test(l)), "fixes: compact mode printed a line that is not a fix");
  ok(lines.some((l) => /^BLOCK href \[\/ line 30\]/.test(l)), "fixes: compact mode lost the href blocker");
  const ready = spawnSync(process.execPath, [path.join(HERE, "check.mjs"), path.join(HERE, "fixtures", "good-site"), "--fixes", "--no-browser"], { cwd: ROOT, encoding: "utf8" });
  ok(ready.status === 0 && /^SITE READY/.test(ready.stdout), `fixes: a ready site printed "${ready.stdout.slice(0, 60)}"`);
}

// -- Dated notices and special hours -----------------------------------------
// Always run with --today, so nothing here depends on the real clock.
{
  const TODAY = "2026-12-14";
  const copies = [];
  /** A tmp copy of the good site, with `edit(indexHtml)` applied to the home page. */
  const site = (edit, sub) => {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), "kit-dated-"));
    copies.push(dir);
    fs.cpSync(path.join(HERE, "fixtures", "good-site"), dir, { recursive: true });
    const file = path.join(dir, sub ?? "index.html");
    fs.writeFileSync(file, edit(fs.readFileSync(file, "utf8")));
    return dir;
  };
  const notice = (value, text = "Closed 24 December to 2 January. Back on the 3rd.") => (html) => html.replace('<main id="main">', `<main id="main">\n<p class="notice" data-expires="${value}">${text}</p>`);
  const ld = (spec) => (html) => html.replace("</head>", `<script type="application/ld+json">${JSON.stringify(spec)}</script>\n</head>`);
  const biz = (extra) => ({ "@context": "https://schema.org", "@type": "Restaurant", name: "Harbour Lane Cafe", telephone: "+61 2 9000 0100", ...extra });
  const closure = (validThrough, extra = {}) => ({ "@type": "OpeningHoursSpecification", name: "Summer break", validFrom: "2026-12-24", validThrough, opens: "00:00:00", closes: "00:00:00", ...extra });
  const go = (dir, extra = []) => run(dir, ["--no-browser", "--today", TODAY, ...extra]);

  // (a) the good site
  ok(g.today && /^\d{4}-\d{2}-\d{2}$/.test(g.today), `dated: the JSON has no today (${g.today})`);
  const a = go(path.join(HERE, "fixtures", "good-site"));
  ok(a.out.today === TODAY, `dated: --today ${TODAY} reported as ${a.out.today}`);
  for (const page of ["/", "/about/", "/menu/", "/404.html"]) {
    expect(a.out, "notice-expiry", page, "pass");
    expect(a.out, "special-hours-expiry", page, "pass");
  }
  ok(/no dated notices/.test(find(a.out, "notice-expiry", "/").detail), "dated: the good site does not say there are no dated notices");

  // (b) a notice that is still in date, and (c) one that expires today
  const future = go(site(notice("2027-01-02")));
  expect(future.out, "notice-expiry", "/", "pass");
  ok(future.code === 0 && future.out.ready, `dated: a notice in date stopped the site (exit ${future.code})`);
  ok(/1 dated notice.*2027-01-02/.test(find(future.out, "notice-expiry", "/").detail), `dated: the pass does not say when the notice comes down: ${find(future.out, "notice-expiry", "/").detail}`);
  const same = go(site(notice(TODAY)));
  expect(same.out, "notice-expiry", "/", "pass", "the date is the last day it shows, so today is still fine");
  ok(same.code === 0, "dated: a notice that expires today blocked");

  // (d) an expired notice
  const dirD = site(notice("2026-12-13", "Closed for the long weekend, back on Tuesday."));
  const expired = go(dirD);
  expect(expired.out, "notice-expiry", "/", "block");
  ok(expired.code === 1 && expired.out.ready === false, `dated: an expired notice exited ${expired.code} with ready ${expired.out.ready}`);
  const hit = find(expired.out, "notice-expiry", "/");
  const f0 = hit.findings[0] ?? "";
  ok(/line \d+/.test(f0) && /Closed for the long weekend/.test(f0) && /2026-12-13/.test(f0), `dated: the finding does not name the line, the words and the date: ${f0}`);
  const fix = expired.out.fixes.find((x) => x.check === "notice-expiry");
  ok(fix && fix.severity === "blocker" && fix.page === "/" && fix.line > 0 && fix.selector === "p.notice" && /data-expires/.test(fix.fix) && /specialOpeningHoursSpecification/.test(fix.fix) && /Google Business Profile/.test(fix.fix), `dated: the fix list entry is wrong: ${JSON.stringify(fix)}`);
  const compact = spawnSync(process.execPath, [path.join(HERE, "check.mjs"), dirD, "--fixes", "--no-browser", "--today", TODAY], { cwd: ROOT, encoding: "utf8" });
  ok(compact.status === 1 && compact.stdout.split("\n").some((l) => /^BLOCK notice-expiry \[\/ p\.notice line \d+\]/.test(l)), `dated: --fixes has no BLOCK notice-expiry line:\n${compact.stdout}`);
  // The same site, a day earlier, is fine: the check follows --today and nothing else.
  const earlier = run(dirD, ["--no-browser", "--today", "2026-12-13"]);
  expect(earlier.out, "notice-expiry", "/", "pass", "the last day it shows");

  // (e) values that cannot be read
  for (const bad of ["2 Jan 2027", "2026-02-30", "2026-13-01", "", "2026-1-2", "2026-12-14T09:00"]) {
    const r = go(site(notice(bad)));
    expect(r.out, "notice-expiry", "/", "block", `data-expires="${bad}"`);
    ok(r.code === 1, `dated: data-expires="${bad}" exited ${r.code}`);
    ok(/YYYY-MM-DD/.test(find(r.out, "notice-expiry", "/").findings[0] ?? ""), `dated: the message for "${bad}" does not say YYYY-MM-DD`);
  }

  // (f) a sub-page
  const sub = go(site(notice("2026-11-01", "Closed for the winter."), "about/index.html"));
  expect(sub.out, "notice-expiry", "/about/", "block", "caught on its own page");
  expect(sub.out, "notice-expiry", "/", "pass");
  ok(sub.out.fixes.some((x) => x.check === "notice-expiry" && x.page === "/about/"), "dated: the sub-page notice is not in the fix list under its own page");
  // A notice inside an HTML comment is not a notice.
  const commented = go(site((html) => html.replace('<main id="main">', '<main id="main">\n<!-- <p data-expires="2020-01-01">old</p> -->')));
  expect(commented.out, "notice-expiry", "/", "pass", "commented out");

  // (g) special hours in the JSON-LD
  const sp = (...e) => biz({ specialOpeningHoursSpecification: e.length === 1 ? e[0] : e });
  const pastLd = go(site(ld(sp(closure("2026-12-01")))));
  expect(pastLd.out, "special-hours-expiry", "/", "warn");
  ok(pastLd.code === 0 && pastLd.out.ready, `dated: stale special hours stopped the site (exit ${pastLd.code})`);
  ok(pastLd.out.fixes.some((x) => x.check === "special-hours-expiry" && x.severity === "warning" && /Summer break/.test(x.problem) && /remove/.test(x.fix)), "dated: stale special hours are not in the fix list as a warning that names the entry");
  const pastTime = go(site(ld(sp(closure("2026-12-13T23:59:00+08:00")))));
  expect(pastTime.out, "special-hours-expiry", "/", "warn", "a date-time before today");
  const todayTime = go(site(ld(sp(closure(`${TODAY}T23:59:00+08:00`)))));
  expect(todayTime.out, "special-hours-expiry", "/", "pass", "a date-time today");
  const futureLd = go(site(ld(sp(closure("2027-01-02")))));
  expect(futureLd.out, "special-hours-expiry", "/", "pass");
  const array = go(site(ld(sp(closure("2027-01-02"), closure("2026-06-30", { name: "June closure" })))));
  expect(array.out, "special-hours-expiry", "/", "warn", "one of an array is past");
  ok(/June closure/.test(find(array.out, "special-hours-expiry", "/").findings.join(" ")) && find(array.out, "special-hours-expiry", "/").findings.length === 1, "dated: the array run did not name only the stale entry");
  const graph = go(site(ld({ "@context": "https://schema.org", "@graph": [{ "@type": "WebSite", name: "x", url: "https://harbour-lane.pages.dev/" }, sp(closure("2026-06-30"))] })));
  expect(graph.out, "special-hours-expiry", "/", "warn", "inside @graph");
  for (const v of [undefined, "soon", "2026-02-30", 20261224]) {
    const r = go(site(ld(sp({ ...closure("x"), validThrough: v }))));
    expect(r.out, "special-hours-expiry", "/", "warn", `validThrough ${JSON.stringify(v)}`);
    ok(r.code === 0, `dated: an unreadable validThrough (${JSON.stringify(v)}) blocked`);
  }
  const broken = go(site((html) => html.replace("</head>", '<script type="application/ld+json">{ not json</script>\n</head>')));
  expect(broken.out, "special-hours-expiry", "/", "pass", "an unparseable block is the LocalBusiness check's to report");
  expect(broken.out, "local-business", null, "block");

  // (h) CHECK_TODAY, and the flag beating it
  const envRun = (env, args = []) => {
    const r = spawnSync(process.execPath, [path.join(HERE, "check.mjs"), dirD, "--json", "--no-browser", ...args], { cwd: ROOT, encoding: "utf8", env: { ...process.env, ...env }, maxBuffer: 64 * 1024 * 1024 });
    return { code: r.status, stderr: r.stderr, out: r.stdout.trim().startsWith("{") ? JSON.parse(r.stdout) : null };
  };
  const viaEnv = envRun({ CHECK_TODAY: "2026-12-13" });
  ok(viaEnv.out?.today === "2026-12-13", `dated: CHECK_TODAY was ignored (${viaEnv.out?.today})`);
  expect(viaEnv.out, "notice-expiry", "/", "pass", "CHECK_TODAY 2026-12-13");
  const flagWins = envRun({ CHECK_TODAY: "2026-12-13" }, ["--today", "2026-12-20"]);
  ok(flagWins.out?.today === "2026-12-20", `dated: --today did not beat CHECK_TODAY (${flagWins.out?.today})`);
  expect(flagWins.out, "notice-expiry", "/", "block", "--today 2026-12-20");
  const noEnv = envRun({ CHECK_TODAY: "" });
  ok(/^\d{4}-\d{2}-\d{2}$/.test(noEnv.out?.today ?? ""), "dated: with nothing set, today is not a local date");
  // The value after --today is a date, never the folder to check.
  const folderRun = spawnSync(process.execPath, [path.join(HERE, "check.mjs"), "--today", "2026-12-14", "--no-browser", "--json", "--design", path.join(ROOT, "templates", "bold-trade")], { cwd: ROOT, encoding: "utf8", maxBuffer: 64 * 1024 * 1024 });
  const folderOut = JSON.parse(folderRun.stdout);
  ok(folderOut.mode === "design" && folderOut.today === TODAY, "dated: --today with --design changed what was checked");

  // (i) a date that is not a date stops the run
  for (const args of [["--today"], ["--today", "tomorrow"], ["--today", "2026-02-30"], ["--today", "--json"]]) {
    const r = spawnSync(process.execPath, [path.join(HERE, "check.mjs"), path.join(HERE, "fixtures", "good-site"), "--no-browser", ...args], { cwd: ROOT, encoding: "utf8" });
    ok(r.status === 2 && /YYYY-MM-DD|not a real date/.test(r.stderr) && r.stdout.trim() === "", `dated: ${args.join(" ")} exited ${r.status}, stderr "${r.stderr.trim().slice(0, 80)}"`);
  }
  const badEnv = envRun({ CHECK_TODAY: "31/12/2026" });
  ok(badEnv.code === 2 && /CHECK_TODAY/.test(badEnv.stderr), `dated: a bad CHECK_TODAY exited ${badEnv.code}`);
  const flagOverBadEnv = envRun({ CHECK_TODAY: "31/12/2026" }, ["--today", "2026-12-14"]);
  ok(flagOverBadEnv.code === 1, `dated: a good --today should override a bad CHECK_TODAY (exit ${flagOverBadEnv.code})`);

  for (const d of copies) fs.rmSync(d, { recursive: true, force: true });
}

// -- --shots ---------------------------------------------------------------
{
  const pngWidth = (f) => {
    const buf = fs.readFileSync(f);
    return buf.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])) ? buf.readUInt32BE(16) : -1;
  };
  if (g.meta?.browser) {
    const dir = path.join(fs.mkdtempSync(path.join(os.tmpdir(), "kit-shots-")), "not", "yet");
    const s = run(path.join(HERE, "fixtures", "good-site"), ["--shots", dir]);
    const files = fs.existsSync(dir) ? fs.readdirSync(dir).sort() : [];
    for (const want of ["home-390.png", "home-1440.png", "about-390.png", "about-1440.png", "menu-390.png", "menu-1440.png", "404-390.png", "404-1440.png"]) ok(files.includes(want), `shots: ${want} was not written (${files.join(", ")})`);
    for (const f of files) ok(pngWidth(path.join(dir, f)) === Number(/-(390|1440)/.exec(f)[1]), `shots: ${f} is not a PNG of the width its name says`);
    for (const [width, height] of [[390, 844], [1440, 900]]) {
      const file = path.join(dir, `home-${width}-first.png`);
      ok(fs.existsSync(file) && fs.readFileSync(file).readUInt32BE(20) === height, `shots: expected the first screen at ${width} by ${height}`);
    }
    ok(s.out.shots.length === files.length, `shots: JSON lists ${s.out.shots.length} files, ${files.length} on disk`);
    const none = run(path.join(HERE, "fixtures", "good-site"));
    ok(Array.isArray(none.out.shots) && none.out.shots.length === 0, "shots: a run without --shots reported pictures");
    fs.rmSync(path.resolve(dir, "..", ".."), { recursive: true, force: true });
    // A design with photo slots also gets the filled pictures.
    const dd = fs.mkdtempSync(path.join(os.tmpdir(), "kit-shots-"));
    const d = spawnSync(process.execPath, [path.join(HERE, "check.mjs"), "--design", path.join(ROOT, "templates", "bold-trade"), "--shots", dd, "--json"], { cwd: ROOT, encoding: "utf8", maxBuffer: 64 * 1024 * 1024 });
    const df = fs.readdirSync(dd);
    ok(df.includes("home-390-photos.png") && df.includes("home-1440-photos.png"), `shots: a design with photo slots has no -photos pictures (${df.join(", ")})`);
    ok(pngWidth(path.join(dd, "home-1440-photos.png")) === 1440, "shots: the photo picture is not 1440 wide");
    ok(d.status === 0, "shots: --design with --shots did not pass");
    fs.rmSync(dd, { recursive: true, force: true });
  }
  const nb = fs.mkdtempSync(path.join(os.tmpdir(), "kit-shots-"));
  const r = spawnSync(process.execPath, [path.join(HERE, "check.mjs"), path.join(HERE, "fixtures", "good-site"), "--no-browser", "--shots", nb], { cwd: ROOT, encoding: "utf8" });
  ok(fs.readdirSync(nb).length === 0 && /No pictures saved/.test(r.stdout), "shots: --no-browser saved something or did not say so");
  fs.rmSync(nb, { recursive: true, force: true });
  const bare = spawnSync(process.execPath, [path.join(HERE, "check.mjs"), path.join(HERE, "fixtures", "good-site"), "--shots"], { cwd: ROOT, encoding: "utf8" });
  ok(bare.status === 2, "shots: --shots with no folder did not stop");
}

// -- The Sitemap: line in robots.txt --------------------------------------
// The sitemap check compares addresses with the Live URL line; this one reads
// robots.txt, because a site that moves keeps the old address in that line and
// nothing else looks at it.
{
  const site = (name) => {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), `kit-${name}-`));
    fs.cpSync(path.join(HERE, "fixtures", "good-site"), dir, { recursive: true });
    return dir;
  };
  const write = (dir, text) => fs.writeFileSync(path.join(dir, "robots.txt"), text);
  const robotsCheck = (dir) => find(run(dir, ["--no-browser"]).out, "robots", null);
  const detail = (c) => `${c?.detail ?? ""} ${(c?.findings ?? []).join(" ")}`;

  const noLine = site("robots-none");
  write(noLine, "User-agent: *\nAllow: /\n");
  const missing = robotsCheck(noLine);
  ok(missing?.status === "warn", `robots: a missing Sitemap: line with a sitemap in the folder should warn, got ${missing?.status}`);
  ok(/Sitemap: https:\/\/harbour-lane\.pages\.dev\/sitemap\.xml/.test(detail(missing)), "robots: the missing-line message does not say what to add");
  const missingRun = run(noLine, ["--no-browser"]);
  ok(missingRun.code === 0 && missingRun.out.ready === true, "robots: a missing Sitemap: line blocked the site, and it must only warn");

  const elsewhere = site("robots-old");
  write(elsewhere, "User-agent: *\nAllow: /\n\nSitemap: https://old-address.pages.dev/sitemap.xml\n");
  const stale = robotsCheck(elsewhere);
  ok(stale?.status === "warn", `robots: a Sitemap: line on another origin should warn, got ${stale?.status}`);
  ok(/old-address\.pages\.dev/.test(detail(stale)) && /harbour-lane\.pages\.dev/.test(detail(stale)), "robots: the message does not name both addresses");

  const lower = site("robots-case");
  write(lower, "User-agent: *\nAllow: /\n\nsitemap:   https://harbour-lane.pages.dev/sitemap.xml\n");
  const spaced = robotsCheck(lower);
  ok(spaced?.status === "pass", `robots: a lower-case Sitemap: line with spaces around it should pass, got ${spaced?.status}`);

  const wrongPath = site("robots-path");
  write(wrongPath, "User-agent: *\nAllow: /\n\nSitemap: https://harbour-lane.pages.dev/other.xml\n");
  const other = robotsCheck(wrongPath);
  ok(other?.status === "warn", `robots: a Sitemap: line pointing at another file should warn, got ${other?.status}`);

  const noSitemap = site("robots-nositemap");
  fs.rmSync(path.join(noSitemap, "sitemap.xml"));
  write(noSitemap, "User-agent: *\nAllow: /\n");
  const early = robotsCheck(noSitemap);
  ok(early?.status === "pass", `robots: a folder with no sitemap yet should not warn about the line, got ${early?.status}`);

  for (const dir of [noLine, elsewhere, lower, wrongPath, noSitemap]) fs.rmSync(dir, { recursive: true, force: true });
}

// -- Keyboard focus -------------------------------------------------------
// A design draws a focus ring; nothing used to check that it survives. Take
// the ring away from a real design and the check has to say so, by name.
{
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "kit-focus-"));
  fs.cpSync(path.join(ROOT, "templates", "daybook"), dir, { recursive: true });

  const kept = runDesign(path.join(ROOT, "templates", "daybook"), ["--no-browser"]);
  ok(status(kept.out, "focus") === "(absent)", "focus: the design run without a browser should not report the focus check");

  fs.appendFileSync(path.join(dir, "styles.css"), "\n:focus-visible, :focus { outline: none !important; }\n");

  const gone = runDesign(dir);
  const found = find(gone.out, "focus");
  ok(found?.status === "warn", `focus: a design with its focus ring removed should warn, got ${found?.status}`);
  const said = `${found?.detail ?? ""} ${(found?.findings ?? []).join(" ")}`;
  ok(/Skip to content/.test(said) || /\ba\.skip\b/.test(said), "focus: the warning does not name an element that lost its ring");
  ok(/; /.test(said), "focus: the warning carries no fix after the first '; '");
  ok(gone.code === 0, `focus: a missing focus ring blocked the design (exit ${gone.code}); it is a warning`);

  const fine = runDesign(path.join(ROOT, "templates", "daybook"));
  ok(status(fine.out, "focus") === "pass", `focus: daybook, which draws a ring, should pass, got ${status(fine.out, "focus")}`);

  fs.rmSync(dir, { recursive: true, force: true });
}

// -- Text-message links: a tel: beside the same number is not a dead end --
// The check counted every sms: link and told the owner to give the number a
// tel: link, even when one sat in the same paragraph, so the advice could not
// be followed. Tempo carries a tel: link beside each of its sms: links.
{
  const paired = runDesign(path.join(ROOT, "templates", "tempo"));
  ok(status(paired.out, "sms-links", "/") === "(absent)", `sms-links: tempo pairs each sms: link with a tel: link beside it, so the check should not fire, got ${status(paired.out, "sms-links", "/")}`);
  ok(status(paired.out, "sms-links", "/page/") === "(absent)", `sms-links: the same on tempo's second page, got ${status(paired.out, "sms-links", "/page/")}`);

  // The tel: link taken out of the paragraph, with others still on the page.
  const beside = fs.mkdtempSync(path.join(os.tmpdir(), "kit-sms-"));
  fs.cpSync(path.join(ROOT, "templates", "tempo"), beside, { recursive: true });
  const index = path.join(beside, "index.html");
  fs.writeFileSync(index, fs.readFileSync(index, "utf8").replace('<a href="tel:+61400000007">0400 000 007</a> or <a href="sms:', '<a href="sms:'));
  const unpaired = runDesign(beside);
  const warn = find(unpaired.out, "sms-links", "/");
  ok(warn?.status === "warn", `sms-links: an sms: link with no tel: link in its paragraph should warn while another tel: link is on the page, got ${warn?.status}`);
  ok(/1 sms: link/.test(warn?.detail ?? ""), `sms-links: the warning should count the one unpaired link, said "${warn?.detail}"`);
  ok(unpaired.code === 0, `sms-links: an unpaired link beside a phone link elsewhere blocked the design (exit ${unpaired.code}); it is a warning`);

  // No tel: link anywhere on the page: still a blocker.
  const none = fs.mkdtempSync(path.join(os.tmpdir(), "kit-sms-none-"));
  fs.cpSync(path.join(ROOT, "templates", "tempo"), none, { recursive: true });
  for (const file of ["index.html", path.join("page", "index.html"), "404.html"]) {
    const p = path.join(none, file);
    fs.writeFileSync(p, fs.readFileSync(p, "utf8").replace(/<a[^>]*href="tel:[^"]*"[^>]*>.*?<\/a>/g, ""));
  }
  const bare = runDesign(none);
  const block = find(bare.out, "sms-links", "/");
  ok(block?.status === "block", `sms-links: with no tel: link on the page at all the check should block, got ${block?.status}`);
  ok(/no tel: link on the page/.test(block?.detail ?? ""), `sms-links: the blocker should say the page has no tel: link, said "${block?.detail}"`);

  for (const dir of [beside, none]) fs.rmSync(dir, { recursive: true, force: true });
}

// -- Place-names: calendar names don't count as suburbs -------------------
{
  const withBody = (snippet) => {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), "kit-places-"));
    fs.cpSync(path.join(HERE, "fixtures", "good-site"), dir, { recursive: true });
    const index = path.join(dir, "index.html");
    fs.writeFileSync(index, fs.readFileSync(index, "utf8").replace("</main>", `<p>${snippet}</p></main>`));
    const res = run(dir, ["--no-browser"]);
    fs.rmSync(dir, { recursive: true, force: true });
    return find(res.out, "place-names", "/");
  };

  const months = withBody("Aug, Sep, Oct, Nov, Dec, Jan, Feb, Mar, Apr, May, Jun, Jul");
  ok(months?.status === "pass", `place-names: a run of 12 short months should pass, got ${months?.status} (${months?.detail})`);

  const longMonthsAndDays = withBody("January, February, March, April, May, June, July, August, September, October, November, December, Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday");
  ok(longMonthsAndDays?.status === "pass", `place-names: full month and weekday names should pass, got ${longMonthsAndDays?.status} (${longMonthsAndDays?.detail})`);

  const mixedSuburbs = withBody("Carlton, Fitzroy, Collingwood, Richmond, March, Brunswick, Coburg, Preston, Northcote");
  ok(mixedSuburbs?.status === "warn", `place-names: 8 suburbs with a month among them should still warn, got ${mixedSuburbs?.status} (${mixedSuburbs?.detail})`);

  const field = runDesign(path.join(ROOT, "templates", "field"), ["--no-browser"]);
  const fieldPlaces = find(field.out, "place-names", "/");
  ok(fieldPlaces?.status === "pass", `place-names: templates/field front page should pass, got ${fieldPlaces?.status} (${fieldPlaces?.detail})`);
}

// -- Nowrap rules: look across every page when the front page has no match -
{
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "kit-nowrap-"));
  fs.cpSync(path.join(HERE, "fixtures", "good-site"), dir, { recursive: true });
  fs.appendFileSync(path.join(dir, "styles.css"), "\n.about-only-badge { white-space: nowrap; }\n.never-used-nowrap { white-space: nowrap; }\n");
  const about = path.join(dir, "about", "index.html");
  fs.writeFileSync(about, fs.readFileSync(about, "utf8").replace("</main>", '<span class="about-only-badge">Est. 2012</span></main>'));

  const res = run(dir, ["--no-browser"]);
  const findings = find(res.out, "fixed-widths", null)?.findings ?? [];
  const used = findings.find((f) => f.includes(".about-only-badge"));
  const unused = findings.find((f) => f.includes(".never-used-nowrap"));
  ok(Boolean(used && used.includes('"Est. 2012"') && used.includes("on /about/")), `nowrap: second-page class should name its text and /about/, got: ${used}`);
  ok(Boolean(unused && unused.includes("nothing on any page matches it")), `nowrap: truly unused class should say nothing on any page matches it, got: ${unused}`);
  fs.rmSync(dir, { recursive: true, force: true });

  const tempo = runDesign(path.join(ROOT, "templates", "tempo"), ["--no-browser"]);
  const tempoFindings = find(tempo.out, "fixed-widths", null)?.findings ?? [];
  const bandRow = tempoFindings.find((f) => f.includes(".band-row__val"));
  const rowFig = tempoFindings.find((f) => f.includes(".row__fig"));
  ok(Boolean(bandRow && bandRow.includes("on /page/") && !bandRow.includes("nothing on")), `nowrap: tempo .band-row__val should match on /page/, got: ${bandRow}`);
  ok(Boolean(rowFig && rowFig.includes("on /page/") && !rowFig.includes("nothing on")), `nowrap: tempo .row__fig should match on /page/, got: ${rowFig}`);
}

// -- Page length on a phone, with the photographs in -----------------------
// A design that fits empty and goes over 4,500px once photographs arrive
// blocks; an owner's site in the same state only warns.
{
  const tall = (px) => `\n@media (max-width: 800px) { [data-photo]:not(.is-empty) { min-height: ${px}px !important; } }\n`;
  const copy = (src, css) => {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), "kit-height-"));
    fs.cpSync(src, dir, { recursive: true });
    fs.appendFileSync(path.join(dir, "styles.css"), css);
    return dir;
  };
  const baseDir = path.join(ROOT, "templates", "whistle");
  const over = copy(baseDir, tall(6000));
  // Short whatever the machine's fonts do: the lower sections are hidden on a phone,
  // so the page stays well under the near-ceiling warning line (90% of 4,500px).
  const under = copy(baseDir, tall(10) + "\n@media (max-width: 800px) { #services, #how, #about, #cta { display: none !important; } }\n");

  const blocked = runDesign(over);
  const hb = find(blocked.out, "height", "/");
  ok(hb?.status === "block", `height: a design over 4,500px filled should block, got ${hb?.status} (${hb?.detail})`);
  ok(/with a photograph in every slot/.test(hb?.detail ?? "") && /over the moment/.test(hb?.detail ?? ""), "height: the blocker does not say it goes over once photographs are added");
  ok(blocked.code !== 0 && blocked.out.ready === false, `height: the design run should exit non-zero and not be ready (exit ${blocked.code}, ready ${blocked.out.ready})`);

  // The same page as an owner's site only warns.
  const asSite = copy(baseDir, tall(6000));
  const ownerRun = run(asSite);
  const ho = find(ownerRun.out, "height", "/");
  ok(ho?.status === "warn", `height: an owner's site over 4,500px filled should warn, got ${ho?.status} (${ho?.detail})`);

  const fine = runDesign(under);
  const hf = find(fine.out, "height", "/");
  ok(hf?.status === "pass", `height: a filled page under 4,500px should pass as a design, got ${hf?.status} (${hf?.detail})`);
  ok(!/over the moment/.test(hf?.detail ?? ""), "height: a short filled page should not be told it goes over once photographs are added");
  const fineSite = run(under);
  const hfs = find(fineSite.out, "height", "/");
  ok(hfs?.status === "pass", `height: a filled page under 4,500px should pass as a site, got ${hfs?.status} (${hfs?.detail})`);
  ok(!/over the moment/.test(hfs?.detail ?? ""), "height: a short filled page should not be told it goes over once photographs are added, as a site");

  for (const d of [over, under, asSite]) fs.rmSync(d, { recursive: true, force: true });
}

// -- Command-line arguments ------------------------------------------------
{
  const check = (...args) => spawnSync(process.execPath, [path.join(HERE, "check.mjs"), ...args], { cwd: ROOT, encoding: "utf8" });
  const typo = check("--desgin", "templates/daybook", "--json", "--no-browser");
  ok(typo.status === 2 && typo.stdout === "" && typo.stderr.includes("--desgin") && typo.stderr.includes("Usage:"), "an unknown flag should print the flag and usage on stderr and exit 2");
  for (const args of [["--design"], ["--design", "--no-browser"]]) {
    const missing = check(...args);
    ok(missing.status === 2 && missing.stderr.includes("--design needs a folder"), `${args.join(" ")} should ask for a design folder and exit 2`);
  }
  ok(check("--design", "templates/daybook", "--no-browser").status === 0, "a valid design command should still pass");
  const todayOk = check("--design", "templates/daybook", "--no-browser", "--today", "2026-12-14");
  ok(todayOk.status === 0 && !todayOk.stderr.includes("Unknown flag"), "--today with a date should be accepted by the flag validator and exit 0");
  for (const args of [["--design", "templates/daybook", "--no-browser", "--today"], ["--design", "templates/daybook", "--no-browser", "--today", "--json"]]) {
    const missing = check(...args);
    ok(missing.status === 2 && missing.stderr.includes("--today needs a date") && !missing.stderr.includes("Unknown flag"), `${args.slice(3).join(" ")} should ask for a date and exit 2`);
  }
}

// -- Tiers -----------------------------------------------------------------
{
  const check = (...args) => spawnSync(process.execPath, [path.join(HERE, "check.mjs"), ...args], { cwd: ROOT, encoding: "utf8", maxBuffer: 64 * 1024 * 1024 });
  const goodDir = path.join(HERE, "fixtures", "good-site");
  const made = [];

  /** A copy of good-site with the files in `edit` changed: a function of the old text, or a new text. */
  const tierSite = (edit = {}) => {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), "kit-tier-"));
    made.push(dir);
    fs.cpSync(goodDir, dir, { recursive: true });
    for (const [rel, how] of Object.entries(edit)) {
      const file = path.join(dir, rel);
      fs.mkdirSync(path.dirname(file), { recursive: true });
      fs.writeFileSync(file, typeof how === "function" ? how(fs.existsSync(file) ? fs.readFileSync(file, "utf8") : "") : how);
    }
    return dir;
  };
  const withScript = (src) => (html) => html.replace("</body>", `${src}\n</body>`);
  /** Text that gzip cannot shrink much: about one gzipped byte for every two characters. */
  const heavy = (chars) => {
    let x = 12345;
    let out = "";
    while (out.length < chars) {
      x = (Math.imul(x, 1103515245) + 12345) >>> 0;
      out += (x >>> 8).toString(16).padStart(6, "0");
    }
    return `const d="${out.slice(0, chars)}";\n`;
  };
  const MOTION = `
@keyframes drift { from { transform: translateY(0); } to { transform: translateY(0.4rem); } }
.btn { animation: drift 3s ease-in-out infinite alternate; }
@media (prefers-reduced-motion: reduce) { .btn { animation: none; } }
`;
  const APP = `document.documentElement.classList.add("has-js");\ndocument.querySelector(".btn")?.addEventListener("click", () => {});\n`;
  const showcase = (extra = {}) => tierSite({ "index.html": withScript('<script src="js/app.js" defer></script>'), "js/app.js": APP, "styles.css": (c) => c + MOTION, ...extra });
  const blockerIds = (r) => r.out.checks.filter((c) => c.status === "block").map((c) => `${c.page ?? "site"} ${c.id}`);
  const mustBlock = (r, id, label) => ok(r.out.checks.some((c) => c.id === id && c.status === "block"), `${label}: expected ${id} to block, blockers were ${blockerIds(r).join("; ") || "none"}`);

  // The default is the brochure, and says so in the JSON without changing a line of the text.
  ok(g.tier === "brochure" && b.tier === "brochure", `tier: good-site and bad-site should report tier "brochure", got ${g.tier} and ${b.tier}`);
  const plain = check(goodDir, "--no-browser");
  ok(!/tier/i.test(plain.stdout.split("\n").find((l) => l.startsWith("Checking")) ?? ""), "tier: the brochure header should not mention a tier");
  const asBrochure = run(goodDir, ["--tier", "brochure"]);
  ok(asBrochure.out.ready === g.ready && asBrochure.out.blockers === g.blockers && asBrochure.out.warnings === g.warnings, "tier: --tier brochure should give the same result as no flag");

  // The flag.
  for (const args of [["--tier", "fancy"], ["--tier"], ["--tier", "--json"]]) {
    const r = check(goodDir, "--no-browser", ...args);
    ok(r.status === 2 && /--tier/.test(r.stderr) && !/Unknown flag/.test(r.stderr), `tier: ${args.join(" ")} should explain itself and exit 2, got exit ${r.status}: ${r.stderr.slice(0, 120)}`);
  }
  const tierHelp = check("--help").stdout;
  ok(/--tier/.test(tierHelp) && /showcase/.test(tierHelp), "tier: the usage text should describe --tier");

  // Where the tier comes from: the flag, then site.json, then PROGRESS.md, then brochure.
  {
    const dir = tierSite({ "site.json": '{"tier": "showcase"}' });
    const fromFile = check(dir, "--no-browser", "--json");
    ok(JSON.parse(fromFile.stdout).tier === "showcase", "tier: a site.json tier should be read");
    const flagWins = check(dir, "--no-browser", "--json", "--tier", "interactive");
    ok(JSON.parse(flagWins.stdout).tier === "interactive", "tier: --tier should beat site.json");
    const bad = tierSite({ "site.json": '{"tier": "lavish"}' });
    const badRun = check(bad, "--no-browser", "--json");
    ok(badRun.status === 2 && /site\.json/.test(badRun.stderr), `tier: a site.json tier that is not a tier should exit 2, got ${badRun.status}`);
    const flagOverBad = check(bad, "--no-browser", "--json", "--tier", "brochure");
    ok(flagOverBad.status !== 2, "tier: --tier should win even over an unreadable site.json tier");
    for (const config of ['{"tier":', '[]', 'null', '{"tier":42}', '{"tier":null}', '{"tier":""}', '{"tier":["interactive"]}']) {
      const r = run(tierSite({ "site.json": config }), ["--no-browser"]);
      ok(r.code === 2 && !r.out.ready && !r.out.browserChecked && r.out.pages.length && status(r.out, "tier") === "block", `tier: broken site.json (${config}) must produce a readable blocker for the hook`);
    }
    const bom = run(tierSite({ "site.json": '\uFEFF{"tier":"interactive"}' }), ["--no-browser"]);
    ok(bom.out.tier === "interactive" && find(bom.out, "controls-named"), "tier: a BOM must not drop the interactive controls checks");
    const root = fs.mkdtempSync(path.join(os.tmpdir(), "kit-progress-"));
    made.push(root);
    ok(readProgress(root).tier === null, "tier: with no Tier line the progress tier should be null");
    fs.writeFileSync(path.join(root, "PROGRESS.md"), "# Progress\n\nBuild: static\nTier: showcase\n");
    ok(readProgress(root).tier === "showcase", "tier: a Tier line in PROGRESS.md should be read");
    fs.writeFileSync(path.join(root, "PROGRESS.md"), "# Progress\n\nTier: _not yet_\n");
    ok(readProgress(root).tier === null, "tier: a Tier line that is _not yet_ should be read as none");

    // Follow the two real entry points, with no --tier flag and no folder.
    const kitTools = path.join(root, "tools");
    fs.mkdirSync(kitTools);
    for (const name of ["check.mjs", "strip-exif.mjs", "hook-gate.mjs"]) fs.copyFileSync(path.join(HERE, name), path.join(kitTools, name));
    const inKit = (tool, args, input) => spawnSync(process.execPath, [path.join(kitTools, tool), ...args], { cwd: root, input, encoding: "utf8" });
    const runDefault = () => JSON.parse(inKit("check.mjs", ["--json", "--no-browser"]).stdout);
    const push = () => inKit("hook-gate.mjs", [], JSON.stringify({ tool_name: "Bash", tool_input: { command: "git push" } }));
    for (const [build, out] of [["static", "site"], ["astro", "dist"]]) {
      const folder = path.join(root, out);
      fs.cpSync(goodDir, folder, { recursive: true });
      const config = path.join(folder, "site.json");
      fs.writeFileSync(path.join(root, "PROGRESS.md"), `Build: ${build}\nTier: interactive\n`);
      fs.writeFileSync(config, '{"name":"My site"}');
      ok(runDefault().tier === "interactive", `tier: ${build} reads the owner's choice when there is no site.json tier`);
      fs.writeFileSync(config, '{"tier":"showcase"}');
      const report = runDefault();
      ok(report.tier === "showcase" && report.folder === out && find(report, "js-budget"), `tier: ${build} uses the declaration in its output folder`);
      fs.writeFileSync(config, '{"tier":');
      const broken = push();
      ok(broken.status === 2 && /site\.json/.test(broken.stderr), `tier: ${build} with a damaged declaration must stop a push`);
      fs.writeFileSync(config, '{}');
      fs.writeFileSync(path.join(root, "PROGRESS.md"), `Build: ${build}\nTier: unknown\n`);
      const invalid = push();
      ok(invalid.status === 2 && /PROGRESS\.md/.test(invalid.stderr), `tier: ${build} with an unknown tier must stop a push`);
    }
  }

  // The flashing rule reads shorthand and longhand, and leaves slow loops and finite ones alone.
  ok(fastLoops(".a{animation:blink .2s steps(2) infinite}").length === 1, "flashing: a 0.2s infinite shorthand should be caught");
  ok(fastLoops(".a{animation-name:x;animation-duration:150ms;animation-iteration-count:infinite}").length === 1, "flashing: a 150ms infinite longhand should be caught");
  ok(fastLoops(".a{animation:spin 1s linear infinite}.b{animation:blink .2s 3}@media (x){.c{animation:p .34s infinite}}").length === 0, "flashing: a slow loop, a finite one and exactly 0.34s should pass");

  // A showcase that does everything right.
  {
    const dir = showcase();
    const r = run(dir, ["--tier", "showcase"]);
    ok(r.code === 0 && r.out.ready, `showcase pass: expected ready, blockers were ${blockerIds(r).join("; ")}`);
    ok(r.out.tier === "showcase", "showcase pass: the JSON should say showcase");
    for (const id of ["js-budget", "css-budget", "reduced-motion", "flashing"]) expect(r.out, id, null, "pass");
    expect(r.out, "js-off", "/", "pass");
    expect(r.out, "reduced-motion-live", "/", "pass");
    ok(!find(r.out, "controls-named"), "showcase pass: the interactive-only control check ran on a showcase");
    ok(/showcase tier/.test(check(dir, "--no-browser", "--tier", "showcase").stdout), "showcase pass: the human header should name the tier");
    // The same site read as a brochure keeps the brochure's own limit on inline script, and runs no tier check.
    const asBrochure = run(dir, ["--tier", "brochure"]);
    ok(!find(asBrochure.out, "js-budget") && !find(asBrochure.out, "js-off"), "showcase pass: a brochure run should carry no tier check");
  }

  // Reduced motion: animation with no way to turn it off.
  {
    const r = run(showcase({ "styles.css": (c) => c + MOTION.replace(/@media \(prefers-reduced-motion[^\n]*\n/, "") }), ["--tier", "showcase"]);
    mustBlock(r, "reduced-motion", "showcase without prefers-reduced-motion");
    ok(r.code === 1, "showcase without prefers-reduced-motion should exit 1");
    const live = run(showcase({ "styles.css": (c) => c + MOTION.replace(/@media \(prefers-reduced-motion[^\n]*\n/, "") }), ["--tier", "showcase"]);
    mustBlock(live, "reduced-motion-live", "an infinite animation left running under reduced motion");
  }
  // Flashing.
  mustBlock(run(showcase({ "styles.css": (c) => c + "\n.btn { animation: drift 0.2s linear infinite; }\n" }), ["--tier", "showcase", "--no-browser"]), "flashing", "a 0.2s infinite loop");
  // A reveal that stays hidden once reduced motion is asked for.
  {
    const css = "\n.reveal { opacity: 0; transition: opacity 1s; }\n.has-js .reveal.in { opacity: 1; }\n@media (prefers-reduced-motion: reduce) { .reveal { transition: none; } }\n";
    const stuck = showcase({ "styles.css": (c) => c + css, "index.html": (h) => h.replace("<p>Eggs the way", '<p class="reveal">Eggs the way') });
    mustBlock(run(stuck, ["--tier", "showcase"]), "reduced-motion-live", "a reveal that never plays under reduced motion");
  }

  // A third-party script, with and without the browser.
  {
    const dir = showcase({ "index.html": (h) => h.replace("</body>", '<script src="https://cdn.example.invalid/lib.js" defer></script>\n</body>') });
    const r = run(dir, ["--tier", "showcase"]);
    mustBlock(r, "external", "a third-party script");
    mustBlock(r, "live-requests", "a third-party script, seen on the wire");
    ok(r.code === 1, "a third-party script should exit 1 in a showcase");
  }

  // The script budget.
  {
    const near = run(showcase({ "js/app.js": APP + heavy(96000) }), ["--tier", "showcase", "--no-browser"]);
    expect(near.out, "js-budget", null, "warn", "about 48 KB gzipped");
    ok(near.code === 0, "a showcase between 45 and 60 KB gzipped should still be ready");
    const over = run(showcase({ "js/app.js": APP + heavy(200000) }), ["--tier", "showcase", "--no-browser"]);
    expect(over.out, "js-budget", null, "block", "over 180 KB raw and 60 KB gzipped");
    ok(over.code === 1, "a showcase with too much script should exit 1");
    // The same script is inside the interactive budget, and inline script counts too.
    const roomy = run(showcase({ "js/app.js": APP + heavy(200000) }), ["--tier", "interactive", "--no-browser"]);
    ok(find(roomy.out, "js-budget")?.status !== "block", "200 KB of script should fit the interactive budget");
    const inline = run(tierSite({ "index.html": withScript(`<script>${heavy(200000)}</script>`) }), ["--tier", "showcase", "--no-browser"]);
    expect(inline.out, "js-budget", null, "block", "inline script counts toward the budget");
    const tooMuch = run(showcase({ "js/app.js": APP + heavy(500000) }), ["--tier", "interactive", "--no-browser"]);
    expect(tooMuch.out, "js-budget", null, "block", "over 450 KB raw");
    // gzip small, raw large: 200 KB of repetition is far under 60 KB gzipped and still over 180 KB raw.
    const rawOnly = run(showcase({ "js/app.js": APP + "// pad pad pad pad pad pad pad pad\n".repeat(7000) }), ["--tier", "showcase", "--no-browser"]);
    expect(rawOnly.out, "js-budget", null, "block", "raw size alone is enough to block");
  }

  // The stylesheet budget.
  {
    const filler = ".x { color: #111; }\n".repeat(4000);
    const big = run(showcase({ "styles.css": (c) => c + filler.slice(0, 20 * 2800) }), ["--tier", "showcase", "--no-browser"]);
    expect(big.out, "css-budget", null, "warn", "about 56 KB, over 48 and under 64");
    const huge = run(showcase({ "styles.css": (c) => c + filler }), ["--tier", "showcase", "--no-browser"]);
    expect(huge.out, "css-budget", null, "block", "80 KB is over 64 KB");
    const asBrochure = run(showcase({ "styles.css": (c) => c + filler }), ["--no-browser"]);
    ok(!find(asBrochure.out, "css-budget"), "the css budget should not exist in a brochure run");
    ok(/styles\.css is \d+ KB and the contract says under 25 KB/.test(JSON.stringify(find(asBrochure.out, "sizes"))), "a brochure should still be told about a stylesheet over 25 KB");
  }

  // With JavaScript off.
  {
    const hide = showcase({ "styles.css": (c) => c + ".hero h1 { opacity: 0; }\n.has-js .hero h1 { opacity: 1; }\n" });
    mustBlock(run(hide, ["--tier", "showcase"]), "js-off", "an h1 that is only shown by script");
    const blank = tierSite({
      "index.html": (h) => h.replace(/<main id="main">[\s\S]*<\/main>/, '<main id="main"><section id="hero" class="hero"><div class="hold"><div id="app"></div></div></section></main>').replace("</body>", '<script src="js/app.js" defer></script>\n</body>'),
      "js/app.js": 'document.getElementById("app").innerHTML = "<h1>Breakfast from seven, two minutes from the station.</h1><p>Eggs the way you asked for them, bread from the bakery on the corner and coffee that comes back.</p>";\n',
    });
    mustBlock(run(blank, ["--tier", "showcase"]), "js-off", "a page the script draws");
  }

  // Phone length: a showcase may run longer than a brochure.
  {
    const tall = (px) => `\n@media (max-width: 800px) { #services { min-height: ${px}px; } }\n`;
    const mid = showcase({ "styles.css": (c) => c + tall(3300) });
    const asBrochure = run(mid, ["--tier", "brochure"]);
    ok(["warn", "block"].includes(find(asBrochure.out, "height", "/")?.status), `height: 3,300px of services should be too long for a brochure, got ${find(asBrochure.out, "height", "/")?.status}`);
    const asShowcase = run(mid, ["--tier", "showcase"]);
    expect(asShowcase.out, "height", "/", "pass", "a longer page is fine up to 6,500px");
    const warn = run(showcase({ "styles.css": (c) => c + tall(5000) }), ["--tier", "showcase"]);
    expect(warn.out, "height", "/", "warn", "between 6,500 and 8,500px");
    const block = run(showcase({ "styles.css": (c) => c + tall(7000) }), ["--tier", "showcase"]);
    expect(block.out, "height", "/", "block", "over 8,500px");
  }

  // Interactive.
  {
    const CALC = `<section id="calculator" aria-labelledby="calc-h">
  <div class="hold">
    <h2 id="calc-h">Work out your order</h2>
    <label for="qty">How many coffees</label>
    <input id="qty" type="number" min="1" value="2">
    <button type="button" id="go">Work out the price</button>
    <button type="button" aria-label="Clear the order" id="clear"><span aria-hidden="true">x</span></button>
    <p id="total" role="status">Two coffees come to $9.</p>
    <canvas id="steam" width="40" height="40" aria-hidden="true"></canvas>
  </div>
</section>
`;
    const CALC_JS = `${APP}const total = document.getElementById("total");
document.getElementById("go").addEventListener("click", () => { total.textContent = "Coffees: " + document.getElementById("qty").value * 4.5; });
const canvas = document.getElementById("steam"); const ctx = canvas.getContext("2d"); let on = true;
const frame = () => { if (on) { ctx.clearRect(0, 0, 40, 40); requestAnimationFrame(frame); } };
new IntersectionObserver((e) => { on = e[0].isIntersecting; if (on) frame(); }).observe(canvas);
document.addEventListener("visibilitychange", () => { on = !document.hidden; });
`;
    const interactive = (extra = {}) => showcase({ "index.html": (h) => withScript('<script src="js/app.js" defer></script>')(h.replace('<section id="cta">', CALC + '<section id="cta">')), "js/app.js": CALC_JS, ...extra });
    const pass = run(interactive(), ["--tier", "interactive"]);
    ok(pass.code === 0 && pass.out.ready, `interactive pass: expected ready, blockers were ${blockerIds(pass).join("; ")}`);
    expect(pass.out, "controls-named", "/", "pass");
    expect(pass.out, "controls-named-live", "/", "pass");
    expect(pass.out, "interactive-errors", "/", "pass");
    expect(pass.out, "offscreen-pause", null, "pass");
    expect(pass.out, "js-off", "/", "pass");

    const noPause = run(interactive({ "js/app.js": CALC_JS.replace(/new IntersectionObserver[^\n]*\n/, "frame();\n").replace(/document\.addEventListener\("visibilitychange"[^\n]*\n/, "") }), ["--tier", "interactive", "--no-browser"]);
    expect(noPause.out, "offscreen-pause", null, "warn", "requestAnimationFrame with no IntersectionObserver or visibilitychange");
    ok(noPause.code === 0, "a loop that never pauses should warn, not block");
    const rafOnly = run(showcase({ "js/app.js": APP + "const f = () => requestAnimationFrame(f); f();\n" }), ["--tier", "interactive", "--no-browser"]);
    expect(rafOnly.out, "offscreen-pause", null, "warn", "a bare requestAnimationFrame loop");
    const showcaseOnly = run(showcase({ "js/app.js": APP + "const f = () => requestAnimationFrame(f); f();\n" }), ["--tier", "showcase", "--no-browser"]);
    ok(!find(showcaseOnly.out, "offscreen-pause"), "the off-screen pause check should be interactive only");

    const unnamed = run(interactive({ "index.html": (h) => withScript('<script src="js/app.js" defer></script>')(h.replace('<section id="cta">', CALC.replace('<label for="qty">How many coffees</label>', "").replace(' aria-label="Clear the order"', "").replace("Work out the price", "") + '<section id="cta">')) }), ["--tier", "interactive"]);
    mustBlock(unnamed, "controls-named", "an input with no label and one button with no name, and one with only a glyph that is text");
    ok((find(unnamed.out, "controls-named", "/")?.findings ?? []).length === 2, `controls-named: expected 2 findings, got ${(find(unnamed.out, "controls-named", "/")?.findings ?? []).length}`);
    ok(unnamed.code === 1, "an unlabeled control should exit 1");
    const showcaseUnnamed = run(showcase({ "index.html": (h) => h.replace('<section id="cta">', '<button type="button"></button><section id="cta">') }), ["--tier", "showcase", "--no-browser"]);
    ok(!find(showcaseUnnamed.out, "controls-named"), "the control-name check should be interactive only");

    const liveUnnamed = interactive({ "js/app.js": CALC_JS + 'document.getElementById("clear").insertAdjacentHTML("afterend", "<button type=\\"button\\" id=\\"drawn\\"></button>");\n' });
    mustBlock(run(liveUnnamed, ["--tier", "interactive"]), "controls-named-live", "a button the script draws with no name");

    const throws = interactive({ "js/app.js": CALC_JS + 'document.getElementById("go").addEventListener("click", () => { throw new Error("boom"); });\n' });
    mustBlock(run(throws, ["--tier", "interactive"]), "interactive-errors", "a click handler that throws");
    const logs = interactive({ "js/app.js": CALC_JS + 'console.error("calculator failed to start");\n' });
    mustBlock(run(logs, ["--tier", "interactive"]), "interactive-errors", "a console.error on load");
    const network = interactive({ "site.json": '{"tier":"interactive"}', "js/app.js": CALC_JS + 'document.getElementById("go").addEventListener("click", () => { fetch("https://outside.invalid/data?private=owner").catch(() => {}); });\n' });
    const offline = run(network);
    mustBlock(offline, "live-requests", "a calculator which tries to send a request only when clicked");
    const requests = find(offline.out, "live-requests", "/")?.findings?.join(" ") ?? "";
    ok(requests.includes("outside.invalid") && !requests.includes("private=owner"), "a blocked request should name the destination without its query string");

    const over = run(interactive({ "js/app.js": CALC_JS + heavy(500000) }), ["--tier", "interactive", "--no-browser"]);
    expect(over.out, "js-budget", null, "block", "over the interactive raw budget");
    const warnOnly = run(interactive({ "js/app.js": CALC_JS + heavy(260000) }), ["--tier", "interactive", "--no-browser"]);
    expect(warnOnly.out, "js-budget", null, "warn", "about 130 KB gzipped is over 120 and under 150");
    const noMotion = run(interactive({ "styles.css": (c) => c + MOTION.replace(/@media \(prefers-reduced-motion[^\n]*\n/, "") }), ["--tier", "interactive", "--no-browser"]);
    expect(noMotion.out, "reduced-motion", null, "block", "interactive inherits the reduced-motion rule");
  }

  for (const d of made) fs.rmSync(d, { recursive: true, force: true });
}

// -- Mode from the Build line ---------------------------------------------
const help = spawnSync(process.execPath, [path.join(HERE, "check.mjs"), "--help"], { cwd: ROOT, encoding: "utf8" });
ok(/dist\//.test(help.stdout), "the usage text does not mention dist/");
ok(/--shots/.test(help.stdout) && /--fixes/.test(help.stdout), "the usage text does not mention --shots and --fixes");

if (failures.length) {
  console.log(`\n${failures.length} assertion${failures.length === 1 ? "" : "s"} failed:`);
  for (const f of failures) console.log(`  - ${f}`);
  process.exit(1);
}
console.log(`\nchecker tests: good-site SITE READY (${g.checks.length} checks, ${g.warnings} warnings), bad-site ${b.blockers} blockers and ${b.warnings} warnings, every expected id and status seen${g.meta?.renderMs ? `; browser ${g.meta.renderMs} ms for ${g.meta.pagesRendered} pages` : ""}`);
