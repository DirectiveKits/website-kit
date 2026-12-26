// Bring a Studio draft into a fresh kit. The JSON supplies words and choices.
// Only the bundled design can supply files, links, scripts or colours.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { designs, renderFile, validateDraft } from "./studio-model.mjs";

const root = fileURLToPath(new URL("../", import.meta.url));
const site = path.join(root, "site");
const marker = path.join(site, ".gitkeep");

function inspect(file) {
  const stat = fs.lstatSync(file, { throwIfNoEntry: false });
  if (stat?.isSymbolicLink()) throw new Error("Use ordinary files and folders. Studio cannot follow symbolic links or junctions.");
  return stat;
}

function readDraft(name) {
  const file = path.resolve(name);
  if (process.platform === "win32" && (file.startsWith("\\\\") || file.slice(2).includes(":"))) {
    throw new Error("Choose a local Studio file.");
  }
  for (let dir = path.dirname(file); dir !== path.dirname(dir); dir = path.dirname(dir)) inspect(dir);
  const stat = inspect(file);
  if (!stat?.isFile() || stat.size > 16 * 1024) throw new Error("Choose a Studio JSON file of up to 16 KB.");
  let data;
  try {
    data = JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(fs.readFileSync(file)));
  } catch {
    // JSON parser errors can include private snippets of the draft.
    throw new Error("Cannot read the Studio JSON. Download the draft again.");
  }
  return validateDraft(data);
}

function emptySite() {
  const stat = inspect(site);
  if (!stat) return "absent";
  if (stat.isDirectory()) {
    const files = fs.readdirSync(site);
    if (!files.length) return "empty";
    if (files.length === 1 && files[0] === ".gitkeep") {
      const keep = inspect(marker);
      if (keep?.isFile() && keep.size === 0) return "placeholder";
    }
  }
  throw new Error("There is already work in site/. Use a fresh copy of the kit or edit your existing site with your assistant.");
}

// An extra file beside the template might be the owner's notes, another
// export, or an old script. Only ship the actual assets of these examples.
const common = ["index.html", "404.html", "styles.css", "favicon.svg", "apple-touch-icon.png"];
const extras = ["app.js", "robots.txt", "sitemap.xml", "_redirects", "images/social-card.png"];
const font = name => [name + "-subset.woff2", name + "-OFL.txt"];
const assets = {
  brochure: [...font("bevan"), "page/index.html"],
  showcase: [...extras, ...font("atkinsonhyperlegible"), ...font("saira"), "specs/index.html",
    "images/hero-monitor.webp", "images/listening-room.webp", "images/waveguide-macro.webp"],
  interactive: [...extras, ...font("atkinsonhyperlegible"), ...font("fraunces"), "wholesale/index.html",
    "images/hero-pour.webp", "images/roaster-drum.webp", "images/tasting-bar.webp"],
};

function stageDesign(stage, design, draft) {
  const source = path.join(root, design.folder);
  inspect(path.dirname(source));
  inspect(source);
  for (const name of [...common, ...assets[design.id]]) {
    const from = path.join(source, name);
    const to = path.join(stage, name);
    inspect(path.dirname(from));
    if (!inspect(from)?.isFile()) throw new Error("Missing design file " + name + ". Use a complete copy of Website Kit.");
    fs.mkdirSync(path.dirname(to), { recursive: true });
    if (/\.(html|css)$/.test(name)) {
      fs.writeFileSync(to, renderFile(name, fs.readFileSync(from, "utf8"), draft));
    } else {
      fs.copyFileSync(from, to);
    }
  }
  const settings = { tier: design.id, template: path.basename(design.folder) };
  fs.writeFileSync(path.join(stage, "site.json"), JSON.stringify(settings) + "\n");
}

function init(file) {
  const draft = readDraft(file);
  const design = designs.find(row => row.id === draft.tier);
  emptySite();
  const stage = fs.mkdtempSync(path.join(root, ".studio-"));
  try {
    stageDesign(stage, design, draft);
    // Recheck at handover. rmdir refuses a directory with even one file.
    // Windows requires the destination to be absent for the final rename.
    const state = emptySite();
    if (state === "placeholder") fs.unlinkSync(marker);
    try {
      if (state !== "absent") fs.rmdirSync(site);
      fs.renameSync(stage, site);
    } catch (error) {
      if (state !== "absent" && !inspect(site)) fs.mkdirSync(site);
      if (state === "placeholder" && inspect(site)?.isDirectory() && !inspect(marker)) {
        fs.writeFileSync(marker, "", { flag: "wx" });
      }
      throw error;
    }
  } catch (error) {
    // Only this run's private staging directory is ever removed recursively.
    fs.rmSync(stage, { recursive: true, force: true });
    throw error;
  }
  console.log("SAMPLE only. " + design.name + " is ready to preview in site/. Nothing was published.");
  console.log("Replace the example details on every page. Review with your assistant and run node tools/check.mjs --json before publishing. See docs/studio.md.");
}

const [command, file, ...extra] = process.argv.slice(2);
try {
  if (command !== "init" || !file || extra.length) throw new Error("Usage: node tools/studio.mjs init <path-to-studio.json>");
  init(file);
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
