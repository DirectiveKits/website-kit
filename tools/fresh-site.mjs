import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
const root = fileURLToPath(new URL("../", import.meta.url));
const site = path.join(root, "site");
const marker = path.join(site, ".gitkeep");

export function inspect(file) {
  const stat = fs.lstatSync(file, { throwIfNoEntry: false });
  if (stat?.isSymbolicLink()) throw new Error("Use ordinary files and folders. The kit cannot follow symbolic links or junctions.");
  return stat;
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

export function createSite(write) {
  emptySite();
  const stage = fs.mkdtempSync(path.join(root, ".studio-"));
  try {
    write(stage);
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
}
