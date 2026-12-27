// Exercise the real CLI in isolated copies, including paths with spaces.
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { designs, initialDraft, colourRules } from "../tools/studio-model.mjs";

const root = fileURLToPath(new URL("../", import.meta.url));
const read = file => fs.readFileSync(file, "utf8");
const link = (target, name) => fs.symlinkSync(target, name, process.platform === "win32" ? "junction" : "dir");

function kit(t, design = designs[0]) {
  const temp = fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()), "website-studio-"));
  t.after(() => fs.rmSync(temp, { recursive: true, force: true }));
  const copy = path.join(temp, "My kit");
  const site = path.join(copy, "site");
  const source = path.join(copy, design.folder);
  fs.mkdirSync(path.join(copy, "tools"), { recursive: true });
  for (const file of ["studio.mjs", "studio-model.mjs", "fresh-site.mjs"]) {
    fs.copyFileSync(path.join(root, "tools", file), path.join(copy, "tools", file));
  }
  fs.cpSync(path.join(root, design.folder), source, { recursive: true });
  fs.writeFileSync(path.join(copy, "PROGRESS.md"), "Owner's bookmark");
  const file = path.join(temp, "Private draft.json");
  const draft = { ...initialDraft(design.id), brand: "Rae & Jo", headline: "From the river", lead: "Fresh every week.", palette: 1 };
  fs.writeFileSync(file, JSON.stringify(draft));
  const run = (input = file) => {
    const result = spawnSync(process.execPath, [path.join(copy, "tools/studio.mjs"), "init", input],
      { cwd: temp, windowsHide: true, encoding: "utf8" });
    assert.ifError(result.error);
    assert.equal(read(path.join(copy, "PROGRESS.md")), "Owner's bookmark");
    assert.deepEqual(fs.readdirSync(copy).filter(name => name.startsWith(".studio-")), []);
    return result;
  };
  return { source, site, file, draft, run, temp };
}

for (const design of designs) {
  test(design.id + " uses the local design, including secondary pages, fonts and 404", t => {
    const { source, site, file, draft, run } = kit(t, design);
    if (design.id !== "interactive") fs.mkdirSync(site);
    if (design.id === "brochure") fs.writeFileSync(path.join(site, ".gitkeep"), "");
    const files = fs.readdirSync(source, { recursive: true }).filter(name =>
      fs.statSync(path.join(source, name)).isFile() && !["README.md", "site.json"].includes(name));
    fs.writeFileSync(path.join(source, "private.txt"), "Owner's notes");
    fs.writeFileSync(path.join(source, "other.js"), "unrelated()");
    const result = run(path.basename(file));
    assert.equal(result.status, 0, result.stderr);
    assert.match(result.stdout, /SAMPLE/);
    assert.match(result.stdout, /check\.mjs/);
    assert.deepEqual(JSON.parse(read(path.join(site, "site.json"))), { tier: design.id, template: path.basename(design.folder) });
    assert.equal(read(file), JSON.stringify(draft));
    const output = fs.readdirSync(site, { recursive: true }).filter(name => fs.statSync(path.join(site, name)).isFile());
    assert.deepEqual(output.sort(), [...files, "site.json"].sort());
    for (const name of files) {
      const target = path.join(site, name);
      if (name.endsWith(".html")) assert.match(read(target), /Rae &amp; Jo/);
      else if (name.endsWith(".css")) assert.ok(read(target).includes(colourRules(draft)));
      else assert.deepEqual(fs.readFileSync(target), fs.readFileSync(path.join(source, name)));
    }
    const home = read(path.join(site, "index.html"));
    assert.ok(home.includes(draft.headline) && home.includes(draft.lead));
    assert.ok(read(path.join(source, "index.html")).includes(design.brand));
    assert.equal(run().status, 1, "a second import must stop");
    assert.equal(read(path.join(site, "index.html")), home);
  });
}

test("draft text stays literal even when it resembles HTML or replacement syntax", t => {
  const { site, file, draft, run } = kit(t);
  fs.writeFileSync(file, JSON.stringify({ ...draft, brand: 'A "quote"', headline: "<script>text</script> $&" }));
  const result = run();
  assert.equal(result.status, 0, result.stderr);
  const home = read(path.join(site, "index.html"));
  assert.ok(home.includes("A &quot;quote&quot;"));
  assert.ok(home.includes("&lt;script&gt;text&lt;/script&gt; $&amp;"));
  assert.ok(!home.includes("<script>text</script>"));
});

test("bad input cannot choose a file, inject code or leak a private JSON snippet", t => {
  const { site, file, draft, run } = kit(t);
  for (const invalid of [
    { version: 2 }, { tier: "../" }, { palette: 20 }, { palette: "red" }, { brand: "  " },
    { lead: "line\nbreak" }, { headline: "A".repeat(53) }, { emphasis: "unexpected" },
    { folder: "../" }, { html: "<script>" }, { script: "run()" },
  ]) {
    fs.writeFileSync(file, JSON.stringify({ ...draft, ...invalid }));
    assert.equal(run().status, 1, JSON.stringify(invalid));
  }
  for (const bad of ['{"private text": oops}', "x".repeat(16385), Buffer.from([0xff]), "null"]) {
    fs.writeFileSync(file, bad);
    const result = run();
    assert.equal(result.status, 1);
    assert.doesNotMatch(result.stderr, /private text/);
  }
  assert.ok(!fs.existsSync(site));
});

test("preserves the owner's work, including a nonempty .gitkeep", t => {
  const { site, run } = kit(t);
  fs.mkdirSync(site);
  const keep = path.join(site, ".gitkeep");
  fs.writeFileSync(keep, "mine");
  assert.equal(run().status, 1);
  assert.equal(read(keep), "mine");
  fs.writeFileSync(keep, "");
  fs.writeFileSync(path.join(site, "notes.txt"), "leave this");
  assert.equal(run().status, 1);
  assert.equal(read(path.join(site, "notes.txt")), "leave this");
  assert.deepEqual(fs.readdirSync(site).sort(), [".gitkeep", "notes.txt"]);
});

test("an incomplete design leaves the fresh site untouched", t => {
  const { site, source, run } = kit(t);
  fs.mkdirSync(site);
  fs.writeFileSync(path.join(site, ".gitkeep"), "");
  fs.unlinkSync(path.join(source, "styles.css"));
  assert.equal(run().status, 1);
  assert.deepEqual(fs.readdirSync(site), [".gitkeep"]);
});

test("rejects linked destinations, draft directories and nested design folders", t => {
  const { temp, file, site, source, run } = kit(t);
  const outside = path.join(temp, "Other");
  fs.mkdirSync(outside);
  try {
    link(outside, site);
  } catch (error) {
    if (error.code === "EPERM" && process.platform === "win32") return t.skip("Windows denied creation of the test junction");
    throw error;
  }
  assert.equal(run().status, 1);
  assert.deepEqual(fs.readdirSync(outside), []);
  fs.unlinkSync(site);
  fs.copyFileSync(file, path.join(outside, "draft.json"));
  const downloads = path.join(temp, "Downloads");
  link(outside, downloads);
  assert.equal(run(path.join(downloads, "draft.json")).status, 1);
  const page = path.join(source, "page");
  fs.renameSync(page, path.join(outside, "page"));
  link(path.join(outside, "page"), page);
  assert.equal(run().status, 1);
  assert.ok(!fs.existsSync(site));
});
