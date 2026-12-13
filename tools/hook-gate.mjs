#!/usr/bin/env node
// The gate, as a program.
//
// `review`, `update` and `deploy` all say in words that nothing goes live
// until `node tools/check.mjs` passes. This is the same sentence, enforced:
// a PreToolUse hook that Claude Code runs before every Bash and PowerShell
// command, which stops a `git commit` or a `git push` while the checker
// reports a blocker.
//
// It is a backstop, not a step. The kit works identically without it: Codex
// has no hook here by design, and an owner who deletes it still has every
// skill telling them the checker is the gate. Nothing in the kit may depend
// on this file existing.
//
// Wired up in .claude/settings.json under hooks.PreToolUse. Claude Code
// sends the tool call as JSON on stdin; exit 2 blocks the command and shows
// what this file wrote to stderr. Every other outcome exits 0 and lets the
// command through, including our own failures: a gate that breaks should
// never be the reason an owner cannot commit their work.

import fs from "node:fs";
import path from "node:path";
import process from "node:process";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, "..");

const ALLOW = 0;
const BLOCK = 2;

/** Everything on stdin, or "" when there is nothing there. */
const readStdin = () => {
  try {
    return fs.readFileSync(0, "utf8");
  } catch {
    return "";
  }
};

/**
 * Is this command a git commit or a git push?
 *
 * The command text arrives as the assistant wrote it, so it may be compound:
 * `git add site/ && git commit -m "..."`. Split on the shell separators and
 * look at each part on its own. Options before the subcommand are skipped, so
 * `git -C . push` is caught too.
 *
 * False positives are cheap here — the checker runs, passes, and the command
 * goes through. A false negative is the expensive one, so the test is loose.
 */
export const isGitCommitOrPush = (command) => {
  if (typeof command !== "string" || !command.trim()) return false;
  const parts = command.split(/&&|\|\||;|\||\n/);
  return parts.some((part) => hasGitSubcommand(part));
};

/**
 * Does this one command part run `git [options] commit|push`? Walks the
 * whitespace-separated tokens in linear time; a single regex with nested
 * optional groups backtracks exponentially. An option (`-C`, `-c`) may take one
 * argument token, so after an option both "no argument" and "one argument" are
 * tried, which keeps the test as loose as it was.
 */
const hasGitSubcommand = (part) => {
  const tokens = part.split(/\s+/).filter(Boolean);
  const reach = new Array(tokens.length + 2).fill(false);
  tokens.forEach((t, i) => {
    if (t === "git" || t === "git.exe") reach[i + 1] = true;
  });
  for (let i = 0; i < tokens.length; i++) {
    if (!reach[i]) continue;
    const t = tokens[i];
    if (t === "commit" || t === "push") return true;
    if (t.length > 1 && t[0] === "-") {
      reach[i + 1] = true;
      reach[i + 2] = true;
    }
  }
  return false;
};

/** The checker's own JSON run. Null when it could not be run or read. */
const runChecker = () => {
  const checker = path.join(ROOT, "tools", "check.mjs");
  if (!fs.existsSync(checker)) return null;
  const run = spawnSync(process.execPath, [checker, "--json"], {
    cwd: ROOT,
    encoding: "utf8",
    maxBuffer: 64 * 1024 * 1024,
    timeout: 240000,
    windowsHide: true,
  });
  if (run.error || typeof run.stdout !== "string") return null;
  const start = run.stdout.indexOf("{");
  if (start === -1) return null;
  try {
    return JSON.parse(run.stdout.slice(start));
  } catch {
    return null;
  }
};

/** What the owner and the assistant see when the gate closes. */
export const blockMessage = (result) => {
  const blockers = (result.checks || []).filter((c) => c.status === "block");
  const lines = [
    `The checker found ${blockers.length} blocker${blockers.length === 1 ? "" : "s"} in ${result.folder || "the site"}, so this commit or push is stopped.`,
    "",
  ];
  const SHOWN = 8;
  for (const c of blockers.slice(0, SHOWN)) {
    const where = c.page ? `${c.page}: ` : "";
    lines.push(`  ${where}${c.name}${c.detail ? `: ${c.detail}` : ""}`);
    const findings = Array.isArray(c.findings) ? c.findings : [];
    for (const f of findings.slice(0, 3)) lines.push(`      ${f}`);
    if (findings.length > 3) lines.push(`      and ${findings.length - 3} more`);
  }
  if (blockers.length > SHOWN) lines.push(`  and ${blockers.length - SHOWN} more blocker${blockers.length - SHOWN === 1 ? "" : "s"}`);
  lines.push(
    "",
    "Run `node tools/check.mjs` to see all of it, fix what it names, and commit again.",
    "Nothing has been changed and nothing has been published.",
  );
  return lines.join("\n");
};

const main = () => {
  let call;
  try {
    call = JSON.parse(readStdin());
  } catch {
    return ALLOW;
  }
  const tool = call?.tool_name;
  if (tool !== "Bash" && tool !== "PowerShell") return ALLOW;
  if (!isGitCommitOrPush(call?.tool_input?.command)) return ALLOW;

  const result = runChecker();
  // The checker could not be run, or said something we cannot read. Say so in
  // the debug log and let the command through: the skills still hold the line.
  if (!result) {
    process.stderr.write("hook-gate: the checker could not be run, so this command was not checked.\n");
    return ALLOW;
  }
  // No pages yet. The early commits — the brief, the first content — happen
  // before there is anything to check, and the checker reports that as a
  // blocker of its own. Not this hook's business.
  if (!Array.isArray(result.pages) || result.pages.length === 0) return ALLOW;
  if (result.ready) return ALLOW;

  process.stderr.write(`${blockMessage(result)}\n`);
  return BLOCK;
};

if (process.argv[1] && path.resolve(process.argv[1]).endsWith("hook-gate.mjs")) {
  process.exit(main());
}
