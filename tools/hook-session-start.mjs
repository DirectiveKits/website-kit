#!/usr/bin/env node
// "Every session, first" as a program.
//
// AGENTS.md opens by telling the assistant to read PROGRESS.md and the brief
// before it says anything. This is a SessionStart hook that puts the bookmark
// on the table without anybody having to remember: Claude Code adds whatever
// this file prints to the context before the first word of the session.
//
// It prints KIT-VERSION and PROGRESS.md and nothing else. The brief is the
// memory and can be long, so it stays a read, not a paste; the reminder to
// read it is here instead.
//
// A backstop, not a step, exactly like tools/hook-gate.mjs: Codex has no hook
// here and nothing in the kit may depend on this file existing. If it cannot
// read a file it says so in one line and exits 0, because a session that will
// not start is worse than a session that starts uninformed.

import fs from "node:fs";
import path from "node:path";
import process from "node:process";
import { fileURLToPath } from "node:url";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, "..");

const LIMIT = 6000;

/** The file, trimmed from the middle if it has grown a long log. */
const readCapped = (rel) => {
  const file = path.join(ROOT, rel);
  if (!fs.existsSync(file)) return null;
  const text = fs.readFileSync(file, "utf8").replace(/^﻿/, "").trimEnd();
  if (text.length <= LIMIT) return text;
  const head = text.slice(0, Math.floor(LIMIT * 0.6));
  const tail = text.slice(-Math.floor(LIMIT * 0.4));
  return `${head}\n\n[...${rel} trimmed in the middle, read the file for all of it...]\n\n${tail}`;
};

const main = () => {
  const out = [];
  const version = readCapped("KIT-VERSION");
  const progress = readCapped("PROGRESS.md");

  if (!progress) {
    out.push("This project has no PROGRESS.md yet. Start with the `start` skill.");
  } else {
    out.push(`Website Kit, from ${path.relative(process.cwd(), ROOT) || "this folder"}. Read before you reply:`);
    out.push("");
    if (version) out.push(`KIT-VERSION: ${version}`);
    out.push("");
    out.push("PROGRESS.md");
    out.push("-----------");
    out.push(progress);
    out.push("");
    if (fs.existsSync(path.join(ROOT, "content", "brief.md"))) {
      out.push("`content/brief.md` exists. Read it now, before anything else: it holds the business, the primary action, the design, the host, the values that must never appear on the page, and every decision made so far with its reason.");
    }
  }
  process.stdout.write(`${out.join("\n")}\n`);
  return 0;
};

if (process.argv[1] && path.resolve(process.argv[1]).endsWith("hook-session-start.mjs")) {
  process.exit(main());
}
