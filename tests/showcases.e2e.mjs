// node tests/showcases.e2e.mjs
// Exercise the actual files below a subdirectory. The kit's normal page
// checker covers root-relative 404s and static quality on the standalone site.
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";
import { ORIGIN, serveFolder } from "../tools/check-browser.mjs";

const serve = serveFolder(fileURLToPath(new URL("../", import.meta.url)));
const browser = await chromium.launch();
const errors = [];
const open = async (name, search, options = {}) => {
  const base = ORIGIN + (name === "bold-trade" ? "/templates/" : "/showcases/") + name + "/";
  const page = await browser.newPage({
    viewport: { width: 1280, height: 800 }, reducedMotion: "reduce",
    serviceWorkers: "block", ...options,
  });
  page.setDefaultTimeout(5000);
  page.on("pageerror", e => errors.push(e.message));
  page.on("response", r => { if (!r.ok()) errors.push(r.status() + " " + r.url()); });
  await page.context().route(/^https?:/, route => {
    if (route.request().url().startsWith(base)) return serve(route);
    errors.push("Requested a file outside " + base + "  " + route.request().url());
    return route.abort();
  });
  // Accelerate timer checks while allowing the page to schedule real frames.
  await page.clock.install();
  await page.goto(base + search);
  return page;
};

const localOnly = async page => {
  assert.equal(await page.locator('a[href^="tel:"], a[href^="mailto:"], form').count(), 0);
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
  assert.equal(await page.locator("h1").isVisible(), true);
};
async function downloadText(page, selector) {
  const [file] = await Promise.all([page.waitForEvent("download"), page.click(selector)]);
  assert.match(file.suggestedFilename(), /^marlow-[a-z]+\.txt$/);
  return readFile(await file.path(), "utf8");
}

async function kestrel() {
  const page = await open("kestrel-audio", "?ref=preview&axis=30#dispersion");
  await localOnly(page);
  const plot = page.getByRole("slider");
  assert.equal(await page.textContent('[data-h="resp"]'), "−0.5 dB");
  await page.locator('[data-axis="30"]').press("ArrowRight");
  assert.equal(await page.getAttribute('[data-axis="60"]', "aria-pressed"), "true");
  assert.equal(await page.textContent('[data-h="resp"]'), "−1.3 dB");
  assert.match(await plot.getAttribute("aria-valuetext"), /−1.3 dB, 60°/);
  assert.equal(new URL(page.url()).searchParams.get("ref"), "preview");
  assert.equal(new URL(page.url()).hash, "#dispersion");
  await plot.press("End");
  await page.locator('[data-h="freq"]').getByText("20,000 Hz").waitFor();
  assert.equal(await page.textContent('[data-h="resp"]'), "−11.0 dB");
  await plot.press("Home");
  assert.equal(await plot.getAttribute("aria-valuenow"), "20");
  await page.reload();
  assert.equal(await page.textContent('[data-h="disp"]'), "60° room");
  assert.equal(await page.locator(".tone.is-on").count(), 0);
  assert.equal(await page.evaluate(() => document.getAnimations().length), 0);
  const assembly = page.locator("[data-assembly]");
  await assembly.click();
  assert.equal(await assembly.getAttribute("aria-pressed"), "true");
  await assembly.press("Enter");
  assert.equal(await assembly.getAttribute("aria-pressed"), "false");
  await page.click('[data-select-part="woofer"]');
  assert.ok(await page.locator('[data-part-note="woofer"]').isVisible());
  // Use the real Web Audio graph with a disconnected destination. This tests
  // the opt-in control and cut-off without playing sound on the test machine.
  await page.evaluate(() => {
    const Original = window.AudioContext;
    window.AudioContext = class extends Original {
      get destination() { return this.createGain(); }
    };
  });
  await page.click(".tone");
  assert.equal(await page.textContent(".tone"), "Stop tone");
  await page.clock.fastForward(5300);
  assert.match(await page.textContent(".tone"), /^Play /);
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.click('[data-axis="0"]');
  await page.waitForFunction(() => document.querySelector('[data-h="resp"]').textContent === "−0.2 dB");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.locator(".mast a[href='specs/']").click();
  await localOnly(page);
  await page.locator(".mast .mark").click();
  assert.match(page.url(), /\/kestrel-audio\/$/);
  await page.close();
}

async function marlow() {
  const page = await open("marlow-roasters", "?lot=washed&method=aeropress&cups=3&roast=medium#brew", {
    viewport: { width: 390, height: 844 },
  });
  await localOnly(page);
  assert.equal(await page.locator("#lot-list li:visible").count(), 2);
  assert.equal(await page.textContent("#r-cap"), "AeroPress, medium roast, 3 cups");
  assert.equal(await page.textContent("#r-water"), "675 ml");
  for (const method of ["aeropress", "batch", "pourover", "espresso"]) {
    await page.click('#method-seg [data-v="' + method + '"]');
    assert.equal(await page.locator(".vm:visible").count(), 1);
    assert.equal(await page.getAttribute(".vm:visible", "data-m"), method);
  }
  await page.click("#cups-dn");
  await page.click('#roast-seg [data-v="light"]');
  await page.reload();
  assert.equal(await page.textContent("#r-cap"), "Espresso, light roast, 2 cups");
  assert.equal(await page.textContent("#r-water"), "72 g");
  assert.equal(await page.textContent("#r-time"), "0:28");
  const recipe = await downloadText(page, "#save-recipe");
  assert.match(recipe, /Espresso, light roast, 2 cups/);
  assert.match(recipe, /Taper +36 g/);
  await page.click("#t-go");
  await page.clock.fastForward(3000);
  assert.match(await page.textContent("#clock"), /^0:0[34]/);
  assert.equal(await page.evaluate(() => document.getAnimations().length), 0);
  await page.click("#t-go");
  const paused = await page.textContent("#clock");
  await page.clock.fastForward(4000);
  assert.equal(await page.textContent("#clock"), paused);
  await page.click("#t-go");
  await page.clock.fastForward(30000);
  assert.equal(await page.textContent("#vcap"), "Done");
  await page.click("#t-reset");
  assert.equal(await page.textContent("#clock"), "0:00 / 0:28");
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.click("#t-go");
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  await page.waitForFunction(() => document.getElementById("t-go").textContent === "Resume");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.click('#proc [data-v="natural"]');
  assert.equal(await page.locator("#lot-list li:visible").count(), 1);
  await page.locator("#w-kg").press("End");
  await page.click('#fmt-seg [data-v="2.6"]');
  await page.reload();
  assert.equal(await page.textContent("#w-total"), "$1,528.00");
  assert.equal(new URL(page.url()).searchParams.get("lot"), "natural");
  assert.match(await downloadText(page, "#save-quote"), /Weekly total +\$1,528.00/);
  await page.locator(".mast a[href='wholesale/']").click();
  await localOnly(page);
  await page.locator(".band .btn").click();
  assert.match(page.url(), /\/marlow-roasters\/#estimate$/);
  await page.click('#flavours [data-v="cocoa"]');
  assert.equal(await page.textContent("#pick-name"), "Huehuetenango");
  await page.click("#brew-picked");
  assert.equal(await page.textContent("#r-lot"), "Huehuetenango");
  assert.match(await downloadText(page, "#save-recipe"), /Huehuetenango/);
  await page.close();
}

try {
  const brochure = await open("bold-trade", "");
  for (const width of [320, 390, 768, 991, 992, 1024, 1100, 1280, 1440]) {
    await brochure.setViewportSize({ width, height: 844 });
    await brochure.evaluate(async () => { await document.fonts.ready; });
    const scroll = await brochure.evaluate(() => document.documentElement.scrollWidth);
    assert.ok(scroll <= width, `Bold Trade at ${width}px needs ${scroll}px`);
  }
  await brochure.close();
  await kestrel();
  await marlow();
  for (const name of ["marlow-roasters", "kestrel-audio"]) {
    const page = await open(name, "", { javaScriptEnabled: false, viewport: { width: 320, height: 640 } });
    await localOnly(page);
    assert.equal(await page.locator("button:visible").count(), 0);
    if (name === "kestrel-audio") assert.ok(await page.locator("#assembly-drawing").isVisible());
    assert.equal(await page.locator(name === "kestrel-audio" ? ".fr-line" : "#r-dose").isVisible(), true);
    await page.close();
  }
  assert.deepEqual(errors, []);
  console.log("Showcases passed. Nested pages, keyboard and URL state, downloads, timers, reduced motion and script-free fallback.");
} finally {
  await browser.close();
}
