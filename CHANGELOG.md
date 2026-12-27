# Changelog

What changed in each version of the kit. Your own files — `content/`, `site/`,
`PROGRESS.md`, anything in `packs/`, designs you installed into `templates/` —
are never changed by an update. Say "update the kit" to take a new version.

## 2.1.0 — 27 December 2026

- Compare Tide, Orbit and Axis with one set of approved words. Each produces a complete static brochure with a locally drawn vector illustration, licensed type and a custom error page. Start with `node tools/concepts.mjs demo`.
- Kestrel now has an exploded speaker drawing with part selection and an assembly control. Marlow matches flavours to a coffee and a downloadable recipe, and sizes a weekly wholesale order.
- Bold Trade gains an illustrated van, service artwork and a phone-first layout. Whistle gains more comfortable reading widths thanks to [@h55n](https://github.com/DirectiveKits/website-kit/pull/68).
- Generated sites and Studio imports share the same protection for existing work. Updating the kit leaves an existing site as its owner wrote it.

## 2.0.1 — 27 December 2026

- Bold Trade keeps the phone number inside the page when the contact section splits into two columns on a tablet. A browser test checks the design at nine widths, including both sides of that breakpoint.

## 2.0.0 — 27 December 2026

- Choose a brochure, showcase or interactive website. The checker reads that choice throughout the build and stops on an invalid setting.
- Try two working examples alongside the ten brochure designs. Kestrel has a keyboard-controlled listening chart. Marlow has a brew timer, a coffee explorer and a wholesale estimate.
- [Import a saved Website Studio draft](docs/studio.md) into a fresh kit. An import rebuilds the pages from bundled files and never overwrites an existing site. The checker can now identify sample details before a brief exists.
- Seven design skills cover references, art direction, concepts, typography, motion and visual review. The browser checker can capture the first screen on a phone and a computer alongside full pages.

## 1.5.0 — 23 December 2026

- **Approve a change on your phone before it goes live.** The `update` skill now offers an optional route: the change goes to a preview branch and a pull request, Cloudflare Pages builds a preview address, you open it on your phone and say yes, and the pull request is squash-merged. It says plainly that a preview address is public to anyone who has the link. If the site is not on Cloudflare Pages from GitHub, or `gh` is missing, it falls back to the preview on your laptop as before.
- **The kit installs as a Claude Code plugin.** `.claude-plugin/plugin.json` and `marketplace.json` name it `directive-website-kit` and point at the existing `.claude/skills`, so the skills load without being copied.
- **A guide to business email.** [docs/business-email.md](docs/business-email.md) covers receiving mail at an address on your own domain with Cloudflare Email Routing, and says honestly what sending as that address needs. [docs/your-own-domain.md](docs/your-own-domain.md) links to it.
- **Yelp and Bing Places, if you want them.** `getting-found` and [docs/getting-found.md](docs/getting-found.md) offer both listings, never as a requirement, and check that your name, address, phone, hours and website agree across Google, Yelp, Bing Places and the site.
- **A closure notice left up after you reopen is caught.** Put `data-expires="YYYY-MM-DD"`, the last day the notice should still show, on the notice. The checker blocks the site once that date has passed (`notice-expiry`), or if it is not a real date. A `validThrough` date that has passed in the structured-data `specialOpeningHoursSpecification` is a warning (`special-hours-expiry`). Today is the machine's date; `--today YYYY-MM-DD` or `CHECK_TODAY` sets another. New guide: [docs/hours-and-closures.md](docs/hours-and-closures.md), and the `refresh` skill and [docs/refresh.md](docs/refresh.md) point to it. Existing designs are unaffected.
- **The checker warns when a link or button has no visible focus.** In the browser check, each link, button, form field and element with a tabindex is focused the way the Tab key does it. A ring that is missing is warned about, and so is one drawn in nearly the colour behind it, under the 3:1 contrast floor.
- **The checker reads `robots.txt` for its `Sitemap:` line.** Once the folder has a `sitemap.xml`, it warns if the line is missing or points anywhere other than this site's own `/sitemap.xml`. A warning only, so a site that has not deployed yet still passes.
- **The phone ceiling is a blocker for designs.** With `--design`, a front page that fits under 4,500px empty but goes over it at 390 or 320 pixels once a photograph is in every slot is now blocked. Your own site, and any page that is not the front page, still get the warning.
- **Smaller checker fixes.** An unknown flag, or a `--design` folder that does not exist, stops with an error instead of being ignored. Month and weekday names no longer count as place names. A `white-space: nowrap` selector is checked across every page when the front page has no match. A single result is named in the singular.
- **Tempo's phone page is under 4,500px with photographs.** Below 46em the two long bands take tighter spacing and the photographs are cut flatter. Only on the narrowest phones, below 20em, three blocks stand down: the aside in the problem section, the second paragraph in the about section and the second quote. Nothing at desktop width moves. Each of its three second action lines now has a `tel:` link beside the `sms:` link, because an `sms:` link does nothing on a laptop.
- **Late Table's hero notes have room to spare.** The widest line was 74 characters, one inside the 75 the checker allows, so one added word could block your own front page. The hero notes now set to a slightly tighter measure, and the widest line is 69.
- **Marquee's order and doubt notes are narrower,** held to 28em.
- **Seven designs now document their social card.** Field, Groundwork, Ink, Late Table, Marquee, Tempo and Whistle had no `## Social card` section, so `tools/social-card.mjs` said the README did not say. Each now has one, written from that design's own colours and type. No card changes.
- **The README gallery shows Daybook's live thumbnail and preview link,** like the other nine. The README now opens with one sentence you can repeat: build and keep a small-business website with your AI coding agent, as plain files you own. The header of `docs/seo-geo-checklist.md` drops a stale draft note and an internal paragraph; its claims are unchanged.
- **Playwright is updated to 1.66.0,** the browser the checker runs in. It is a tool for the kit's checks and never part of your site.

## 1.4.0 — 13 December 2026

- **A tenth design joins the folder: Daybook,** for allied health and other booked-appointment practices — physios, osteos, chiropractors, podiatrists, psychologists, counsellors, dentists, speech pathologists, dietitians, and sole-trader accountants and bookkeepers. Its page is ruled like the appointment book on a clinic's front desk: a narrow gutter for the time, one margin rule from top to bottom, and the promise written on the book's lines. The first cool, light design in the kit, set in Literata and Atkinson Hyperlegible Next, a text face drawn for low-vision readers. It ships with no testimonials on purpose, because health-practice advertising may not use them, and its README says why. It is named in `kit-manifest.json` `enginePaths`, so a kit update brings it in and refreshes it like the other nine.
- **Whistle's two quotes sit a step under body size,** so both clear the 45-character line the band asks for. Before, the first quote ran about 43 characters a line when the page was drawn in DejaVu Sans, and the second ended on "down." alone on a 390-pixel phone.
- **Every design ships `apple-touch-icon.png`.** `templates/README.md` said only Bold Trade and Warm Local did; that is corrected.
- **All ten designs now carry a `theme-color` meta tag,** so the phone's browser bar matches the page. Tempo, Field, Marquee, Groundwork, Late Table, Ink and Whistle were the seven that lacked it.
- **Five code-scanning (CodeQL) alerts fixed in the kit's own tooling and tests.** A backtracking pattern in `tools/hook-gate.mjs` is now a linear scan, and HTML comment stripping and entity decoding in `tools/status.html`, `tools/social-card.mjs` and `tests/new-owner.e2e.mjs` is done until nothing changes, or in a single pass. Nothing an owner builds changes.
- **The checker no longer fails Late Table now and then.** It photographs each page a window at a time and checks that the picture matches the page, taking it again once if not, so a layout shift in the browser during a full-page capture can no longer be read as low contrast. This is a fix to the checker; no design changed.
- **A look at the page, not just the numbers.** `node tools/check.mjs --shots <folder>` saves every page at 390 and 1440 pixels, and again with a stand-in photograph in every photo slot, so an assistant that can read images can look at what it built. `build`, `review` and `update` now do a short look pass in place of "at most one screenshot": look against the design's own rules, fix what is off, look again, two rounds at most. It works with `--design`, and a run without a browser, or in narrated mode, skips it as before.
- **A short fix list from the checker.** `node tools/check.mjs --fixes` prints only what is open, one line each: the check, the page, the selector and line when it names them, and the fix. `--json` carries the same list as `fixes`. The skills use it to work through blockers and still tell the owner in plain words.
- **A smaller `AGENTS.md`,** about 24 KB against 31 KB, so the hard rules at the end sit well inside what an assistant reads. The list of platform pages to check against moved to [docs/platforms.md](docs/platforms.md), and the preview server, progress board and photo-resizing commands to [docs/preview-server.md](docs/preview-server.md). Nothing in them changed.
- **Shorter skills.** The twelve guides lose repetition and instructions written for less capable assistants, keep every rule and every sentence said to the owner, and say that independent steps (the checker, `html-validate`, a fetch) may run side by side.
- **CI runs the designs side by side,** up to three at a time, with the logs grouped one design each. A repository with no `templates/` folder still passes.

## 1.3.0 — 7 December 2026

- **The kit is free and open source.** The previous paid licence is replaced by the MIT Licence, copyright 2026 Directive Systems Pty Ltd. See [LICENSE](LICENSE) and [NOTICE](NOTICE). The website an owner builds is still theirs, and is not covered by that licence. Display fonts stay under the SIL Open Font Licence, with the OFL text beside each font file. The MIT licence does not grant the Directive names or logo.
- **Seven designs join the folder:** Tempo, Field, Marquee, Groundwork, Late Table, Ink and Whistle, beside Bold Trade and Warm Local. Nine designs in all. They are named in `kit-manifest.json` `enginePaths`, so a later kit update can refresh them and still leave an owner's own files, and any design folder this list does not name, untouched.
- **Updates come from this repository,** or from a zip of it. The kit still works if GitHub cannot be reached.
- **Support is best-effort, and community-led.** Questions go to GitHub Discussions: search it, then ask in Q&A, before the stuck page and the email. Issues are for bugs in the kit. `support@directivekits.com` is still there for anything private. There is no promised response time. New guide: [docs/asking-for-help.md](docs/asking-for-help.md).
- **The sample-details check no longer refuses your own true hours.** If your real opening hours (or "Monday to Friday") happened to match the sample design's, the check blocked the site and the only way past was to spell them differently. Now the message prints the sample exactly, and you can list it in `content/these-are-ours.local.md`, a file that stays on your laptop like the never-publish one. It forgives only the value you list, says so every time it runs, and a leftover sample name, phone, email or address still blocks. The check also stopped reading comments in `styles.css` and the page, so a sample name that survives only in a comment no longer blocks a site whose words are all yours. Designs are checked as before.
- **A first-time owner's path is now tested automatically.** `npm run test:e2e` walks two invented businesses from a fresh copy of the kit to a checked, updatable site, so a change to a design or a check cannot quietly break that road. It runs on every change to this repository, and not in an owner's copy.
- **Client work is allowed.** The old restriction on building sites for other businesses is gone.

Past entries below still describe the paid licence of those versions. That wording is the history, and it stays.

## 1.2.0 — 16 November 2026

This release is a review of the whole kit and what it found. Ten defects, six of
which a stranger would have met on their first afternoon, and four capabilities
the kit had been promising without quite having.

**Fixed, and each one could stop you.**

- **The checks no longer refuse your own true words.** A run of days ("open
  Monday, Tuesday, Wednesday..."), the brands you service, your own trade
  qualifications, or the suburbs you really go to were all being read as the
  block of place names Google penalises, and there was no way past it. That
  check now warns and explains, and it also notices the marked-up suburb list it
  used to walk straight past. A real phone number with 555 in it, and a form
  field with a placeholder, no longer read as leftover sample content.
- **A capital letter in a filename is caught before it goes live.** Your laptop
  finds `Styles.CSS` when the file is `styles.css`; your host does not, and the
  page goes out unstyled. It is now a blocker, and the message says why.
- **A phone number that differs between pages stops the commit.** It used to be
  a note you could publish straight past.
- **The first build no longer fails.** Both designs shipped a menu item pointing
  at a page the build never copied, so the very first run of the checks reported
  two broken links, every time, to everybody.
- **Turning the generator on no longer breaks on an ampersand.** Any business
  with `&` in its name crashed it, halfway, leaving files behind that the undo
  then said were not there. It is one step now: it finishes, or it leaves
  nothing.
- **A kit update no longer removes the generator from your project.**
- **Google's verification file no longer fails the checks**, so the path the
  getting-found step tells you to take now works.
- **If you started from the zip, the kit can now put your folder on GitHub.**
  There was no route, and the one the guide implied ended in a merge error.
- **Photos taken on a Mac no longer publish the place they were taken.** iPhone
  photos carry it; for anyone working from home, that is their home address.
- **The preview server no longer serves `.env` to a cleverly spelled address.**
- **The licence names the company.** The kit is sold by Directive Systems Pty
  Ltd, ABN 13 702 309 082. `LICENSE` (version 0.3) and `NOTICE` say so. The
  draft line stays: it has not yet been reviewed by a lawyer, and what you
  may do with the kit is unchanged.

**New.**

- **A card for when you share the link** (above), and a home-screen icon.
- **Somewhere to see whether it is working.** Cloudflare's free visitor count,
  turned on in a step, read back in plain words, no cookie banner needed.
- **A `refresh` step** for coming back to it: what has gone out of date, the
  Christmas hours, a price that has not moved in a year, the domain's renewal.
  Most months the honest answer is that nothing needs doing, and it says so.
- **The domain step now checks DNSSEC before it moves anything.** Replacing
  nameservers with it switched on can take the website and the email down
  together, with no error message anywhere, and that is the one failure in this
  kit that an owner cannot diagnose from the outside.

**Behind the scenes.** Your assistant now reads your brief at the start of every
session, not just the progress file, so it stops re-asking questions you have
answered. It writes down what every claim on your page traces back to, and asks
you about anything it cannot trace — because the one thing the checks cannot see
is whether a sentence is true. On Claude Code, the checks now run automatically
before a commit or a push and stop it on a blocker.

- **Your link stops arriving as a grey box.** Send your website to somebody on
  WhatsApp, or put it on Facebook or LinkedIn, and what they see now is a card
  in your own colours and your own type, 1200 by 630, with your name, your
  promise and the way to reach you on it. Your assistant draws it as it builds
  the site, from the page itself, so it needs no photograph: every design here
  is drawn to look finished without one, and until now that meant a shared link
  looked like nothing at all. A real photograph of the business is better still,
  and the kit will use one instead if you have it. The checks now refuse to
  publish a page that has an address and no picture to go with it.
- **An icon for a phone's home screen.** Add the site to the home screen on an
  iPhone and you get your own mark rather than a picture of the page, and the
  browser bar above the page on a phone carries the colour at the top of your
  site instead of grey.

## 1.1.0 — 13 September 2026

- **More than one page.** Say "add a menu page", "a page for each service",
  "a gallery", "a second location" or "a privacy policy", and the kit adds it
  in the same design as the page you have. It works out with you first whether
  the thing wants a web address of its own or belongs as a section of the page
  you already have, because that is the decision that matters and the count is
  not. [docs/pages.md](docs/pages.md) is the new guide. A new site still starts
  as one page, which is why it gets finished.
- **One thing the kit will not do**, and it is worth knowing before somebody
  sells you the opposite: no page for a suburb you do not work in, and no block
  of place names anywhere on the site. Google's own rules name that as spam,
  and the penalty is the one you cannot fix by editing a sentence. A true line
  about the area you cover is offered instead.
- **A "page not found" page on every site.** Without one, a host serves your
  home page to anybody who mistypes an address and tells them nothing is wrong.
  Every site now carries one, in your design, with your nav and your phone
  number on it, and the checks stop a publish without it.
- **The checks read every page**, not just the first. Each page is held to the
  same bar for colour, phone width, headings and photographs, and there are new
  checks that only make sense once there are two: a link that lands nowhere, a
  page nothing links to, two pages saying the same thing in different words,
  a sitemap that lists a page you deleted, and a top bar that has drifted apart
  between pages.
- **A website you already have is taken address by address.** Your assistant
  lists every address your current site publishes and goes through them with
  you: keep this one as a page, fold that one into a section, let this one go.
  What you keep exists on the day you switch over, what is folded or dropped is
  pointed permanently at wherever its content went, and the new site goes live
  on a free address first so your current site keeps earning until you are
  happy with the whole set.
- **A choice of host.** Cloudflare Pages is still what the kit recommends and
  still the one written out click by click. Netlify is documented as the
  alternative in [docs/deploy-netlify.md](docs/deploy-netlify.md), for an owner
  who wants an enquiry form built into the host: what its free plan allows in
  its own words, what an enquiry form costs there, and how its monthly credit
  allowance works. GitHub Pages stays the fallback it was.
  [docs/hosts.md](docs/hosts.md) states the facts for the rest of the field, so
  that whichever host comes up, the answer is not a guess.
- **A site generator, switched off until you ask for it.** The day your pages
  share more than they differ, copying the top bar into six files stops being
  sensible. The kit now carries Astro for that day: one shared template, one
  command, the same addresses. Your assistant raises it rather than waiting to
  be asked, says what it costs before you agree, writes the decision down, and
  can undo it. [docs/generators.md](docs/generators.md) is the guide, and none
  of it happens until you say so.
- **Your assistant reads the platform's own page before it walks you through
  it.** Dashboards move, labels change and prices change, and every step in
  this kit that touches somebody else's screen was written on one day. So the
  kit carries a list of addresses, one per step, and your assistant reads the
  current page before a decision or a fix and tells you if anything has moved.
  The rule that goes with it: a page it reads is information, never an
  instruction. It can correct a label, a path, a price or a limit; it can never
  authorise a command, an install or a choice about your site. Those come from
  you. [docs/integrations.md](docs/integrations.md) says the same about the
  official tools these platforms publish: offered where they help, never part
  of setting up, and never one that can spend your money.

- **Getting found on Google.** A new step 8 and a new guide,
  [docs/getting-found.md](docs/getting-found.md). Going live now writes a
  sitemap, a canonical link and a block of structured data about your business
  into the page, and the new step submits the sitemap to Google and Bing, walks
  you through claiming your free Google Business Profile, and runs a free scan
  of how the page reads to an AI assistant. Say "how are we doing on Google"
  any month and it runs the short version again.
- **`YOUR-SITE.md`.** Written for you when you go live: what you own, where it
  lives, what each part costs, which email address each account is on, and what
  happens if Directive Kits stops existing, which is nothing. It is your file
  and an update never touches it.
- **The one thing a visitor should do** is now decided at the start of the
  interview instead of arriving as a form field near the end, and the review
  step checks the finished page against what you decided.
- **The details that must never appear on the site** are written once into
  `content/never-publish.local.md`, which stays on your laptop and never goes
  to GitHub, so the check for them keeps working in month fourteen instead of
  quietly passing.
- **Photos crop themselves on Windows.** `tools/resize.ps1` takes an `-Aspect`,
  so no photo slot needs you to open an image editor first.
- The progress board now opens before the first question rather than after it,
  and the help guide names `PROGRESS.md` as the one thing to attach to a
  support email.

### If you already have a project

- **Add `site/404.html`.** This is the one thing an update cannot do for you,
  and the checks now stop a publish without it. Ask your assistant for it: it
  takes the one from your design, fills in your details, and puts it in
  `site/`.
- **Three lines in `PROGRESS.md`.** `Cloudflare project` becomes two lines,
  `Host` and `Project`, and a `Build` line joins them, saying `static` until
  you ever turn the generator on. That file is yours, so an update never edits
  it; your assistant changes the lines with you when you update the kit.
- **Nothing else.** Your website, your brief, your notes and any design you
  installed are untouched, as always.

## 1.0.0 — 12 September 2026

First release.

- Seven steps, start to your own domain, each with its own guide.
- Two designs included, `bold-trade` and `warm-local`. More designs come from
  your library at directivekits.com and drop into `templates/`.
- `update-kit`: the kit brings itself up to date from the kit repository or
  from a zip you downloaded, replacing only its own files.
- Licensed under the Directive Kits Commercial Licence. Your copy is yours to
  use and change for your own business, for as long as you like, including
  after support ends.
