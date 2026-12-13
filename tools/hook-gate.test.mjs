#!/usr/bin/env node
// The gate's own test.
//
//   node tools/hook-gate.test.mjs      or: npm run test:hook-gate
//
// Two halves. First the question the hook exists to answer -- is this command
// a git commit or a git push -- because a false negative there is a gate that
// silently does not fire, which is worse than no gate. Then the hook end to
// end, against a stand-in checker that prints a canned verdict, so the test
// needs no site, no browser and no network and says the same thing on every
// machine.
//
// Exit code 1 on any failed assertion, with one line per failure.

import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import process from "node:process";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

import { isGitCommitOrPush, blockMessage } from "./hook-gate.mjs";

const HERE = path.dirname(fileURLToPath(import.meta.url));

const failures = [];
const ok = (cond, what) => {
  if (!cond) failures.push(what);
};

// ---------------------------------------------------------------------------
// Which commands the gate fires on
// ---------------------------------------------------------------------------

for (const command of [
  "git commit -m \"first build\"",
  "git commit",
  "git push",
  "git push -u origin main",
  "git add site/ && git commit -m \"the site\"",
  "git -C . push origin main",
  "git -c user.name=Someone commit -m x",
  "cd site; git push",
  "git add -A && git commit -m x && git push",
  "git push --dry-run origin main",
  "git -C . push",
  "git -c a=b commit",
  "git.exe push",
  "git --no-pager commit -m x",
  "echo hi | git push",
  "cd site\ngit commit -m x",
])
  ok(isGitCommitOrPush(command), `fires on: ${command}`);

for (const command of [
  "ls -la site/",
  "node tools/check.mjs",
  "git status",
  "git log --oneline",
  "git diff",
  "git remote -v",
  "npm install",
  "",
])
  ok(!isGitCommitOrPush(command), `does not fire on: ${command}`);

ok(!isGitCommitOrPush(undefined), "a missing command does not fire it");
ok(!isGitCommitOrPush("git status && git -C . log"), "compound non-commit commands do not fire");

// A pathological command must finish at once (the old regex backtracked
// exponentially), and still fire when a push follows the noise.
{
  const noise = "git " + " -!".repeat(50000);
  const t0 = Date.now();
  ok(!isGitCommitOrPush(noise), "long option noise without a subcommand does not fire");
  ok(isGitCommitOrPush(noise + " push"), "long option noise ending in push fires");
  ok(Date.now() - t0 < 2000, `pathological input took ${Date.now() - t0} ms`);
}

// ---------------------------------------------------------------------------
// What the owner reads when it closes
// ---------------------------------------------------------------------------
{
  const message = blockMessage({
    folder: "site",
    checks: [
      { status: "block", page: "/", name: "Every link", detail: "2 broken", findings: ["about at line 29 is a page link without its slash", "menu.pdf at line 31 is not a file"] },
      { status: "warn", name: "Something else", detail: "not a blocker", findings: [] },
    ],
  });
  ok(message.includes("1 blocker"), "the message counts the blockers");
  ok(message.includes("Every link"), "the message names the check");
  ok(message.includes("line 29"), "the message carries the finding, so it can be fixed without running anything");
  ok(!message.includes("Something else"), "a warning is not reported as a blocker");
  ok(message.includes("node tools/check.mjs"), "the message says how to see all of it");
  ok(/nothing has been published/i.test(message), "the message says nothing was published");
}

// ---------------------------------------------------------------------------
// End to end, against a stand-in checker
// ---------------------------------------------------------------------------

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "webkit-gate-"));
const project = path.join(tmp, "project");
fs.mkdirSync(path.join(project, "tools"), { recursive: true });
fs.copyFileSync(path.join(HERE, "hook-gate.mjs"), path.join(project, "tools", "hook-gate.mjs"));

/** A checker that prints `verdict` and exits the way the real one would. */
const stubChecker = (verdict) =>
  fs.writeFileSync(
    path.join(project, "tools", "check.mjs"),
    `process.stdout.write(${JSON.stringify(JSON.stringify(verdict, null, 2))});\nprocess.exit(${verdict.ready ? 0 : 1});\n`,
  );

const call = (command, tool = "Bash") =>
  spawnSync(process.execPath, [path.join(project, "tools", "hook-gate.mjs")], {
    cwd: project,
    input: JSON.stringify({ hook_event_name: "PreToolUse", tool_name: tool, tool_input: { command } }),
    encoding: "utf8",
  });

const READY = { folder: "site", ready: true, pages: [{ site: "/" }], checks: [] };
const BLOCKED = {
  folder: "site",
  ready: false,
  pages: [{ site: "/" }],
  checks: [{ status: "block", page: "/", name: "A 404 page", detail: "there is no 404.html", findings: [] }],
};
const NO_SITE = { folder: "site", ready: false, pages: [], checks: [{ status: "block", id: "exists", name: "index.html", detail: "nothing to check yet", findings: [] }] };

stubChecker(BLOCKED);
{
  const r = call("git commit -m \"the site\"");
  ok(r.status === 2, `a commit with a blocker is stopped (exit 2, got ${r.status})`);
  ok(r.stderr.includes("A 404 page"), "the block names the check");
}
{
  const r = call("git push", "PowerShell");
  ok(r.status === 2, `a push with a blocker is stopped, from the PowerShell tool too (got ${r.status})`);
}
{
  const r = call("ls -la site/");
  ok(r.status === 0, `a command that is not a commit or a push is not touched (got ${r.status})`);
  ok(r.stderr === "", "and says nothing");
}
{
  const r = spawnSync(process.execPath, [path.join(project, "tools", "hook-gate.mjs")], { cwd: project, input: "", encoding: "utf8" });
  ok(r.status === 0, `no input on stdin lets the command through (got ${r.status})`);
}

stubChecker(READY);
{
  const r = call("git add site/ && git commit -m \"the site\"");
  ok(r.status === 0, `a clean site commits (got ${r.status})`);
}

stubChecker(NO_SITE);
{
  const r = call("git commit -m \"the brief\"");
  ok(r.status === 0, `the commits before there is a site are not this hook's business (got ${r.status})`);
}

fs.rmSync(path.join(project, "tools", "check.mjs"));
{
  const r = call("git commit -m x");
  ok(r.status === 0, `a gate that cannot run lets the work through rather than blocking it (got ${r.status})`);
}

fs.rmSync(tmp, { recursive: true, force: true });

if (failures.length) {
  console.log(`\n${failures.length} FAILED\n`);
  for (const f of failures) console.log(`  - ${f}`);
  process.exit(1);
}
console.log("\nhook-gate: all assertions passed");
