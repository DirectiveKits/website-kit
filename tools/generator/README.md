# The generator scaffold

Nothing in this folder runs. It is the shape of an Astro project, kept here
until an owner decides they want one, and it is part of the kit: `update-kit`
maintains it, the same as it maintains `tools/check.mjs`.

The site is built by Astro only when the `Build` line in `PROGRESS.md` says so.
That line, and nothing else, is the switch. The presence of a file has never
been the switch and must not become one: a kit update that shipped a config file
into a project would otherwise turn every static site into a generated one
overnight.

Read `docs/generators.md` first. It is the owner-facing page: when a generator
is worth it, what Astro costs, and how to go back. This page is the file list.

## What is here

| File | What it is |
|---|---|
| `astro.config.mjs` | Static output, `trailingSlash: 'always'`, `build.format: 'directory'`, `compressHTML: false`, `site` from the `SITE_URL` environment variable or filled in at activation. Every value has its reason in a comment beside it |
| `src/layouts/Base.astro` | The head boilerplate, the header, the nav and the footer, once, with props for `title`, `description`, `canonical`, `current` and `noindex`, and a `<slot />` where the page's own markup goes. This example copy is replaced at activation by one built from the owner's own site |
| `src/pages/index.astro` | The home page wrapped in that layout: the design's sections, and nothing else |
| `src/pages/404.astro` | The not-found page. Astro writes this one to `dist/404.html` at the root, which is the file every host looks for by that name. Its links are root-relative, because a host serves it at whatever address was mistyped |
| `src/content.config.ts` | The collection example: services, one Markdown file each, with a schema |
| `src/content/services/*.md` | Two example entries, a plumber's, invented, to be deleted once the owner's real ones are written. Real copy, not notes about copy: they are what the finished shape reads like, and every word of them is the owner's to overwrite |
| `src/pages/services/[slug].astro` | One template, one page per entry, at `/services/<slug>/` |
| `src/pages/services/index.astro` | The page the nav item points at, listing the collection |
| `pin.json` | The versions: Astro `7.3.2`, Node `22.23.2`, the date they were checked, and why each. This file is the pin. Nothing is installed until activation reads it |
| `activate.mjs` | Copies this scaffold into the project, converts `site/` into it, installs Astro at the pinned version and adds the two scripts. Runs once |
| `deactivate.mjs` | Copies the last build back into `site/`, takes the scaffold out, and removes Astro and the two scripts again. It is also the clear-up for a run of `activate.mjs` that was killed partway: with the `Build` line still saying `static` it reads what is actually on disk, takes out what activation puts there and says what it removed, and it never touches `site/` doing it |

## Astro is not in the kit's package.json

The root `package.json` carries Playwright, for the checker, and nothing else.
An owner who never turns the generator on should never download 150 MB of one,
and `npm install` for the checker is compulsory (decision 76), so the generator
cannot sit in the same dependency list.

So the pin lives in `pin.json`, which is the kit's file and which `update-kit`
moves; activation runs

```
npm install --save-dev --save-exact astro@<the pin>
```

and adds `build` and `dev` to `scripts`. From then on the project's own
`package-lock.json` carries Astro, which is what `npm ci` reads on the host and
in the checks that run on GitHub. Deactivation runs `npm uninstall astro` and
takes the two scripts out again.

When a kit update moves the pin, an activated project moves with one line:

```
npm install --save-dev --save-exact astro@<the new pin>
npm run build
node tools/check.mjs
```

## Why Node 22.23.2

Astro 7.3.2 requires Node `>=22.12.0` and refuses odd-numbered majors, so the
22 line is the floor and 23 is not an option. Cloudflare Pages build image v3
runs Node 22.16.0 by default, which is the same line and would nearly do: but
one of Astro's own dependencies, `undici` 8.10.2, asks for `>=22.19.0`, and
`npm install` says so. So the pin is the newest Node 22, 22.23.2 (checked
2026-09-13), which satisfies every engine declared in the tree, stays on the
major Cloudflare's image is already built around, and stays even-numbered.

Build image v3 does not read `engines` from `package.json` and no longer
resolves codenames such as `lts/*`, which is why the pin is a plain number in
`.node-version` and not either of those. Netlify reads the same file, prefers
`.nvmrc` if one is there, and defaults to a newer major without it. `update-kit`
moves this number with the Astro pin.

## Activating

From the project root, with the owner's decision recorded:

```
node tools/generator/activate.mjs
```

It refuses to run twice, and it refuses to run on a project with no `site/` to
convert. It copies `astro.config.mjs` and `src/layouts/`, writes `.node-version` from
the pin, writes a page under `src/pages/` for every page in `site/`, moves the
assets to `public/`, installs Astro and adds the two scripts, writes the `Build`
line in `PROGRESS.md` and the decision in `content/brief.md`, adds `dist/` to
`.gitignore`, and prints what it did and how to undo it.

The collection example is left here unless `--with-collection` is passed. An
owner adding a second page does not want two invented services in their site;
the day a repeating shape is real, run it again with that flag or copy the five
files across by hand.

## What the collection example knows and what it does not

The pages it brings in have to pass `tools/check.mjs` the minute they land, or
the owner meets a wall of blockers the kit made, at the moment they are least
able to tell their fault from ours. Three of the four things needed for that are
not in the scaffold's gift, so activation fills them in as it copies:

| What | Where it comes from | If it is not found |
|---|---|---|
| The business name, after the pipe in each title | the `Business:` line in `PROGRESS.md`, and failing that the mark on the home page, which is the second link in the body pointing at the top of the page | `const business = ""` stays as it ships, the titles are the headings and nothing after them, and the report says so |
| What this design calls the box that holds a section in from the edge | the first class on the first element inside the first section of the home page: `hold` in `bold-trade`, `inside` in `warm-local` | the files keep `hold`, the kit's first design's name for it |
| A nav item pointing at `/services/` | added to the nav in `src/layouts/Base.astro` | — |

The nav item is the one edit activation makes to the owner's own chrome, and it
is made because the alternative is worse: the nav came off the owner's home page
and has never heard of `/services/`, and a page nothing links to is a blocker.
It costs one more item in the bar, which on a phone is another row of it on every
page. The label is `Services`, which is right on a first build and wrong in most
designs' voices; the report says to rename it.

The fourth thing is the measure. The design's stylesheet paints the ground and
the padding of `#title` and `#services` and has no opinion about how wide the
words inside them run, because these two pages are not in the design: left alone
a Markdown paragraph sets one line across the whole container, which is three
blockers. So each of the two pages carries a scoped `<style>` block holding a
30em reading column, centred, and the margin under a heading that the designs
leave to their own section classes. It is the only CSS the generator adds to a
page, it is a floor rather than a design, and it says in the file that it goes
the day the page is written properly in the design's own section classes.

`site/` is left exactly where it is, untouched, as the record of the last static
state. Nothing reads it once the `Build` line says `astro`.

## All or nothing

Activation reads the pages, lifts the chrome and renders every file it is going
to write before it writes any of them, so a page it cannot convert stops the run
with the project untouched. While it writes it keeps a journal in this folder,
naming every file it is about to make and holding what it is about to change;
the journal goes the moment it finishes. If a write fails halfway the journal is
what puts the project back, and if the machine is switched off mid-write it is
what `deactivate.mjs` reads to clear up. An owner never gets a stack trace out of
either: they get a sentence, one line naming the fault, and their site as it was.

## Going back

```
node tools/generator/deactivate.mjs
```

The built pages in `dist/` are plain HTML, so the reverse is a copy: they go
back over `site/`, the scaffold comes out, the `Build` line says `static` again,
and the two host fields go back to `exit 0` and `site`. That is why
`compressHTML` is false: the file an owner falls back to should be one they can
read.

## What this scaffold will not do

No adapter, no server islands, no actions, no `client:` components. Each of
those turns `dist/` from a folder of files into something with a runtime or a
server behind it, and the kit's promise is that the folder keeps working on its
own. An owner who wants one of them can have it, per the hard rules in
`AGENTS.md`: say what it costs, which of the kit's checks stop covering it, and
who fixes it in a year. Then write it down under `## Decisions`.
