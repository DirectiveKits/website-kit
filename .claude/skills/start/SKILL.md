---
name: start
description: "Step 1: fresh copy of this repo, or PROGRESS.md shows step 1 unticked. Works out which assistant is running, whether it has a browser and how familiar the owner is, checks git and push access, connects the folder to the owner's own private GitHub repository where there is not one yet, gets both accounts logged in, then hands off to discover."
---

# Start

The owner has just opened this project for the first time. Work out what you are running on and who you are talking to, verify the plumbing, and record all of it in `PROGRESS.md` so nothing surprises them at deploy time.

## 1. Which assistant, which mode, and who you are talking to

Do this before any other check.

- Name the assistant from the tools and environment you have. If you are Claude Code, that is `Claude Code`. If you are Codex, that is `Codex`. If you genuinely cannot tell, ask the owner which app they are in and use their answer.
- Decide the mode. If you have a browser you can open, read and drive, you are in **browser mode**. If you do not, you are in **narrated mode**: the owner uses their own browser and you say what to open and click, one step at a time. See Your tools in AGENTS.md.

Now put the progress board on screen, before you ask them anything. It is the first thing they should see, and it is the whole promise of the kit in one glance: every step, their business facts, and a file that remembers. In the Claude desktop app, start the `status-windows` or `status-mac` launch configuration and open `http://localhost:8792/tools/status.html` in the pane beside the chat. In Codex, run the command from `## Your tools` in AGENTS.md and open the same address in its browser. In narrated mode, give the owner the address and ask them to open it. Say in one line what it is: the steps and their business facts, empty for now, filling itself in as you go, and they never have to touch it. A `confident` owner may not want it: offer it once and move on if they say no. Leave it there until the site preview takes the pane over at the build step.

Then ask the one question you cannot work out for yourself. Ask it plainly, as a question about experience rather than about ability, and never as "how technical are you":

> Before we start: have you used GitHub before, or is this your first time?

Their answer sets the `Familiarity` line: never used it or unsure is `new`; used it a bit, or "I've cloned a repo" is `some`; comfortable with git and the command line is `confident`. If they volunteer that they have just built something in a chat and want to make it real, that is the common case and it is `new` unless they say otherwise. Say back in one sentence what it means — how much you will explain as you go — and that they can tell you to speed up or slow down at any point.

Write all three into the `Assistant`, `Mode` and `Familiarity` lines of `PROGRESS.md` now. The board is already open, so they watch the first three facts appear as you write them, which is the quickest way to show what it is for. Then tell the owner in one sentence which mode you are in and what it means for them. See How much to explain in AGENTS.md for what the level changes; it changes pace and explanation, never the steps or the checks.

## 2. Preflight

Run all of these, then report the preflight as one short list of ticks and fixes, each with the owner's next action; not a run of questions. Never show raw git output: translate it into plain words and quote at most the one line that matters.

- **You are standing in the kit, not next to it.** Before anything else, confirm that `AGENTS.md` and `PROGRESS.md` are both in the current directory. If they are not, look one level down: a clone without a trailing `.` puts the whole kit in a subfolder, so the project root is one level above the kit, `CLAUDE.md` is never loaded and every path in every skill is wrong. If you find them in a subfolder, tell the owner in one sentence what happened and that it is a two-minute fix, then move the contents of that subfolder up into the current directory (including the dot-folders `.git`, `.github`, `.agents` and `.claude`), remove the empty subfolder, and check again. Do not carry on from the wrong folder; nothing downstream works from there.
- **Is this folder a repository yet?** `git status`. `fatal: not a git repository` is not a fault and not a rare case: it is what an owner who downloaded the kit as a zip has, which is most of them. Say so in one sentence, that nothing is wrong and the GitHub half is set up together in section 4, and skip the three git checks below that need a repository to answer (`git remote -v`, the branch and clean-tree check, and the rehearsal push); the two `git config` lines still run here, because section 4 needs them. Then carry on with everything else.
- `git --version` prints a version. If it does not, Git is not installed: point them at the Git section of `docs/getting-set-up.md`.
- `node --version` prints a version. If it does not, point them at the Node section of `docs/getting-set-up.md`: one command, and the kit's checks run on it, so it is far better done now than at step 4 with a finished page waiting.
- `node_modules/` exists in this folder. If it does not, say that the kit's page checks need one download of a few tens of MB that never touches the website, ask, and on a yes run `npm install` here. Once, and never again unless the folder is copied to a new machine.
- On macOS only, `gh --version` prints a version. Missing is not fatal, but say so now: it is the easiest way to sign in to GitHub when the first push asks. The install and sign-in lines are in the Mac paragraph of the Git section of `docs/getting-set-up.md`. Windows has no `gh`: the dry-run push below is the credential check there, and a browser window asking them to sign in to GitHub is the expected first-time behaviour.
- `git remote -v` shows `origin` on github.com with the path starting with the owner's own GitHub username (ask for it if you are unsure). Tell them `origin` is the nickname for the GitHub address this folder saves to. Someone else's username, `DirectiveKits` included, means this folder is pointed at a copy of the kit they cannot push to: section 4 gives them one of their own and repoints it, and nothing they have written is affected.
- No remote (`git remote -v` prints nothing, or a push says `'origin' does not appear to be a git repository`) means this folder has no GitHub address yet. Section 4 is where that is fixed, with them; it takes a few minutes and nothing is lost in the meantime. Carry on with everything else first.
- `git status` shows branch `main` and a clean tree.
- `git config user.name` and `git config user.email` both print something. If either is empty, ask for the name they want on their work and set both with `--global`, using the email address they used for GitHub.
- `git push --dry-run origin main` finishes silently, where there is a repository with a remote to push to; where there is not, section 4 does this job instead and this line waits for it. Tell them it is a rehearsal push: it tests the connection and their sign-in without sending anything. A browser window asking them to sign in to GitHub is fine: the owner completes it, then run it again. A password prompt in the terminal, or an error, goes to the **push rejected** rows of the `help` skill.

Record the result in one line in the `## Log` of `PROGRESS.md`, so anyone helping later knows what they are running.

If something still fails after the fix above, follow `## When stuck` in AGENTS.md: the stuck page `https://directivekits.com/stuck`, then email `support@directivekits.com` with the step name and what was on screen. Carry on with everything that does not depend on it.

The version check is not here. It is in `## Every session, first` in AGENTS.md, so that it also fires in the session a month from now, which is the one where there is something to update.

## 3. Log in now, not later

Both accounts get signed in today, not at deploy time, so any sign-in surprise happens now rather than when the site is ready to go live.

- Browser mode: open `https://github.com/login`, tell the owner the browser is theirs to type in, and wait. Confirm by reading the page and seeing them signed in. Do the same for `https://dash.cloudflare.com/login`. The first visit to a site may show a card asking whether you may work there, with Allow once, Always allow and Deny: tell the owner it is the app asking permission, and to click **Always allow**. If the browser will not open at all, switch to narrated mode, change the `Mode` line in `PROGRESS.md`, and carry on.
- Narrated mode: ask the owner to open the same two addresses in their own browser and to tell you when each one shows them signed in. If anything on screen differs from what you described, ask them to read it back before you continue.

No Cloudflare account yet means they create one now, typing everything themselves. Note in the log that the account is new: Cloudflare sometimes holds a brand-new account back from publishing for a day or two, so deploy may have to wait.

## 4. Connect it to GitHub

Skip this section if section 2 found `origin` on the owner's own GitHub account and the rehearsal push finished: they are already connected. Otherwise this is where the folder gets its online copy, and it is the ordinary path for anyone who downloaded the kit as a zip.

Say what it is for before you do any of it, in two sentences and in their words. The folder on this laptop is the website; GitHub is the second copy of it, off the laptop, that keeps every version and that the host reads from to publish. Until it exists nothing is at risk and nothing is lost, because every save is made right here; what is missing is the thing to publish from and the copy that survives a lost laptop.

1. **Make the folder a repository.** `git init -b main` in the project root. One sentence for the owner: this starts the version history, and nothing has left the laptop yet. If Git is old enough to refuse `-b`, `git init` then `git branch -M main`.
2. **Their name on the work**, if section 2 found either line empty: `git config --global user.name` and `git config --global user.email`, the email being the one they used for GitHub.
3. **The owner makes an empty repository on GitHub.** Their account, their clicks, their password. In browser mode open `https://github.com/new` and read them the form; in narrated mode give them the address and ask what they see. Four things to settle, and the last matters more than it looks:
   - Owner: their own account.
   - Repository name: their business, lowercase with hyphens, `smith-plumbing`.
   - **Private.** `content/` holds their working notes and the original photographs off their phone, which carry the place they were taken. The website in `site/` is what gets published; the rest of the folder stays private. The kit itself is free to share.
   - **Add nothing.** No README, no `.gitignore`, no licence: all three left as they are. A repository that starts with a file of its own has a history this folder does not share, and the first push is then refused with `refusing to merge unrelated histories`, which is a bad half-hour for nothing. If one has already been made with a README ticked, the paragraph at the end of this section is the way out.

   Then **Create repository**. The page that opens carries the address, `https://github.com/<their-name>/<repo>`; read it off the page, or have them copy it.
4. **Point the folder at it.** `git remote add origin <that address>`, then `git remote -v` and read it back: their username, their repository name. If `origin` was already there and wrong, it is replaced rather than added: `git remote set-url origin <that address>`.
5. **The first save.** `git add -A`, which is the one moment in this kit that stages the whole folder, because this once everything in it is new. `.gitignore` already keeps `node_modules/`, `.env` and the never-publish file out; run `git status` and confirm none of them is in the list before committing. Then `git commit -m "Start from the Directive Website Kit"`, and say what it is: the first saved version, still only on this laptop.
6. **Send it up.** Say in a sentence what is about to leave the laptop — the kit, whatever of the brief exists, anything already in `content/assets` — into their own private repository, and wait for a yes. Then `git push -u origin main`. On Windows a browser window opens asking them to sign in to GitHub and authorise: that window is theirs to complete, and then the push runs again. On a Mac `gh auth login` from `docs/getting-set-up.md` has usually done it already. A password prompt in the terminal, or a rejection, goes to the **push rejected** rows of the `help` skill.
7. **Confirm it landed.** Open the repository address and read the page, or have the owner read it back: the files are listed, and it says **Private** beside the name. Write one line in the `## Log` of `PROGRESS.md` saying the repository is connected, with its address.

Offline, or GitHub is not cooperating today: this section waits. Say plainly that every save is on the laptop and nothing is lost, log where it stopped, and carry on to the next step; `deploy` will not run without it, and it can be finished any time before then.

If the repository on GitHub already has a commit in it — a README was ticked, or they used **Use this template** on the kit repository and now have two copies — do not merge the two histories, and never reach for `--allow-unrelated-histories`. This folder is the one with their work in it. The clean way is a new empty repository made as above, `git remote set-url origin` to it, and the push; the one with the stray README is theirs to delete once the push has landed, and leaving it there costs nothing.

A confident owner on a Mac with `gh` already signed in can do steps 3, 4 and 6 at once if they would rather: `gh repo create <name> --private --source=. --remote=origin --push`, after the commit in step 5. Read it out, let them run it, and confirm the same way in step 7.

## 5. The journey, in one screen

In under 120 words: six steps to a live website they own outright, one focused afternoon with progress saved at every step, and two more waiting whenever they want them, their own web address and getting found on Google. Do not put a number of hours on it. It is an afternoon for most people and two sittings for some, and the point of the saved progress is that either is fine. Then ask whether they have their material to hand: logo, photos, service list, contact details, a testimonial, and an idea for the web address. Say plainly that no logo, no photos and no testimonial is fine and common: every template is designed to look finished without them. Tell them to drop any logo and photo files into `content/assets/` now, and help them find that folder if they need it.

## Done when

Assistant, mode and familiarity recorded, preflight run and reported, both logins seen, assets folder mentioned, and the folder connected to its own private repository on GitHub with the first push landed — or, where that could not happen today, the reason written in the log. Neither a rehearsal push that cannot run nor an unfinished section 4 blocks the next step: log it, and it becomes the first thing `deploy` does, because `deploy` cannot publish without it. Tick step 1 in `PROGRESS.md`, add a log line, and move to `discover`.
