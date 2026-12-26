# tools

Some of these help you build the site, one decides whether it is finished, two
stand behind that one so it cannot be walked past, and two are not about your
site at all.

| File | What it does |
|---|---|
| `check.mjs` | The checker. Everything below is about this |
| `check-browser.mjs` | The half of the checker that needs a browser. Not run on its own |
| `check.test.mjs`, `fixtures/` | The checker's own test: a good site that must pass and a bad one that must trip every blocker. `npm test` |
| `check-set.mjs` | The set checker, for us and not for you. See the last section |
| `serve.ps1`, `serve.py` | The preview server, Windows and Mac |
| `resize.ps1` | Resizes a photo on Windows, and crops it centred to a slot ratio |
| `social-card.mjs` | Draws the picture a shared link shows, and the icon a phone home screen saves |
| `status.html` | The progress board |
| `hook-gate.mjs`, `hook-gate.test.mjs` | The gate. Claude Code runs it before every `git commit` and `git push` and it stops them on a blocker. A backstop; Codex has none and nothing depends on it |
| `hook-session-start.mjs` | Puts `KIT-VERSION` and `PROGRESS.md` in front of the assistant at the start of a Claude Code session |
| `update-kit.mjs`, `update-kit.test.mjs` | Brings the kit itself up to date from a tag or an unzipped folder, never your site. `--dry-run` first, always. `npm run update-kit` |

## The checker

```
node tools/check.mjs                            check site/ (or dist/, see below)
node tools/check.mjs --design templates/bold-trade   check a design instead
node tools/check.mjs --json                     the same run, for a machine
node tools/check.mjs --no-browser               the file checks only
node tools/check.mjs --fixes                    only what is open, one line each
node tools/check.mjs --shots /tmp/shots         also save a picture of every page
node tools/check.mjs --today 2026-12-14         treat that as today (closure dates); or CHECK_TODAY=2026-12-14
node tools/check.mjs --tier showcase            hold the site to a tier: brochure, showcase or interactive
```

It checks every page in the folder: `index.html` at the root as the home
page, every other `index.html` as a sub-page, `404.html` as the not-found
page, and then the site as a whole. When there is more than one page the
report is grouped by page, home first, then "Across the site". It prints a
line per check, then the warnings, then one verdict:

```
SITE READY
```

or

```
3 BLOCKERS
  - Contrast, measured against what is painted behind: 2 pieces of text below the floor
  ...
```

A blocker means the site does not go out. The `review` step fixes them, `update`
will not commit while one is open, and `deploy` will not push. GitHub runs the
same checker on every push, so a laptop with nothing installed still gets the
answer. A warning is a suggestion and never stops anything.

Exit code 0 means ready, 1 means there is at least one blocker, 2 means the
checker itself broke.

### The fix list: `--fixes` and `fixes` in `--json`

For an assistant that has to act on a run, not for an owner to read. Every
blocker and warning becomes one entry: the check's id, the page, the selector
and line when the message names them, and the fix.

```
3 BLOCKERS, 5 warnings
BLOCK href [/ line 30] write about/ so every host serves the same address
BLOCK skip-link [/about/] the first link in <body> wants to be <a href="#main">Skip to the page</a> ...
warn  lazy-first-screen [/ section#hero div.hold img] ... take the attribute off this one
```

`--json` carries the same entries as a `fixes` array of `{severity, check,
page, selector, line, problem, fix}` beside the full `checks`. Nothing is
kept in a second table: a finding already says what is wrong and, after its
first `; `, what to do, and the list is read off that, so a reworded check
rewords its fix. The exit code is the same as without the flag. More than
eight of one check on one page print as "and N more"; the JSON keeps all.

### Looking at the pages: `--shots <dir>`

The checker already renders every page at 390 and 1440 pixels. `--shots`
also saves what a visitor would see, for whoever is judging the look, into
`<dir>` (created if it is missing):

| File | What it is |
|---|---|
| `<page>-390.png`, `<page>-1440.png` | the whole page, as it is |
| `<page>-390-first.png`, `<page>-1440-first.png` | the first screen alone, at 390 × 844 and 1440 × 900, with reduced motion |
| `<page>-390-photos.png`, `<page>-1440-photos.png` | the same, with the checker's stand-in photograph in every photo slot; written only for a page that has photo slots |

`<page>` is `home`, `404`, or the page's folder with slashes turned into
hyphens (`menu`, `services-hot-water`). It works with `--design` too. It needs
the browser: with `--no-browser`, or where none can be found, nothing is
written and the run says so. Without the flag nothing is written. These are
not the pictures the contrast check reads, which have the type made
transparent on purpose; and the `--json` run lists the files it wrote under
`shots`. The look pass that uses them is in `AGENTS.md`: look against the
design's rules in `templates/README.md`, fix, look again, two rounds at most.

### What it needs

Node 20 or newer, which the setup guide installs. That alone runs every file
check. The browser checks need Playwright as well: run `npm install` once in the
kit folder, and the checker drives the Chrome or Edge already on the machine. If
there is neither, `npx playwright install chromium` gets a browser of its own.
Without Playwright the browser checks report as not run, never as passed, and
they still run on GitHub.

Nothing the checker installs ever reaches `site/`. The website stays plain HTML
files, one stylesheet and its pictures, with no build step, and it will still
work in ten years if every tool here disappears.

### Tiers: `--tier <brochure|showcase|interactive>`

A site is held to one of three tiers. The tier changes which budgets apply and
adds checks; it never removes a safety check.

Record the agreed choice on a line of its own in `PROGRESS.md`, for example
`Tier: interactive`. The checker takes an explicit `--tier` first, then
`"tier"` from the checked folder's `site.json`, then the progress line, then
`brochure`. A file such as `{"tier":"interactive"}` travels with a standalone
example. Keep it in sync if you copy one. For Astro use `public/site.json`
so it lands in `dist/`. Broken JSON or a blank, non-text or unknown tier
stops the run with exit code 2. The hook reads the same blocker.
A design folder checked with `--design` is a brochure unless
`--tier` is given; `site.json` and `PROGRESS.md` are not read for it. The
`--json` output carries `"tier"`, and the printed header says `, showcase tier`
for anything but a brochure.

**`brochure`** is the default and is exactly what this document describes
below: every id, threshold, severity, text line and exit code is unchanged.
Leave the flag off and nothing about a run differs from before tiers existed
except the extra `tier` field in `--json`.

**`showcase`** is for a brand, product or studio page with bold art direction
and scroll storytelling in CSS and a little script of its own. Everything in
the brochure still runs (contrast, headings, landmarks, alt text, focus, no
request to anybody else's server, the layout checks), and these change or are
added:

| Check | Rule |
|---|---|
| `js` | The brochure's twenty-line inline limit gives way to `js-budget`. |
| `js-budget` | Every `.js` or `.mjs` file in the folder plus every inline script that is not data. Pass up to 60 KB gzipped and 180 KB raw; warn above 45 KB gzipped; block above 60 KB gzipped or 180 KB raw. |
| `css-budget` | All CSS together: pass to 48 KB, warn above, block above 64 KB. The brochure's 25 KB note on `styles.css` does not apply. |
| `reduced-motion` | Block when the CSS uses `@keyframes`, `animation:`, `animation-name:` or `animation-timeline:` and has no `@media (prefers-reduced-motion: reduce)` block. |
| `flashing` | Block an infinite animation shorter than 0.34 s (more than three flashes a second). |
| `external`, `live-requests` | Unchanged, and the reason script can be allowed at all: any `http(s)` script, stylesheet, font or media file blocks, and the browser run blocks on any request that leaves the folder. |
| `height` | Phone home page warns above 6,500 px and blocks above 8,500 px, instead of 4,500 px. |
| `js-off` | Browser: with JavaScript disabled, block when the page has under 80 characters of text, has no `h1` or a hidden one (`opacity` 0, `display: none`, `visibility: hidden`, on it or around it), or `main` has no height. This is what catches a page the script draws, and a reveal effect that leaves the heading at `opacity: 0`. The 404 page is held to the heading rule only. |
| `reduced-motion-live` | Browser: with reduced motion asked for, block when anything in `main` or the header is still at `opacity: 0` after the page has been scrolled through, or when an infinite animation longer than 50 ms is still running. |

**`interactive`** is a showcase with tools in it: a calculator, a configurator,
a pricing explorer, a canvas or WebGL scene. It runs every showcase check and
changes the budgets and adds these:

| Check | Rule |
|---|---|
| `js-budget` | Pass up to 150 KB gzipped and 450 KB raw; warn above 120 KB gzipped. |
| `css-budget` | Pass to 60 KB, warn above, block above 80 KB. |
| `offscreen-pause` | Warn when the script uses `requestAnimationFrame` or the page has a `<canvas>`, and nothing in the script mentions `IntersectionObserver` or `visibilitychange`. A loop nobody can see still drains a phone's battery. |
| `controls-named` | Block a `button`, `input`, `select`, `[role=tab]` or `[role=slider]` in the HTML with no accessible name: no text, `aria-label`, `aria-labelledby` or `<label>`. |
| `controls-named-live` | Browser: the same rule on the page after the script has run, for controls the script drew. |
| `interactive-errors` | Browser: block on any `console.error` or uncaught exception while the page loads, while Tab is pressed a few times and while the first few buttons and tabs are pressed. |

A few things stay as they are in every tier: the 2 MB ceiling on the folder,
no CDN, no font from somebody else's server, and the focus-indicator check.
The browser intercepts outside HTTP and WebSocket requests during measurement
and simulated interactions. The report names the destination when a button
tries to contact another service. Test real links separately in the preview.

### Which folder

The `Build:` line in `PROGRESS.md` says where the finished pages are. `static`,
or no line at all, means `site/`. `astro <version>` means the site is built by
Astro and the checker reads `dist/`, the built output, and stops with a
blocker that says to run the build first if `dist/` is not there. A folder
named on the command line overrides both.

The `Host:` line says which host's rules apply to `_redirects` (Cloudflare
Pages unless it says Netlify or GitHub), and the `Live URL:` line is what
every page's canonical has to match once it is written.

### Two ways to run it

**On a site**, run `node tools/check.mjs`. A Website Studio import records its
starting design in `site.json`, for example
`{"tier":"interactive","template":"marlow-roasters"}`. Otherwise the checker
uses the `Template:` line under `## Decisions` in `content/brief.md`. It looks up
that folder in `templates/` or `showcases/` and checks the sample details listed
in its README. An imported design with an unreadable sample list stops the check.
Only the source name in `site.json` is excluded from sample matching. Other
fields, local scripts (including download text) and the sitemap are checked.

**On a design**, with `--design`: the same checks, held to the library's bar
rather than the owner's. Six checks are stricter here, because a design is
meant to be finished before anyone fills it in: the section count, the template
headings, the number of transitions, the stranded-column test, and the two that
read the design's own README against its folder, the "Replace these" rows and
the sections the README names. One is softer: a design with no `404.html` gets
a warning, not a blocker, until every design carries one.

### Home page, sub-page, 404

The home page is held to the whole one-page contract. A sub-page (any
`index.html` not at the root) is held to the second-page shape: a title band
where the hero was, so no hero-first rule and no section-count rule, and
otherwise the same landmarks, type, contrast, overflow, photo-state and link
checks. Its composition checks (the stranded column, the two hole tests) are
warnings rather than blockers, because a menu or a gallery is the owner's
content and not a design's device. The 404 is a sub-page that lives at the
root: it needs no canonical and no Open Graph, it is not asked for a section
composition at all (it is one sentence and a button), and its links are
expected to be root-relative, because a host serves it at whatever depth the
missing address had.

The "something to do at the top and at the end" rule is the home page's. A
sub-page carries the header and the footer, so it is only asked to have
something to act on somewhere.

---

## Every check, and why it is there

### Structure

**Document shell.** Doctype, a `lang` on `<html>`, `<meta charset>` first in the
head, a viewport meta. *Why:* a missing viewport meta is the difference between
a page that fits a phone and a shrunken desktop page, and it is invisible on a
laptop. Charset first is a browser rule, not a preference: declared late, the
first accented character can come out as mojibake.

**Tags match.** Every tag that opens, closes. *Why:* browsers forgive an
unclosed `<div>` by guessing, and the guess is usually a section that swallows
the rest of the page. It looks fine until one width, where it does not.

**One h1.** At least one, and it is the promise; none is a blocker. More than
one is a warning: the HTML standard allows it and the kit's style is one, so
it should be a decision. *Why:* search engines and screen readers both use it
as the title of the page.

**Headings in order.** No jumping h2 to h4. *Why:* a screen reader user moves
through a page by heading level. A skipped level reads as a missing section.

**Landmarks.** A header, a main and a footer. A warning, not a blocker.

**Sections.** On the home page there is a `hero`, the ids are the kit's own so
the top bar links resolve, and no two sections share an id. On a sub-page only
the duplicate-id rule applies: its sections are whatever that page is about.

**Section count.** Six sections is the ceiling, on the home page. *Why:* the
best one-page sites run four to six. Eight is the shape that makes every site
look like every other site, and it makes the page longer than anyone scrolls.
A seventh is allowed if the design README says why, on a line beginning
`Sections:`.

**A skip link.** The first link in `<body>` jumps to the content, on every
page. *Why:* the same nav now sits at the top of every page, and a keyboard
user tabbing through it on each one is the thing WCAG's bypass-blocks rule
exists for. It was always there in the designs; it is binding now that there
is more than one page.

**One current nav item.** `aria-current="page"` on at most one element per
page. *Why:* two nav items both claiming to be the page on screen is a screen
reader told two different things.

### Head

**Title.** Present, and between 15 and 60 characters counted as a reader sees
it, so `&amp;` counts as one. Missing is a blocker; the lengths are warnings.
*Why:* past about sixty a search result cuts the rest off, usually mid-word
on the business name. That is a rule of thumb, not a Google rule: Google
states no limit and cuts by pixel width, so it is a warning and is labelled
as one.

**Meta description.** Between 50 and 155 characters. *Why:* this is the sentence
under the link in a search result. Too short and Google writes its own from the
page; too long and it is truncated.

**Open Graph.** A title and a description, and if there is an `og:url` or an
`og:image` they are full `https://` addresses, with `og:url` ending in `/`.
*Why:* this is what appears when the owner sends the link to a customer on
WhatsApp or posts it on Facebook. A relative `og:image` shows nothing at all.
The 404 page is never shared, so it is not asked for these.

**Canonical address.** When present, a full `https://` address ending in `/`.
Once the `Live URL:` line in `PROGRESS.md` is written, every page has one and
it is that page's own live address, and `og:url` matches it. Before deploy
there is none, and that is right. The 404 carries none. *Why:* the canonical
tells a search engine which address is the real one, so a site reached two
ways still counts as one. A canonical that points at a different page, or at
the `pages.dev` address after the domain has moved, is the site telling
Google to rank somewhere else.

**Favicon.** Linked, and the file is in the folder, read from the page that
links it: `favicon.svg` on the home page, `../favicon.svg` on a sub-page.
*Why:* it is the difference between a tab that looks like a business and a
tab that looks like a draft.

**The picture a shared link shows.** A warning while the site has no address,
and a blocker once it has one and a page carries no `og:image`. Where there is
one, it names a file that is in the folder and that file is a PNG or a JPEG;
under 600 by 315, or a long way off 1.91 to 1, warns. The 404 is skipped, and
so is a design folder, which has no business to carry words for. *Why:* every
design in this kit is drawn to look finished with no photographs, which is
right for the page and wrong for the link: with no `og:image` the site shares
to WhatsApp, Facebook and LinkedIn as a grey box with the address under it,
and sending the link to somebody is the first thing an owner does the day it
goes live. It blocks only once the address exists, for the same reason the
canonical does: the tag has to be the full `https://` one, so before deploy
there is nothing to write, and after it there is nothing in the way. Nobody is
asked for a photograph they do not have: `node tools/social-card.mjs` draws
one from the design's own colours and the words already on the page.

**The card says what the page says.** Every card the kit draws carries, inside
the file, the h1 it was drawn from and the words that were on its button. If
the page says something else now, or the button's words are nowhere on the
page any more, this warns and names both. A photograph the owner put there
carries nothing and is never judged. What it cannot see is a colour: an
accent changed after the card was drawn leaves a card in the old colour and
nothing says so, which is why the build step draws the card after the accent
is set. *Why:* a card is a picture of
words, and a picture does not change when the words do. A promise rewritten
in March leaves a card that still says the old thing, and nobody sees it
except the people the link is sent to.

**On a phone's home screen.** `<link rel="apple-touch-icon">` and
`<meta name="theme-color">`, both warnings. *Why:* without the first, "Add to
Home Screen" on an iPhone saves a screenshot of the page instead of the
business's mark; without the second the bar above the page stays the browser's
grey. Neither breaks a page, so neither blocks, and both are one line in the
head that the kit's designs already ship.

**robots.txt.** Present, and once the folder has a `sitemap.xml`, its last line is
a `Sitemap:` pointing at this site's own `/sitemap.xml`. *Why:* without the file
every crawler gets a 404 on its first request, and a site that moved from its
`pages.dev` address keeps the old address in that line, sending crawlers to one
that no longer answers.

### Images

**Every image.** A `src` that resolves to a file in the folder, an `alt`, a
`width` and a `height`. *Why:* a broken image is the single most obvious sign of
an abandoned site. `alt` is how a blind customer knows what is in the picture,
and how the picture is described when it fails to load. Width and height in the
markup stop the page jumping about while it loads, which is the thing that makes
people mis-tap a phone number.

**Images are named and described.** A warning for a camera or screenshot
default file name (`IMG_`, `DSC`, `PXL_`, `Screenshot`), and for alt text that
is the file name again. *Why:* the file name is part of what a search engine
reads about a picture, and alt text that says `IMG_4021` tells a blind
customer nothing. Name the file for what it shows.

### Links

**Every link.** Resolved from the page it is written on, the way a browser
resolves it: `styles.css` on the home page and `../styles.css` on a sub-page
are the same file, and `/styles.css` is that file from anywhere. Every `href`
and `src` has to land: an `#id` on this page, a `../#id` or `/#id` that is an
`id` on that other page, a file that exists, or an `https://` address. Plain
`http://` and any other scheme are blockers, and so is a link that climbs
above the site folder. *Why:* a bare `#services` on a sub-page is a dead link
that a one-page checker could never see, because on one page it was always
right; and a link that goes nowhere is the visitor losing their place.

**And a page link ends in `/`.** `about` is a blocker; `about/` and
`about/index.html` are fine. *Why:* Cloudflare Pages and Netlify both serve
`about/index.html` at `/about/`, and only that form; `about` alone is a
redirect on one host and a folder listing from a file path.

**And it is spelled the way the file is.** Every `href` and `src` that lands
on a file is read back out of that folder's own listing and compared letter
for letter, and a difference of one capital is a blocker naming both
spellings. The served folder the rendered checks use answers the same way, so
`Styles.CSS` is a 404 there too. *Why:* Windows and macOS hand back
`styles.css` when the page asks for `Styles.CSS`, and Cloudflare Pages and
Netlify serve from Linux, where those are two different files. This was the
one false pass that reached production as a visibly broken site: the checker
said SITE READY twice, on the laptop and in the browser, and the site went
live with no stylesheet.

**The 404 page links from the root.** Every link and file on `404.html` is
root-relative (`/styles.css`, `/menu/`). A relative one is a warning. *Why:* a
host serves the 404 page at whatever address was missing, `/menu/typo/`
included, and from there `styles.css` points at a folder that does not exist.
The page renders unstyled exactly when a visitor is already lost.

**The nav never opens a PDF.** A nav item whose target ends in `.pdf` is a
blocker. *Why:* a menu or a price list is a page. A PDF hands a phone a file it
cannot search, scale or come back from, and it is never what the nav points
at; it may be a download on the page.

**Phone links.** `tel:` is digits with a country code and nothing else. *Why:* a
phone link with spaces or brackets in the `href` fails silently on some
handsets: the tap does nothing. And without the country code it fails for anyone
dialling from overseas, or from a phone with an overseas SIM. The number *shown*
on the page keeps its spacing; only the link is bare digits.

**Email links.** A working address shape.

**A link to a map.** A warning if there is none. *Why:* for a shop, a cafe or a
clinic, "where is it" is the second thing a visitor wants and the first thing
they tap.

### Requests

**Nothing loaded from the internet.** No script, stylesheet, image, font or
iframe fetched from another server in the markup, on any page, and every one
of them a file that exists when read from that page. **The stylesheet asks the
internet for nothing** is the same rule for the CSS: no `@import`, no `url()`
from another server. A font file sitting in the folder is fine and is reported
with its size; over 40 KB it is flagged. *Why:* this is the promise the whole
kit rests on. A page that fetches
a font from someone else's server breaks when that server does, loads slower on
a bad connection, and sends every visitor's address to a third party, which is a
privacy question in Europe. A site with no external requests still works in ten
years.

**JavaScript.** Counted. Twenty lines is the allowance, for a nav toggle or a
call bar. *Why:* every line is something that can break in a browser you have
never seen, on a page that must work without it.

### Content

**No leftovers.** No `lorem`, `TODO`, `placeholder`, `Your Business`, `xxx`, and
on a real site no sample domains either. *Why:* this is the embarrassment that
actually happens. It ships at 11pm and a customer finds it.

Two of those are narrower than they read. `placeholder` is the word in the
copy, not the `placeholder` attribute on a form field and not `::placeholder`
in the stylesheet, both of which are how a real form is written. The filler
number is `555-` followed by four digits with nothing but a separator in
front of it, so the US convention is still caught and `(02) 9555-1234` is
not: Sydney's 9555 and 8555 exchanges are real numbers belonging to real
businesses, and this rule blocked one of them.

**Sample details replaced.** Every row of the "Replace these" table in the
design's README, searched for across the whole site folder, comments aside
(see below). *Why:* the designs ship
with a complete fictional business in them. A phone number left behind is a real
number to somebody, and the owner's site asks people to ring it.

**And greped for however it was written down.** The match is
case-insensitive, so a name a stylesheet sets in capitals is still found
(`Cutthroat` catches `CUTTHROAT`), and the folder is searched decoded as well
as raw, so `&#8217;` and a percent-encoded `mailto:` subject are searched as
the words they stand for. The same decoding is used for the never-publish
list. *Why:* every one of those is a way a sample detail, or an owner's home
address, survives a grep and ships. The table itself is also read column by
column: two shapes exist in the library, `Sample | Where` where the first
column is the literal words and `Slot | Sample | …` where the first column is
a label like "Hero lead", and the header row says which, so the tool never
greps a real page for the word "Heading".

**Comments are not the page.** For this check, and this check only, the
`/* ... */` comments in a stylesheet and the `<!-- ... -->` comments in a page or
an SVG are left out, because nobody reads them and a design's first comment line
names the sample business. Copy, attributes, `content:` strings, addresses in
`url()`, structured data, the manifest and the text files are all still searched,
and so is a comment that is never closed, since leaving it out would hide
everything after it. The never-publish check does not do this: a home address in
a comment is still published to anyone who views the source. *Why:* a site whose
words were all its own was being blocked for a line only its owner's editor
shows. The design check below is not changed by it, and a sample that lives only
in a comment still counts as really there.

**And a value that is truly theirs.** Real opening hours can equal the sample's
("7am to 7pm, seven days"), and so can "Monday to Friday". The checker cannot
tell a true fact from a leftover by looking, and guessing which strings are
"only hours" would let sample hours ship unnoticed, so the owner says. Each
blocker prints the sample exactly as written; copy it into
`content/these-are-ours.local.md` as one list item, the way the never-publish
file is written:

```
# These are ours

- 7am to 7pm, seven days. Emergencies any hour. # our real hours, checked
- Monday to Friday
```

A note after ` # ` or ` — ` is ignored, backticks are fine, and anything that is
not a list item is ignored. The match is the whole value, word for word, with
case, spacing, commas and full stops not counting: `7am to 7pm` does not
confirm `7am to 7pm, seven days...`, and one confirmed value forgives no other.
A confirmed value is never silent: the check passes and names it, with the file
it is in, on every run. The file is gitignored and stays on the laptop. *Why:* the
only other way past a true-hours false positive was to spell the hours
differently, which asks an owner to publish something less true than what they
meant. The file is for a fact the owner has not changed because it was already
theirs, never for a name, phone, email or address.

**And every row of that table is a string that is really there.** On a design,
each row is looked for in the folder, allowing for a row shortened with an
ellipsis and for a row that lists several things. A row that matches nothing
is a warning. *Why:* the table is a contract, and the check it feeds passes by
finding nothing, so a row that can never match is invisible from both ends: it
tells an owner to replace something that is not on the page, and it quietly
covers nothing at all.

**The README names real sections.** Every section id in a `Sections:` line or
in the "Optional sections" paragraph, where the sentence says it stays, goes
or carries `data-optional`, has to be an `id` in the markup, and everything
the markup marks `data-optional` has to be named there. *Why:* the optional
sections paragraph is the one an owner acts on, with a knife. A paragraph that
names a section the page does not have, or that leaves out one that can be
cut, is worse than no paragraph. A section the README only suggests adding is
left alone.

**Headings name real things.** No heading is "What we do", "How it works",
"What people say", "Who we are", "Contact" or "Find us", word for word, or one
of those with a single word added ("Contact us"). A heading that turns the
phrase around ("What we don't do") is not a hit, and neither are the headings
`AGENTS.md` recommends by name: "Reviews", "What clients say", "How we work".
*Why:* those six headings are what makes nineteen different businesses read as
one template. A heading is free space to say something true: "What a blocked
drain costs", "Booking a chair". On a real site this is a warning; on a design
it is a blocker. It used to fire on anything within two words of the list,
which flagged two of the three headings the kit itself recommends and told the
owner each was "2 words from 'what we do'" — a reason that was not true, and
under decision 27 a message with a nonsense reason is worse than no message.

**No block of place names.** A **warning** for a run of five or more
capitalised names in one sentence, separated by commas, dots or bullets, with
a word like "areas", "suburbs" or "postcodes" beside it, or eight in a row on
their own. Each name is one to three capitalised words with no digit, and a
closing "and X" counts as one more. *Why:* Google's spam policy names "blocks
of text that list cities and regions that a web page is trying to rank for",
and the price is a manual action against the whole site, which is the one
failure here an owner cannot see and cannot undo by editing.

**And it reads the block, not the text node.** The text of a paragraph, a
list or a footer is assembled first, across whatever markup it is written in:
a list item, a table cell and a `<br>` stand in for the comma the writer would
have typed. *Why:* reading one text node at a time, and skipping any node
under twenty characters, meant ten suburbs as `<li>Brunswick</li>` or as ten
links in a footer walked straight through — and those are the two commonest
ways a doorway block is really marked up. A single `<br>` was enough to defeat
it. It fired on running prose, which is where a true sentence lives, and was
blind to the marked-up list, which is where the spam lives.

**And it is the agent's judgment, not a gate.** "Servicing", "across" and
"near" are no longer locality words, because they appear in ordinary trade
copy that has nothing to do with places. With them in, this blocked a cafe's
opening days ("Open Monday, Tuesday, … right across the year"), a list of
bike brands with no place name in it at all, a list of the owner's own trade
qualifications, and a delivery area that was true — and there is no override
flag anywhere, so the owner's only way past it was to delete words they knew
were right. It now says what it found and who should read it. A check that
reads the owner's own prose informs the agent; only a mechanically verifiable
fact stops the run.

**No bare braces in the copy.** Only when the `Build:` line says Astro: a `{`
or `}` in body text is a warning. *Why:* Astro reads a brace in a template as
the start of an expression, so a brace that was fine as HTML breaks the build,
or is quietly evaluated. Write `&#123;` instead.

**Dated notices have not run out.** Any element with a `data-expires="YYYY-MM-DD"`
attribute, normally the "Closed 24 December to 2 January" line near the hours.
The date is the last day the notice should still show. On that day it passes;
the day after, it is a blocker, and the finding names the line, the notice's
words and the date, and says to take the notice down or move the date if the
closure was extended. A value that is not a real calendar day in exactly that
shape (`2 Jan 2027`, `2026-02-30`, `2026-1-2`, empty) is a blocker too. *Why:*
a notice that outlives its closure tells customers the shop is shut when it is
open, and nothing else on the site would ever notice. An unreadable date would
mean nothing is guarding the notice at all, so it stops the run, and the fix is
one line. A page with no `data-expires` passes. See
[docs/hours-and-closures.md](../docs/hours-and-closures.md).

**Special hours in the JSON-LD have not run out.** Every
`specialOpeningHoursSpecification` entry in the page's structured data
(a single entry, an array, or inside `@graph`). Its `validThrough` is a day
(`2027-01-02`) or a date-time (`2027-01-02T23:59:00+08:00`); the first ten
characters are compared. One before today is a warning, and so is one the
checker cannot read. *Why:* nobody reading the page sees this, so it does not
stop a publish, but Google does read it, and a closure that ended in January and
is still there in March can keep showing "closed" in search. The fix is to remove
the entry or move `validThrough`.

"Today" in both is the calendar date on the machine running the checker, in its
own time zone, so a Perth owner at nine in the morning is not told it is still
yesterday. To test or to see what a site will say on a later date, pass
`--today 2026-12-14` or set `CHECK_TODAY=2026-12-14`; the flag wins if both are
given. A date that is not a real `YYYY-MM-DD` stops the run with exit code 2, and
`--json` prints the date used as `today`.

### Layout

**No fixed widths that break a phone.** Nothing pinned wider than 320px, and
every `white-space: nowrap` is reported with the rule it sits in and the words
that rule actually lands on, read out of the markup. *Why:* the commonest way to
break a site after launch is to make the phone number bigger and stop it
wrapping. It looks right on the laptop it was done on and pushes the whole page
sideways on a phone. `nowrap` on `"6:30am"` is a short label and fine; `nowrap`
on `"8am to 10am, open floor"` is the next thing to break, and the difference
should be visible in the warning rather than in the file.

**Images shrink to fit.** `max-width: 100%` is set somewhere.

**A CSS escape keeps its space.** A hex escape in a `content` value swallows
the space written after it, so `content: counter(step) " \00B7 "` draws the
dot with nothing after it. Reported as a warning with the rule it sits in.
*Why:* everybody writing a `::before` makes this one once, and nobody sees it
by reading the source, because the source looks right.

**Motion is declared.** Zero transitions, or at most three, each named in the
README. *Why:* fade-and-slide-up on every section is the tell of a page nobody
decided anything about. Motion should be one choice, made on purpose, and
written down.

**And the README's own count is checked against it.** The `## Motion` section
opens by saying how many there are ("Two transition declarations", "Zero
transition and zero animation declarations"). That number is read and compared
with the number the tool counted in the stylesheet, and a mismatch is a
warning. *Why:* the README is the only place an owner is told what a choice
costs before they change it, and a README that says two while the stylesheet
says four is worse than no README, because it is believed.

### Weight

**File sizes.** The whole folder under 2 MB, no image over 600 KB, the
stylesheet under 25 KB, every page under 20 KB. *Why:* the customer looking for a
plumber is outdoors on one bar of signal. Every 600 KB photograph is a second of
them looking at nothing.

### Privacy

**Never publish.** The owner's own list of things that must not appear (the home
address, a personal mobile, a surname) lives in `content/never-publish.local.md`,
which git never sees, and every value is greped for across the whole folder,
including with the spaces and brackets taken out. *Why:* this is the check that
used to stop working the moment the first session ended, because the values were
only ever in the conversation. If the file is missing the checker says so as a
warning, and never as a pass, because "nothing was checked" is not the same as
"nothing was found".

**Photographs carry no location.** Every `.jpg` and `.png` in the folder is read
for an Exif or XMP block carrying GPS coordinates, and any that does draws a
warning naming the file and the command that takes it out
(`node tools/strip-exif.mjs <file>`, which leaves the pixels byte for byte as
they were). *Why:* a phone writes where it was standing into every picture it
takes, invisibly, and for a business run out of a house that coordinate is the
home address — the thing the never-publish list exists to protect, arriving by
a route the never-publish list cannot see, because it is not in the text of the
page. `tools/resize.ps1` drops it on Windows as part of redrawing the image;
`sips` on macOS keeps it, so the image step runs the stripper there. A warning
and not a blocker: a photo of a shopfront at a published address is nobody's
secret, and an owner is never left unable to publish their own picture.

### Pages

These look across the whole folder, and most of them only have something to
say once there is a second page.

**A 404 page.** `404.html` at the root of the folder, with no
`<meta http-equiv="refresh">`. Missing is a blocker on a site and a warning on
a design, until every design carries one. A warning if it has no `<nav>` or no
way to get in touch. *Why:* Cloudflare's own docs say that without a
top-level `404.html` Pages assumes a single-page application, and then every
mistyped address on the site returns the home page with a 200. No broken link
ever looks broken, to the visitor or to Google. This was live on every site
the kit had built. A meta refresh turns the not-found into a redirect, which
hides it again. Netlify picks up the same file by name.

**`_redirects`.** When there is one, every line that is not a comment ends in
a status code. Missing is a blocker. A code the recorded host does not
support is a warning: Cloudflare Pages takes 200, 301, 302, 303, 307 and 308;
Netlify takes 200, 301, 302, 404, 410 and 451 and has no 307. GitHub Pages
ignores the file, and the checker says so. *Why:* a line with no code is a 301
on Netlify and a 302 on Cloudflare Pages: one file, two meanings, and the
difference is whether Google moves the old address's standing to the new one.

**Every page is a folder with an index.html.** `contact.html` is a blocker;
`contact/index.html` is the shape. *Why:* Cloudflare Pages serves
`contact.html` at `/contact` and Netlify at `/contact/`; both serve
`contact/index.html` at `/contact/`. It is the only layout where the address
is the same everywhere, and it is what Astro emits, so the generator changes
no address. A search-engine verification file at the root — `google<token>.html`
or `BingSiteAuth.xml` — is not a page and is left alone, whatever is in it.
*Why:* `getting-found` tells the owner to put Google's file in `site/` exactly
as named, and the name is whatever token Google hands them. Walked as a page it
raised eight blockers, and the fix the checker suggested — move it into its own
folder — is the one change that breaks the verification it was downloaded for.

**Titles and descriptions differ per page.** No two pages share a `<title>`
or a meta description. *Why:* a shared title is two search results fighting
over one line, and Google writes its own when the description repeats.

**Every page is linked from another page.** Each content page has at least
one incoming link from some other page. *Why:* a page nothing points at is a
page nobody finds, Google included, and it is the commonest way a page written
last week is still invisible.

**`sitemap.xml`.** When there is one: every content page in it, nothing else
(not the 404, not a page that does not exist), every address a full `https://`
one ending in `/` on the live origin, no `<priority>` and no `<changefreq>`,
and `lastmod` either a real date or absent. *Why:* Google says it ignores
priority and changefreq, so they are noise that suggests the rest is stale
too; a 404 in the sitemap is asking Google to index an error; and a page
missing from it is the page Google finds last.

**One LocalBusiness block.** Exactly one business block of structured data
across the site, unless `content/brief.md` records a second premises. A block
counts when its `@type` is `LocalBusiness` or one of its kinds (`Plumber`,
`Cafe`), or when it carries a telephone, an address or opening hours. The
message says what was looked for in the brief: "second premises", "second
location" or a `LocalBusiness:` line. *Why:* two blocks for one shop is two
listings competing for the same result. A suburb the business drives to is
not a premises.

**The header and footer match on every page.** A warning when the `<header>`,
the `<footer>` or the head boilerplate on any page is a different shape from
the home page's. Shape means tags and attributes, with links resolved to
where they land (so `../about/` on one page and `about/` on another are the
same), the current nav item and its class masked, the wording of labels
ignored, and the parts a page is meant to vary (title, description, canonical,
`og:*`, robots) left out. *Why:* until the generator is on, the header and
footer are copied into every page by hand, and a nav item added to one page
and not the others is the drift nobody notices until a customer does. It ships
as a warning; it becomes a blocker once the library has been through it.

**The phone number, email and address are the same on every page.** A
**blocker** when the header or footer of any page carries a `tel:`, a
`mailto:`, a number written out beside one, or a street address that the home
page does not. A page that simply leaves a detail out is fine; a page that
carries a different one is not. *Why:* the rest of the chrome is a shape, and
a shape that has drifted still works. A contact detail that has drifted is a
working link to the wrong number, and nothing on the page looks wrong. A live
run reverted the number on `404.html` alone: the checker named the difference
exactly, still ended `SITE READY`, and `update` committed and pushed it. The
number, the email and the address are copied onto every page, so a change to
one is a change to all.

**The nav fits a phone.** Over five top-level items is a warning; eight or
more is a stronger one. *Why:* five is what stays visible on a phone. Past
that the nav goes behind a menu button, which is the least discoverable
navigation pattern there is, and past eight the site has outgrown one level.
The footer nav carries what the header cannot.

**No two pages say the same thing.** Every pair of content pages is compared
by the three-word phrases in its main content, as sets. At half in common the
pair is a warning. Pages with fewer than forty phrases are left out, because
there is not enough to judge. *Why:* half is the point where two pages are one
page with the names changed, which is what Google's doorway rule describes.
Real pages about different things share well under a fifth, on the phrases
every page repeats ("ring us today on"), so the bar sits clear of them. It is
the mechanical half of the question the `pages` skill asks the owner: what is
true of this page and not of the rest?

### On screen

These need a browser. The folder is served to it at a made-up address through
a Playwright route that answers every request from the files on disk, so a
relative `../styles.css` and a root-relative `/styles.css` both land, as they
do on a host, and neither needs a server process. The home page is rendered
at 1440, 390 and 320 pixels wide, with reduced motion on; a sub-page and the
404 at 1440 and 390.

**How long it takes.** Measured on 2026-09-13 on the kit's own fixtures: the
home page about 1.7 seconds, each sub-page about 1.05 seconds. A design with
its sample sub-page and 404 runs in 5.2 seconds; a site of ten content pages
plus the 404 ran in 13.0 seconds, 12.4 of them in the browser. The `update`
loop assumes about a minute, so there is room for forty pages before the
widths would have to come down further.

**And the first run agrees with the tenth.** Every measurement and every
photograph waits two animation frames after `document.fonts.ready`, and again
after any scroll, because `fonts.ready` resolves when the face has loaded and
not when the text has been laid out again in it. Then the two are checked
against each other: making a glyph transparent moves no box, so the position
and width of every element is read before the probe and again after the
screenshot, and if anything has moved the page was still settling and both are
taken again, once. A button the ring test fails is photographed a second time
on a fresh page, and only a failure that survives both is reported. *Why:* a
cold first run reported a button at 1.00:1 against its own fill, three cold
starts out of three, and passed fifteen warm runs. A gate that blocks on the
first run and passes on the second teaches an owner to run it twice, which is
the end of it as a gate.

**Contrast, measured against what is painted behind.** This one is the reason
the browser is here. The page is rendered, every glyph is made transparent, a
picture is taken of what is left, and then for every line of type on the page
the actual pixels behind that line are read out of the picture and measured
against the colour of the text. 4.5:1 for text, 3:1 for large text.

*Why:* every other way of doing this is a guess. Reading the hex values out of
the stylesheet tells you what the designer intended, not what is on the screen.
It cannot see a heading that falls off the bottom of its own colour block, so
that half of it is white on white. It cannot see a colour painted by a
`::before`. It cannot see type sitting on a photograph. All three of those
shipped in the library, and all three fail here. It is also the check the kit
sells: "measured, not eyeballed" has to be true.

**Type drawn as SVG is measured with the rest.** An SVG `<text>` is type: its
`fill` is read as its colour, the plate hides SVG fills as well as CSS
colours, and it goes through the same contrast walk at the same floors, even
inside an `aria-hidden` wrapper. *Why:* one design's headline is twelve SVG
texts in aria-hidden wrappers with `role="img"` labels, so the largest type on
the page was the only type the contrast gate never measured, in any mode.
Presentational to a screen reader is not invisible to an eye.

**And it is named, and it still fits.** Every `role="img"` svg needs a
non-empty `aria-label` or a `<title>`, and drawn words inside an aria-hidden
wrapper need an accessible name somewhere: both are blockers. Two warnings sit
beside them: an accessible name that no longer matches the words it is drawn
from, and a `textLength` more than eight per cent away from what the line
actually measures in its own face, which is a headline edited without
re-measuring and a browser stretching every glyph to cover it.

**Buttons stand out from the page.** The button's own colour against the colour
painted around it, 3:1, unless it has a border, photographed twice before it
is reported. *Why:* a button that does not separate from the page is not a
button, it is a rectangle of text.

**With a photograph in every slot.** Every photo slot is filled with a
stand-in picture that runs from white to black, and the page is measured again.
Each slot must crop rather than stretch, and any type sitting over a photo must
still hold 4.5:1. *Why:* the designs ship empty and were tested empty. The owner
then does the one thing the kit asks and puts a photograph in, and a headline
that was fine on a flat colour becomes unreadable. That is a defect the owner
creates by following the instructions, which makes it ours.

**Line length.** Every paragraph between 45 and 75 characters a line, measured
from its rendered line boxes at 1440 and 320, in the element's own face on a
canvas, with its real tracking, negative tracking included. Over 75 is a
blocker, under 22 is a blocker, under 45 is a warning. The widest paragraph on
the page is printed on every run whether it passes or not, and 72 or over is a
warning that says how much room is left. *Why (the new half):* a design that
ships at 75 blocks on the owner's first rewritten sentence and a design that
ships at 71 does not, and the difference should be visible before it is a
blocker rather than after. *Why:* past about 75 characters the eye loses
its place coming back for the next line, and a column so narrow that a quote
sets one word per line is the worst typesetting there is. Both have shipped.

**Nothing runs off the side.** No sideways scroll at any of the three widths.
*Why:* a page a thumb can drag sideways feels broken even to someone who cannot
say why, and it is the defect a narrated owner cannot see for themselves.

**Nothing clipped, nothing on top of anything.** At 390 and 320, no text cut off
by something that hides its overflow, and no two pieces of text sitting on each
other. The same words painted twice, one over the other, is reported too,
because a screen reader reads them both.

**A sticky bar never covers the words.** Anything fixed or sticky is checked
against every piece of text, with the page scrolled to the foot of every section
in turn. *Why:* a sticky call bar is a good idea that eats the last two lines of
every section unless the page leaves room for it. Scrolling to the very bottom
is not enough to find it; it has to be checked all the way down.

**Keyboard focus is visible.** Every link with an `href`, button, form field
and anything with a non-negative `tabindex`, the skip link included, takes focus
the way the Tab key gives it, and its painted state is compared with the state
before: outline, border, background, underline, shadow, box. Where the indicator
is an outline or a border, its colour is measured against the band behind the
element at the 3:1 floor. *Why:* a reader moving with the Tab key has to see
where they are, and a focus ring that is the colour of the band it sits on looks
drawn but is invisible. An owner's assistant restyling a button can take the
ring away with `outline: none` and nothing used to notice.

**Page length on a phone.** Under 4500px at 390 wide, and under 4500px at 320.
*Why:* past that it is not a one-page site, it is a scroll, and the call to
action at the end is somewhere nobody reaches.

**And again with the photographs in.** The filled page is measured at 390 and
320 too, and both figures are printed beside the empty ones. Empty over the
ceiling is a blocker; filled over the ceiling while empty is inside it is a
blocker on a design's front page and a warning on an owner's site or any other
page; either way it names the slot costing the most height, measured as that slot
filled minus that slot empty. *Why:* a design that fits empty and goes over the
moment a photograph arrives ships passing and blocks on the owner's first
change, which is the one thing the kit asked them to do. Two of the four
designs reviewed on 12 September were like that and nothing said so.

**No column leaves a hole beside it.** Inside any grid or flex element with two
visible children side by side at 1440, the two heights are compared: a warning
when the shorter is under sixty per cent of the taller and the difference is
over 150px, naming the element and the pixels. Run in the empty state and again
with a photograph in every slot, because the hole usually appears when the
picture arrives. An empty photo slot drawn short is not counted in the empty
state; that is the empty-state check's business. *Why:* the stranded-column test
measures width, so a two-column row whose content spans the container reports
91 per cent and passes while carrying a 261px void under the short column. Two
of four designs failed that way and the tool said nothing.

**No section leaves a hole beside the words.** For every section at 1440, the
right-hand edge of the last glyph and the last picture against the edge the
design itself reaches: a warning when over a quarter of that measure, and at
least 200px, is empty on one side and the content is not centred. Run empty
and again with a photograph in every slot. *Why:* both the other width tests
compare boxes, and a full-width rule, border or ground touches the container
by definition, so a band whose every line of type stops 456px short of its own
edge reported 91 per cent and passed. Two designs shipped that way and three
cold reviews in a row found it by hand. Every design that has closed its holes
sits under 100px, so the band between is where the hole is.

**Nothing in the first screen is lazy.** An `<img loading="lazy">` whose
rendered position is inside the first screen, at 1440 or at 390, is a
warning. *Why:* lazy tells the browser to wait for a scroll before fetching,
and a picture already on screen then arrives late for no reason. It belongs
on the gallery below the fold, not the hero.

**The subset covers the words on the page.** Every self-hosted font in the
folder is opened and its character map read (woff2 is brotli, which Node
already does; woff, ttf and otf too), and every character any page asks that
face to draw is looked for in it, gathered across every page. Missing one is a blocker. What the page
asks for is read off the rendered page, after `text-transform`, so an
uppercased heading is checked as `É` and not as `é`. *Why:* three designs
shipped subsets missing characters their own copy used, `É` under an
uppercased heading, `½` and `†` on a menu. A character outside the subset is
drawn in the fallback face, mid-word, in the middle of a headline, and the
checker used to print the file size and stop.

**It survives Windows high contrast.** One extra render at 1440 with forced
colours on. An element that carries nothing but a background colour, no text,
no picture and no border, and goes flat when colours are forced, is a warning.
*Why:* a background on an empty element is the standard way to draw a block,
and on more than one design that block is the design's own device, which
disappears for the readers who need it most. A band whose ground goes flat is
forced colours working, so a section with content in it is left alone.

**A heading outranks the headings under it.** Inside each `section[id]`, every
`h3` against its own `h2`: larger, or identical in size, weight, case and
colour, is a warning. *Why:* the heading-order check counts levels and the
heading-size check compares them with the body, so an `h2` set exactly like
the four `h3`s under it is correct markup and one level on the screen.

**No word breaks in the middle.** At 320, any word rendered across two lines
where the break is inside the word and `overflow-wrap` or `word-break` allows
it. Hyphens and slashes are breaks the writer put there and do not count.
*Why:* `body { overflow-wrap: break-word }` is how a page stops a long word
pushing it sideways, and it also splits `Seventies` into `Seventie / s` in a
display headline, which passes clipping, overlap and overflow.

**Headings are bigger than the body text.** Every rendered `h2` and `h3` is
measured against the computed body font size at 1440, 390 and 320, and a
heading smaller than the words under it is a warning. *Why:* nothing else in
the checker reads type size. The heading order check counts levels and the
contrast check reads colour, so an `h2` set at 14px against 17px body text is
correct markup, correct colour, correct order, and not a heading anybody sees
as one.

**The empty state is composed.** Any section using under 60 per cent of its
width, with the blank part all on one side, is reported. Centred content is
fine, because that is a composition. *Why:* most designs hide an empty photo
slot with `display: none`, which leaves the text in one column and nothing
beside it. On day one, before the owner has any photographs, that is what every
visitor sees. On a design this is a blocker; on a site it is a warning, because
the owner may simply not have sent a photo yet.

**Something to do, at the top and at the end.** Something to call, email or book
within the first 640px on a phone, and again at the foot, on the home page. A
sub-page only has to have something to act on somewhere, because it carries
the header and the footer. *Why:* 640px is about one phone screen. A visitor
who has to scroll to find the phone number is a visitor who went back to the
search results.

**The rendered page asks the internet for nothing.** The same rule as above,
enforced by watching what the browser actually requests, plus any error a script
throws, plus any file the page asked the served folder for that was not
there. *Why:* a `url()` buried in a stylesheet is easy to miss by reading and
impossible to miss by watching.

---

## The test

`npm test` runs `tools/check.test.mjs`, which runs the checker on the two
folders under `tools/fixtures/` with `--json` and asserts what comes back.
`good-site/` is a home page, two sub-pages, a 404, a sitemap and a
`_redirects`, and it has to come out `SITE READY`. `bad-site/` trips every
blocker the multi-page work added at least once (a page named as a file, a
link without its slash, a bare fragment on a sub-page, a canonical without
its slash, a shared title, a missing skip link, two current nav items, a page
with no h1, an orphan page, a sitemap with priority and the 404 in it, two
business blocks, a block of suburbs, a PDF in the nav, a redirect with no
code, a meta refresh on the 404) and the warnings beside them, and a few of
the messages are read to make sure the fix is in them. Run it after changing
the checker; it takes about fifteen seconds with a browser and a couple
without.

---

## The card and the icon

```
node tools/social-card.mjs                 the card and the icon, from site/
node tools/social-card.mjs --page /menu/   a card for one page
node tools/social-card.mjs --design templates/bold-trade
node tools/social-card.mjs --out <file>    write the card somewhere else
node tools/social-card.mjs --no-icon       the card only
```

It writes `site/images/social-card.png`, 1200 by 630, and
`site/apple-touch-icon.png`, 180 by 180. Both are drawn in the same browser
the checker uses, which is the only dependency either of them has.

The card is read off the page rather than invented. It opens the real page in
the browser first and takes the seven colour tokens, the display and body
faces as they actually resolve, the wordmark's own letter-spacing, the
promise and the primary action; the business name and the promise come from
`content/brief.md` where the brief has them. Then it draws a card document
served from the same folder, so a self-hosted subset face loads from the
design and nothing is fetched from anybody's server. Which composition it
draws comes from a `## Social card` block in the design's README, two keys
long: `Ground:` one of the colour tokens, `Device:` one of `bar`, `run` or
`leader`. A design that says nothing gets `bar`, built from the same tokens.

Every colour is measured before it is used: the type on the card has to clear
4.5:1 against the ground it sits on, and an accent that does not clear it is
dropped for the ink rather than drawn anyway. The card is type on a colour and
nothing else, because the hard rule in `AGENTS.md` does not bend for a picture
that is going to arrive in somebody's messages captioned with the business's
name.

## The set checker

`node tools/check-set.mjs`, or `npm run check:set`. Nothing to do with a
site: it takes the designs that ship together, every folder under
`templates/`, and measures them against each
other. Seven measures side by side, one table each, one line per warning
naming the two designs being compared, and a last line that says `SET DISTINCT` or how many
warnings there are. `--json` for the whole thing, including every skeleton and
every slot shape. It never blocks: the exit code is always 0, and there is no
blocker in it at all.

*Why:* `check.mjs` holds one design to the bar and cannot see the set. Nine
separate reviews in September passed nine designs that shared one page ground
eight ways, one crimson four ways, one body face twice, one about-heading
formula three times, one hero-lead sentence twice and one empty-slot component
six times. Every one of those was found by a person reading all nine together,
and every one of them is a number: ΔE2000 between grounds and between accents
and the hue distance at similar lightness; the body and display face each
design actually resolves to, probed by canvas width rather than read off the
stylesheet; the h1-to-body ratio at 1440 and at 390; every heading, compared
whole, by word distance, and by its opening; the first sentence of each hero
lead and each about lead and every testimonial attribution, with the set's own
vocabulary masked out so only the shape is left; the ordered section ids; and
the tag shape of every empty photo slot.

Two things in it are worth knowing before reading a warning. The copy test
uses **no banned list**: a word only one design in the set uses is that
design's own vocabulary and is masked, a word two or more share is kept, and
numbers, street names, days and proper nouns are masked by their own shape, so
what is compared is the sentence the writer reached for. And the palette is
read off the **rendered page**, from the design's own custom properties where
it names them the usual way and from the computed background and colour of
`body` where it does not, because a hex in a stylesheet is what was intended
and not necessarily what is painted.

This is our tool. An owner's site is not a set and has nothing to be distinct
from, so `review`, `update` and `deploy` never run it and it can never stop
anybody shipping. Run it before adding a design to the library, and after a
pass of fixes, to see what the pass actually moved.
