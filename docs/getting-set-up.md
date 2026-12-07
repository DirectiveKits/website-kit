# Getting set up

**The full guide, with pictures, is at
https://directivekits.com/kits/website/start/**. That is the one to follow.
It has a screenshot of every screen you have to click.

This page is the same thing without the pictures, for when you are offline or
you just want the short version. Where the two ever disagree, the site is
right.

About thirty minutes, in this order. Start a couple of days before you want
your site live: one of the accounts below can have a waiting period, and if
anything goes wrong there is time to fix it.

## The short version

### 1. An assistant

Either of these, with a paid plan, because that is what does the work.

- **Claude Code.** Install the Claude desktop app from claude.com/download and
  sign in (Pro or above; the free plan does not open the Code tab). Open the
  **Code** tab once: that is Claude Code, and it is where the kit runs.
- **Codex.** Install the ChatGPT desktop app from chatgpt.com/download, switch
  it to Codex, and sign in. Codex is included on every ChatGPT plan, the free
  one included.

Either will get you a website. In both desktop apps your assistant can open a
browser, read the screen with you and point at the next button: Claude through
the Code tab's browser pane or the Claude in Chrome extension, which your
assistant can help you install, and Codex through the ChatGPT app's own
browser. In a terminal or an editor extension, where there is no browser,
either assistant tells you what to click and asks what you can see. Nothing is
lost either way.

### 2. GitHub account

github.com/signup. Email, password, a username (it becomes part of your
project's address, so keep it sensible), a small puzzle, then a code sent to
your email. No phone number needed. Click the verification link.

GitHub is where every version of your website is saved.

### 3. Cloudflare account, at least two days before you want to go live

dash.cloudflare.com/sign-up. Email and password, no card. Click the
verification email. Cloudflare sometimes holds a brand-new account back from
publishing for a day or two, as protection against abuse, so make the account
early rather than on the last morning.

Cloudflare serves your website to the world. Its free plan is enough.

Write both passwords somewhere you can find them again. You type them
yourself; your assistant never does.

### 4. Git

Git is the program that saves versions of your website and sends them to
GitHub. Your assistant needs it, and on Windows the Claude Code tab will not
start without it.

**Windows**: go to gitforwindows.org, click Download, run the installer, and
click **Next** on every screen. Then quit your assistant completely and open
it again.

**Mac**: open Terminal (search "Terminal" in Spotlight), type `git --version`
and press Enter. If a window offers to install command line tools, click
**Install** and wait. Then one more thing: open
github.com/cli/cli/releases/latest, download the file whose name ends in
`macOS_universal.pkg`, open it and click through. Back in Terminal, type
`gh auth login`, press Enter, and answer: **GitHub.com**, **HTTPS**, **Yes**,
**Login with a web browser**. Copy the code it shows, press Enter, paste the
code into the browser page, and approve.

### 5. Node

Node is what the kit's checks run on. It checks your page for the things that
are hard to see and expensive to miss: text your visitors cannot read against
its background, a layout that breaks on a phone, an image with no description,
a link that goes nowhere. Without it your assistant is grading its own
homework, so install it now rather than at the review step with a finished
page waiting. One command, nothing to configure, and you never run it
yourself.

**Windows**: open Terminal or PowerShell and run

```
winget install OpenJS.NodeJS.LTS
```

**Mac**: with Homebrew (brew.sh), run

```
brew install node
```

In your first session the assistant will ask to run `npm install` once inside
the kit folder. Say yes: it fetches the parts the checker runs on, a few tens of MB,
and none of it ever becomes part of your website.

Either way, close that window, open a new one, and type `node --version`. A
number means it worked. If you would rather click an installer, nodejs.org has
one; take the LTS version.

### 6. Your own copy of the kit

Two ways in, and both end with the kit in a folder on your laptop. The kit is
free. Your copy should be private, because it will hold your notes and your
photos.

**GitHub.** Open
https://github.com/DirectiveKits/website-kit and click **Use this
template**, then **Create a new repository**. Name it after your business,
lowercase with hyphens (`smith-plumbing`). Choose **Private**: `content/` will
hold your working notes and the original photographs off your phone, which
often carry the place they were taken. The website in `site/` is what gets
published. Leave "Include all
branches" unticked. Click **Create repository**.

**The download.** On that same page, download the zip of the files. Right-click
the zip, choose Extract All, then open folders until you see a file called
`AGENTS.md`. That is the folder to open in your assistant. It is called
`website-kit`; put it somewhere permanent such as Documents, and
rename it after your business if you like. Then go to step 7. Nothing else is
needed from this step: the folder is not connected to GitHub yet, and it does
not have to be today. In your first session your assistant does that part with
you — you make an empty, private repository on GitHub, clicking the buttons
yourself, and it points the folder at it and sends the first copy up. You need
it before you can publish, and that is the only reason it happens then.

Copy the address of the page that opens. It looks like
`https://github.com/yourname/smith-plumbing`. The small "generated from" note
under the name is normal.

### 7. Open it in your assistant

**If you downloaded the zip**, open the folder you extracted, the one with
`AGENTS.md` in it. In the Claude desktop app: click **Local**, then **No
folder**, then **Open folder…**, choose that folder, and click **Select
Folder**. If it asks whether you trust the folder, say yes. Skip to step 8.

**If you used GitHub**, make a new, empty folder named after your business
inside Documents, open that folder in your assistant the same way, and paste
this, with your own address from step 6 and the dot on the end:

```
git clone https://github.com/yourname/smith-plumbing .
```

The dot matters. It means "put the files here", and without it you get a
folder inside a folder and nothing after this works.

On **Windows** a browser window opens asking you to sign in to GitHub and
authorise. Do that. On **Mac**, step 4 already covered it.

Already have the kit in a folder because you downloaded the zip? Then you do
not need the GitHub half of step 6 at all. Open that folder, start your first
session, and your assistant connects it to GitHub with you as part of step 1.
Do not clone anything over the top of it, and do not click **Use this
template** as well: that makes a second copy of the kit on GitHub with a
history of its own, and the folder on your laptop cannot then push into it.

### 8. Your first message

Start a new session in that folder and send this:

> I have the Directive Website Kit in this folder. Read AGENTS.md and begin
> with the start skill.

Your assistant reads the instructions, tells you it is at step 1, and takes it
from there. You can stop after that first exchange and come back when you have
step 9 ready.

The steps themselves are ordinary files in the folder, one per step, at
`.agents/skills/<name>/SKILL.md` — `start`, `discover`, `build`, `review`,
`deploy`, `update` and the rest. You never need to open them. It is worth
knowing only because assistants differ in how they find files like these: if
yours ever seems not to know what the step involves, say **"read
`.agents/skills/start/SKILL.md` and follow it"**, with the name of whichever
step you are on, and it will. (`.claude/skills/` holds an identical copy for
Claude Code. Same words, two folders, because the two assistants look in
different places.)

If step 8 works, the hard part is done.

### 9. What to have ready

Have answers to these before your first proper session, even rough ones. This
is the part that takes real thought, and it is much easier with a cup of tea
than with your assistant waiting.

- Business name exactly as you want it shown
- What you do, for whom, in one sentence
- The 3 to 6 services you want listed, one line each
- How working with you goes, in 3 or 4 steps
- One or two happy customers who have said yes to being quoted by name
- Years in business, qualifications, memberships
- Two or three sentences about who you are
- The one thing you want a visitor to do: call, book, email, get a quote
- Phone, email, area you cover, hours
- Your logo as a file, and three photos of your work or your team (JPEG from
  your phone is fine; drop them in the `content/assets` folder if you like)
- Colours you like or hate
- A short name for your web address: it will be `that-name.pages.dev` until
  you put your own domain on it, so it needs to be sensible rather than
  perfect, and one nobody else has taken. You cannot rename it later without
  starting the Cloudflare project again, so give it a minute's thought and
  have a second choice ready in case the first is taken.

## If something did not work

Tell your assistant what is on the screen first. Most things it can talk you
through.

Still stuck? Search GitHub Discussions, and if nothing matches, ask in Q&A:
https://github.com/DirectiveKits/website-kit/discussions
docs/asking-for-help.md says what to include and what to leave out, because
the post is public.

Next, the stuck page: https://directivekits.com/stuck

For anything private, email support@directivekits.com. Say which step above
you were on and what was on the screen.
