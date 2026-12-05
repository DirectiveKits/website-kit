#!/usr/bin/env node
// The updater's own test.
//
//   node tools/update-kit.test.mjs       or: npm run test:update-kit
//
// It builds a throwaway project in the system temp folder, with a copy of
// tools/update-kit.mjs inside it, and updates it from a throwaway newer
// version. Nothing here touches the real project.
//
// What it asserts is the list of promises the updater makes:
//
//   - a dry run writes nothing
//   - an owner's files are never written, whatever they are called
//   - an engine file the owner edited is kept as .mine before it is replaced
//   - package.json is merged, so an activated Astro survives an update
//   - nothing is ever deleted
//   - it refuses over uncommitted work, a wrong kit, and a version that is
//     not newer
//
// Exit code 1 on any failed assertion, with one line per failure.

import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import process from "node:process";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

import { mergePackageJson } from "./update-kit.mjs";

const HERE = path.dirname(fileURLToPath(import.meta.url));

const failures = [];
const ok = (cond, what) => {
  if (!cond) failures.push(what);
};
const eq = (a, b, what) => ok(JSON.stringify(a) === JSON.stringify(b), `${what}\n      wanted ${JSON.stringify(b)}\n      got    ${JSON.stringify(a)}`);

const write = (file, text) => {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, text);
};
const read = (file) => fs.readFileSync(file, "utf8");

const git = (cwd, args) =>
  spawnSync("git", ["-c", "user.name=Kit Test", "-c", "user.email=kit@example.invalid", ...args], {
    cwd,
    encoding: "utf8",
    windowsHide: true,
  });

const updater = (cwd, args) =>
  spawnSync(process.execPath, [path.join(cwd, "tools", "update-kit.mjs"), ...args], {
    cwd,
    encoding: "utf8",
    maxBuffer: 64 * 1024 * 1024,
    windowsHide: true,
  });

const MANIFEST = (version) => ({
  id: "website-kit",
  name: "Directive Website Kit",
  version,
  tag: `v${version}`,
  tagPrefix: "v",
  upstream: "https://example.invalid/kit.git",
  enginePaths: ["AGENTS.md", "KIT-VERSION", "kit-manifest.json", "docs", "tools", "templates/bold-trade"],
  mergePaths: {
    "package.json": {
      replaceKeys: ["version", "engines"],
      mergeEntries: { scripts: ["check", "test", "retired"], devDependencies: ["playwright"] },
    },
  },
  derivedPaths: { "package-lock.json": { regenerate: "npm install --package-lock-only" } },
  ownerPaths: ["content", "site", "PROGRESS.md"],
});

/** A kit folder at `dir`, at `version`. The updater's copy goes in with it. */
const makeKit = (dir, version, extra = {}) => {
  write(path.join(dir, "KIT-VERSION"), `website-kit ${version}\n`);
  write(path.join(dir, "kit-manifest.json"), `${JSON.stringify({ ...MANIFEST(version), ...extra.manifest }, null, 2)}\n`);
  write(path.join(dir, "AGENTS.md"), extra.agents ?? `# Website Kit ${version}\n`);
  write(path.join(dir, "docs", "pages.md"), `pages, ${version}\n`);
  write(path.join(dir, "templates", "bold-trade", "index.html"), `<!doctype html><title>${version}</title>\n`);
  write(path.join(dir, "tools", "check.mjs"), `// checker ${version}\n`);
  fs.copyFileSync(path.join(HERE, "update-kit.mjs"), path.join(dir, "tools", "update-kit.mjs"));
  write(path.join(dir, "package.json"), `${JSON.stringify(extra.pkg ?? {
    name: "directive-website-kit",
    version,
    private: true,
    type: "module",
    engines: { node: ">=20.19.0" },
    scripts: { check: `node tools/check.mjs ${version}`, test: "node tools/check.test.mjs" },
    devDependencies: { playwright: version === "1.0.0" ? "1.63.0" : "1.64.0" },
  }, null, 2)}\n`);
};

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "webkit-update-"));
const at = (name) => path.join(tmp, name);

// ---------------------------------------------------------------------------
// mergePackageJson on its own: the Astro owner's file
// ---------------------------------------------------------------------------
{
  const rule = MANIFEST("1.1.0").mergePaths["package.json"];
  const owner = JSON.stringify(
    {
      name: "directive-website-kit",
      version: "1.0.0",
      engines: { node: ">=20.19.0" },
      scripts: { check: "node tools/check.mjs", test: "node tools/check.test.mjs", retired: "node tools/gone.mjs", build: "astro build", dev: "astro dev" },
      devDependencies: { playwright: "1.63.0", astro: "7.3.2" },
    },
    null,
    2,
  );
  const incoming = JSON.stringify(
    {
      name: "directive-website-kit",
      version: "1.1.0",
      engines: { node: ">=22.0.0" },
      scripts: { check: "node tools/check.mjs --new", test: "node tools/check.test.mjs" },
      devDependencies: { playwright: "1.64.0" },
    },
    null,
    2,
  );
  const merged = mergePackageJson(owner, incoming, rule);
  const after = JSON.parse(merged.text);
  eq(after.devDependencies.astro, "7.3.2", "merge: the owner's astro devDependency survives an update");
  eq(after.scripts.build, "astro build", "merge: the owner's build script survives an update");
  eq(after.scripts.dev, "astro dev", "merge: the owner's dev script survives an update");
  eq(after.devDependencies.playwright, "1.64.0", "merge: the kit's playwright pin moves");
  eq(after.scripts.check, "node tools/check.mjs --new", "merge: the kit's own script moves");
  eq(after.version, "1.1.0", "merge: the kit's version field moves");
  eq(after.engines.node, ">=22.0.0", "merge: the kit's engines field moves");
  ok(!("retired" in after.scripts), "merge: a kit script the new version dropped is removed");
  ok(merged.depsChanged === true, "merge: a changed dependency is reported, so the lock can be regenerated");
  eq(after.name, "directive-website-kit", "merge: a field the manifest does not name is left alone");
}

// ---------------------------------------------------------------------------
// A project on 1.0.0, in git, with the installed tag, an edited engine file
// and an activated generator. Updated from an unzipped 1.1.0 folder.
// ---------------------------------------------------------------------------

const project = at("project");
makeKit(project, "1.0.0");
write(path.join(project, "content", "brief.md"), "the owner's brief\n");
write(path.join(project, "site", "index.html"), "<!doctype html><title>the owner's site</title>\n");
write(path.join(project, "PROGRESS.md"), "# Progress\nBuild: astro\n");
write(path.join(project, "packs", "forms", "SKILL.md"), "a pack they added\n");
git(project, ["init", "-q", "-b", "main"]);
git(project, ["add", "-A"]);
git(project, ["commit", "-qm", "kit 1.0.0"]);
git(project, ["tag", "v1.0.0"]);

// They turned the generator on, and somebody edited a kit file.
const pkg = JSON.parse(read(path.join(project, "package.json")));
pkg.devDependencies.astro = "7.3.2";
pkg.scripts.build = "astro build";
pkg.scripts.dev = "astro dev";
write(path.join(project, "package.json"), `${JSON.stringify(pkg, null, 2)}\n`);
write(path.join(project, "docs", "pages.md"), "pages, 1.0.0, with a note somebody added\n");
git(project, ["add", "-A"]);
git(project, ["commit", "-qm", "astro on, docs edited"]);

const newer = at("newer");
makeKit(newer, "1.1.0");
write(path.join(newer, "docs", "hosts.md"), "a guide the new version adds\n");

// --- refuses over uncommitted work -----------------------------------------
write(path.join(project, "site", "index.html"), "<!doctype html><title>edited, not committed</title>\n");
{
  const r = updater(project, ["--from", newer]);
  ok(r.status === 1, "refuses over uncommitted work: exit 1");
  ok(/uncommitted/i.test(r.stderr), "refuses over uncommitted work: says so");
  ok(read(path.join(project, "AGENTS.md")).includes("1.0.0"), "refuses over uncommitted work: wrote nothing");
}
git(project, ["add", "-A"]);
git(project, ["commit", "-qm", "site edit"]);

// --- dry run ----------------------------------------------------------------
{
  const r = updater(project, ["--from", newer, "--dry-run", "--json"]);
  ok(r.status === 0, `dry run: exit 0 (got ${r.status})\n      ${r.stderr}`);
  const out = JSON.parse(r.stdout.slice(r.stdout.indexOf("{")));
  ok(out.dryRun === true && out.wrote === false, "dry run: writes nothing");
  ok(out.add.includes("docs/hosts.md"), "dry run: names the file the new version adds");
  ok(out.overwrite.includes("AGENTS.md"), "dry run: names a file it would overwrite");
  ok(out.mine.includes("docs/pages.md"), "dry run: names the edited file it would keep as .mine");
  ok(out.same.includes("tools/update-kit.mjs"), "dry run: names an identical file as left alone");
  ok(!out.add.concat(out.overwrite).some((p) => p.startsWith("content/") || p.startsWith("site/") || p === "PROGRESS.md" || p.startsWith("packs/")), "dry run: touches nothing of the owner's");
  ok(read(path.join(project, "AGENTS.md")).includes("1.0.0"), "dry run: AGENTS.md still the old one");
  ok(!fs.existsSync(path.join(project, "docs", "hosts.md")), "dry run: the new guide was not written");
}

// --- the real thing ---------------------------------------------------------
{
  const r = updater(project, ["--from", newer, "--json"]);
  ok(r.status === 0, `update: exit 0 (got ${r.status})\n      ${r.stderr}`);
  const out = JSON.parse(r.stdout.slice(r.stdout.indexOf("{")));
  ok(out.wrote === true, "update: says it wrote");

  ok(read(path.join(project, "AGENTS.md")).includes("1.1.0"), "update: the engine file is the new one");
  ok(read(path.join(project, "KIT-VERSION")).includes("1.1.0"), "update: KIT-VERSION reads the new version");
  ok(fs.existsSync(path.join(project, "docs", "hosts.md")), "update: a guide the new version added arrived");
  ok(read(path.join(project, "templates", "bold-trade", "index.html")).includes("1.1.0"), "update: a kit design is replaced");

  ok(fs.existsSync(path.join(project, "docs", "pages.md.mine")), "update: the edited engine file is kept as .mine");
  ok(read(path.join(project, "docs", "pages.md.mine")).includes("somebody added"), "update: .mine holds what they wrote");
  ok(read(path.join(project, "docs", "pages.md")).includes("pages, 1.1.0"), "update: the new version is the one in use");

  eq(read(path.join(project, "content", "brief.md")), "the owner's brief\n", "update: content/ untouched");
  ok(read(path.join(project, "site", "index.html")).includes("edited, not committed"), "update: site/ untouched");
  eq(read(path.join(project, "PROGRESS.md")), "# Progress\nBuild: astro\n", "update: PROGRESS.md untouched");
  ok(fs.existsSync(path.join(project, "packs", "forms", "SKILL.md")), "update: a pack is not deleted");

  const after = JSON.parse(read(path.join(project, "package.json")));
  eq(after.devDependencies.astro, "7.3.2", "update: the activated Astro survives");
  eq(after.scripts.build, "astro build", "update: npm run build still exists");
  eq(after.devDependencies.playwright, "1.64.0", "update: the kit's playwright pin moved");
  eq(after.scripts.check, "node tools/check.mjs 1.1.0", "update: the kit's own script moved");

  ok(!fs.existsSync(path.join(project, ".kit-backup-1.0.0")), "update: no backup folder when there is a tag to compare against");
}

// --- refuses a version that is not newer, and the wrong kit -----------------
{
  git(project, ["add", "-A"]);
  git(project, ["commit", "-qm", "kit 1.1.0"]);
  const r = updater(project, ["--from", newer]);
  ok(r.status === 1 && /not newer/i.test(r.stderr), "refuses a version that is not newer");

  const other = at("other-kit");
  makeKit(other, "9.0.0");
  write(path.join(other, "KIT-VERSION"), "other-kit 9.0.0\n");
  const r2 = updater(project, ["--from", other]);
  ok(r2.status === 1 && /different kits/i.test(r2.stderr), "refuses a different kit");
}

// ---------------------------------------------------------------------------
// No baseline: a downloaded zip with no git history of the old version
// ---------------------------------------------------------------------------
{
  const plain = at("plain");
  makeKit(plain, "1.0.0");
  write(path.join(plain, "content", "brief.md"), "the owner's brief\n");
  write(path.join(plain, "docs", "pages.md"), "pages, 1.0.0, edited\n");
  const r = updater(plain, ["--from", newer, "--json"]);
  ok(r.status === 0, `no baseline: exit 0 (got ${r.status})\n      ${r.stderr}`);
  const out = JSON.parse(r.stdout.slice(r.stdout.indexOf("{")));
  eq(out.backup, ".kit-backup-1.0.0", "no baseline: a backup folder is made and named");
  ok(read(path.join(plain, ".kit-backup-1.0.0", "docs", "pages.md")).includes("edited"), "no baseline: the backup holds what was here");
  ok(read(path.join(plain, "docs", "pages.md")).includes("1.1.0"), "no baseline: the new version is in place");
  eq(read(path.join(plain, "content", "brief.md")), "the owner's brief\n", "no baseline: content/ untouched");
}

// ---------------------------------------------------------------------------
// From a tag in the repository, which is the path a clone of the repository takes
// ---------------------------------------------------------------------------
{
  const repo = at("repo");
  makeKit(repo, "1.0.0");
  write(path.join(repo, "content", "brief.md"), "the owner's brief\n");
  git(repo, ["init", "-q", "-b", "main"]);
  git(repo, ["add", "-A"]);
  git(repo, ["commit", "-qm", "kit 1.0.0"]);
  git(repo, ["tag", "v1.0.0"]);
  // The new version arrives as a tag, the way a fetch from upstream leaves it.
  makeKit(repo, "1.2.0");
  git(repo, ["add", "-A"]);
  git(repo, ["commit", "-qm", "kit 1.2.0"]);
  git(repo, ["tag", "v1.2.0"]);
  git(repo, ["reset", "-q", "--hard", "v1.0.0"]);

  const r = updater(repo, ["--no-fetch", "--json"]);
  ok(r.status === 0, `from a tag: exit 0 (got ${r.status})\n      ${r.stderr}`);
  const out = JSON.parse(r.stdout.slice(r.stdout.indexOf("{")));
  eq(out.source, "v1.2.0", "from a tag: took the newest tag");
  ok(read(path.join(repo, "AGENTS.md")).includes("1.2.0"), "from a tag: the engine file moved");
  eq(read(path.join(repo, "content", "brief.md")), "the owner's brief\n", "from a tag: content/ untouched");
}

// ---------------------------------------------------------------------------

fs.rmSync(tmp, { recursive: true, force: true });

if (failures.length) {
  console.log(`\n${failures.length} FAILED\n`);
  for (const f of failures) console.log(`  - ${f}`);
  process.exit(1);
}
console.log("\nupdate-kit: all assertions passed");
