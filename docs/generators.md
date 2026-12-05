# Generators: one file for the header, instead of one per page

Every page on your site carries the same top bar, the same footer and the same
few lines in its head. While there are two or three pages, copying them is
nothing. At six, changing a phone number is six edits, and the day one of them
gets missed is the day your site has two different phone numbers on it.

A generator is the answer to that: you write the header once, in one file, and a
command builds the pages from it. This page says when that trade is worth
making, what it costs, and how to undo it.

Nothing here happens on its own. The kit ships the pieces switched off, and the
only thing that turns them on is a decision written down in your own project.

## When it is worth it

Any one of these is a good reason, and the assistant will raise it rather than
wait to be asked:

- A page for each service, once there are more than about five.
- A news page you will actually keep writing.
- A change to the top bar or the footer that now means editing six files.
- Content with a repeating shape: locations, team members, case studies, jobs.
  A file each plus one template, instead of copy and paste.
- You want it. That is a reason on its own.

And one time it is not worth it: the first extra page. Two or three pages copied
by hand is less to keep working than a build step, and the checker warns you if
the header and footer drift apart.

## What Astro costs, plainly

Astro is the generator the kit sets up for you. It is a good one, widely used,
and it is the one both assistants know best, which matters when something goes
wrong on a Sunday. Here is the other side, which you should read before you say
yes:

- **Node becomes part of the site, not only of the checks.** Today the folder in
  `site/` is finished HTML: it works on any host, from any folder, with nothing
  installed. After this, the finished HTML is made by one command, and that
  command needs Node 22.12 or newer on whatever machine runs it. The output is
  still plain HTML that any host takes.
- **A build can fail, including in the cloud.** Your host runs the same command
  when you push. Astro's compiler is strict: an unclosed tag that every browser
  in the world forgives will stop the build with no page at the end of it. The
  kit's answer is that the local build runs first and nothing is pushed until it
  passes, and the checker would have caught that tag before either.
- **The files you wrote are not the files that ship.** You write in `src/`; the
  build writes `dist/`. They are close but not identical: HTML comments are
  dropped, attributes get quoted, a `{` in your copy means something to the
  build and has to be written as `&#123;`. Your work lives in `src/`, and that
  is the folder to open when you want to change something.
- **Astro ships a major version about once a year**, and three in the last two
  years, each with things removed. The kit pins one exact version, so nothing
  changes under you; moving to the next one is a kit update, and somebody reads
  a change log about once a year. That somebody can be your assistant.
- **The install is large**: around 155 MB the first time, including a few
  programs compiled for your particular machine. It happens at activation and
  not before, it is a one-off, and it never goes near your website.
- **It can be undone.** One command puts the built pages back into `site/`,
  takes the build step out, and sets your host's two fields back. There is a
  section on it below.

## What actually changes, day to day

| | Before | After |
|---|---|---|
| The page you edit | `site/about/index.html` | `src/pages/about/index.astro` |
| The header and footer | in every page's file | in `src/layouts/Base.astro`, once |
| The preview | `tools/serve.ps1` on port 8787 | `npm run dev` on port 8787 |
| Before pushing | the checker on `site/` | `npm run build`, then the checker on `dist/` |
| The host's build command | `exit 0` | `npm run build` |
| The host's output folder | `site` | `dist` |
| Addresses | `/about/` | `/about/`, unchanged |

That last row is the important one. Nothing about your web addresses changes, so
nothing you have given to Google, printed on a van or put on a card stops
working.

## The narrow path the kit sets up

The kit does not set Astro up the way a software team would. It sets up the
smallest version of it that does this one job:

- **One exact version of Astro**, recorded in `tools/generator/pin.json` and
  installed by the activation step with no room to drift, moved only by
  `update-kit`. Until you turn the generator on, none of it is downloaded: the
  kit's `package.json` carries the checker's browser and nothing else.
- **`astro.config.mjs`**: static output, addresses that end in a slash, a folder
  per page, and readable HTML in the output. Nothing else.
- **One layout**, `src/layouts/Base.astro`, holding the head, the header, the
  nav and the footer. Your design's `styles.css` is not touched and not
  imported: it sits in `public/` and is linked exactly as it was before.
- **One page file per page**, under `src/pages/`, holding that page's own
  sections and nothing else.
- **`.node-version`** at the project root with a plain number in it. That one
  file tells Cloudflare Pages and Netlify which Node to use.
- **`dist/` is ignored by git**, because it is made from `src/` by a command.
- **No adapter, no server, no interactive components.** Each of those turns the
  built folder into something with a runtime or a server behind it. You can have
  them; the assistant will tell you what each one costs and which of the kit's
  checks stop covering it, and then write your decision down.

`tools/generator/README.md` lists every file and what it is for.

## Turning it on

The assistant does this with you, and it takes a few minutes:

```
node tools/generator/activate.mjs
```

It copies the scaffold in, converts every page you already have into a page that
shares one layout, moves the stylesheet and the pictures into `public/`,
installs Astro at the pinned version and adds two commands to `package.json`
(`npm run build` and `npm run dev`), writes
`Build: astro <version>` on the `Build` line in `PROGRESS.md` and
`Build: astro <version>, since <date>` under `## Decisions` in
`content/brief.md`, and prints what it did.

That `Build` line is the switch, and the only switch. The checker, the skills
and the checks that run on GitHub all read it; none of them look for a file.
That is deliberate: a kit update ships the scaffold to everybody, and nobody's
site should change because a file arrived.

`site/` is left exactly where it is, untouched, as the record of the last plain
version. Nothing reads it any more.

Then, in order:

```
npm run build          writes dist/
node tools/check.mjs   reads the Build line, so it checks dist/ now
```

And on your host, two fields on one screen:

| Field | Before | After |
|---|---|---|
| Build command | `exit 0` | `npm run build` |
| Build output directory | `site` | `dist` |

On Cloudflare Pages that screen is the project, then Settings, then Builds. On
Netlify it is the project, then Build and deploy, then Build settings, and
Netlify usually suggests both values itself once it sees the project. The
assistant fetches the host's own page first, in case those labels have moved.

Preview while you work: `npm run dev`, then `http://127.0.0.1:8787/`. In the
Claude desktop app that is the `preview-astro-windows` or `preview-astro-mac`
configuration in the pane beside the chat.

## The repeating shape, when you have one

Most of what a generator is for is the header and the footer, and that is what
the command above gives you. The other half is a set of pages that are the same
page with different words in it: a page per service, a page per location, a page
per member of the team. Astro calls that a collection, and it is one Markdown
file per entry with the page itself written once.

You do not get it by default, because on the day you add a second page you do
not want two invented services sitting in your site. When the repeating shape is
real:

```
node tools/generator/activate.mjs --with-collection
```

That brings in a worked example: two services, written out as a plumber would
write them, the page that lists them at `/services/`, and the one template that
makes a page for each. Read them, then delete both entries and write your own
from `content/brief.md`. Everything about them is yours to overwrite.

Two things to know before you run it. **It adds one item to your nav**, pointing
at `/services/`, because a page nothing links to is a page nobody finds and the
checker blocks it. The word it uses is `Services`, which is almost certainly not
your word: rename it. What it costs is one more item in the bar, which on a phone
is another row of it on every page. And **the two pages it brings in carry a few
lines of their own CSS**, a reading column, because your design has no opinion
about pages it has never seen and without one a paragraph runs the whole width of
the screen. Both files say so at the bottom, and both say to take it out once the
page is written properly in your design's own section styles.

Every page still has to earn its address. A page per service is right where the
service has its own content and its own customers looking for it; a set of pages
from one template with the words swapped is what `docs/pages.md` and the
checker's similarity warning exist to stop.

## Turning it off

```
node tools/generator/deactivate.mjs
```

The built pages are plain HTML, so going back is a copy: `dist/` goes back over
`site/`, the scaffold comes out, Astro and its two commands come out of
`package.json`, the `Build` line says `static` again, and the reversal is
recorded in the brief. Then put the two fields back:

| Field | Before | After |
|---|---|---|
| Build command | `npm run build` | `exit 0` |
| Build output directory | `dist` | `site` |

It asks you to save your work first, because it replaces what is in `site/`.
This is the reason the kit tells Astro not to squash the output: the file you
fall back to should be one you can read.

The same command is also how you clear up a run of `activate.mjs` that stopped
partway — a machine switched off, a terminal closed. Turning the generator on is
all or nothing: it works the whole conversion out before it writes a single
file, and if anything goes wrong while it is writing, what it had written is
removed and what it had changed is put back, so the `Build` line still says
`static` and `site/` is exactly as it was. If a run is killed outright in the
second or two while it writes, files can be left at the project root; run
`deactivate.mjs` and it takes them out and says what it removed. It never
touches `site/` while doing that.

## When a kit update moves the version

`update-kit` changes the kit's own copy of the pin, in
`tools/generator/pin.json`, and the scaffold beside it. It does not touch your
`src/`, your `astro.config.mjs` or your `package.json`, because those are yours.
So an update leaves you one step to take, and only if the generator is on:

```
npm install --save-dev --save-exact astro@<the new version in pin.json>
npm run build
node tools/check.mjs
```

Build and check before you push, as always. If the new version has changed
something your pages relied on, the build says which file and which line, and
the way back is the version you were on: the same command with the old number.
Your assistant reads the change log for that version first and tells you in a
sentence whether anything here is affected.

If the scaffold itself changed, the `pages` skill offers to re-apply the changed
parts to your `src/` and shows you the difference before anything moves.

## Reading the current documentation

Astro's own documentation is at `https://docs.astro.build/`, and the page
written for AI assistants is at
`https://docs.astro.build/en/guides/build-with-ai/`. Astro publishes no
`llms.txt` (checked 2026-09-13); what it publishes instead is a documentation
server an assistant can ask questions of. It answers questions and can do
nothing else: no account, no key, and no way for it to touch anything of yours.

Claude Code:

```
claude mcp add --transport http astro-docs https://mcp.docs.astro.build/mcp
```

Codex, in `~/.codex/config.toml`:

```toml
[mcp_servers.astro-docs]
command = "npx"
args = ["-y", "mcp-remote", "https://mcp.docs.astro.build/mcp"]
```

Both are optional, offered at this step and nowhere else, and nothing in the kit
depends on either. `docs/integrations.md` has the removal and refresh lines.

One rule holds whichever you use, and it is in the hard rules in `AGENTS.md`:
**read the documentation against the version installed here.** The current docs
describe the current release; this project is pinned, and the pin is in
`package.json`. A page that says a thing was removed in the next major version
is describing a version you are not on.

## If you would rather use Eleventy

You can. The kit's job is to tell you what a choice costs, not to fence you in.
Eleventy is another well-established generator and it does this job too, with
some real advantages for exactly this kind of site. What the kit measured on
2026-09-13:

- **It leaves your HTML alone.** With a shared layout, an Eleventy page came
  out of the build byte for byte as it went in: comments, spacing, everything.
  Astro re-writes it.
- **A lighter install**: about 22 MB against Astro's 155 MB, and nothing
  compiled for your particular machine, which is the part most likely to fail to
  install on an unusual laptop.
- **A lower Node floor**: version 18 and up, against 22.12 and up, and no rule
  about odd-numbered versions.
- **Fewer upheavals**: three major versions since January 2022, none in the last
  two years.
- **Migration is additive**: your pages stay where they are, each gains a few
  lines at the top, and no address changes.

And what it costs here:

- **The kit does not set it up for you.** There is no scaffold, no activation
  script, no reverse path and no `update-kit` pin. You and your assistant write
  the config, the layout and the build settings, and you keep them.
- **Support is thinner on our side.** The person behind this kit knows Astro,
  the product's own site is built with it, and both assistants have seen far
  more Astro than Eleventy. The kit's answer to a build that will not run is the
  documentation and your assistant reading it, not a written step.
- **The project is renaming.** Eleventy is becoming **Build Awesome**, announced
  3 March 2026, with v4 shipping under that name. The project says it is keeping
  compatibility with existing Eleventy projects, plugins and build commands, and
  there is a paid Pro tier that it says is not required to use it. Version 3
  documentation is at `https://www.11ty.dev/docs/` and version 4 documentation
  is at `https://build.awesome.me/`. Check both addresses on the day: this is a
  move in progress, not a settled fact, and where the documentation lives may
  have changed again by the time you read this.
- **The Node floor rises at v4**: the v4 alpha asks for Node 22.15 or newer, so
  the lighter-requirement advantage above holds only while you stay on v3.

There is no official Eleventy skill or documentation server for an assistant to
install (checked 2026-09-13), and a third-party directory that lists an
"Eleventy MCP Server" credited to the project is wrong: no such thing exists.

If you choose it, the rest of the kit still applies. The addresses, the
`404.html`, the `_redirects` codes, the checker and the deploy steps are about
your site, not about which program built it. Record the decision under
`## Decisions` in `content/brief.md`, with the version and the date, so the next
session knows what it is looking at, and set the `Build` line in `PROGRESS.md`
to `eleventy <version>` and its build command and output folder on the host to
whatever your setup produces. The checker reads that line: `astro` sends it to
`dist/`, anything else it does not recognise leaves it on `site/`, so point the
checker at your output folder by name (`node tools/check.mjs _site`) until it
knows the word.
