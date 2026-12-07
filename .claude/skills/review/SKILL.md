---
name: review
description: "Step 4: run the checker on site/ and fix every blocker, then look at the page, then trace every claim back to the brief. Fires when step 3 is ticked and step 4 is not, and again before any commit in update."
---

# Review

Checks first, taste second. Section 1 is a program now, not a list you work through, and it is the gate: nothing goes live until it says so. Every finding is reported in plain words with the fix already applied, unless the fix changes what the page says, in which case ask.

## 1. The checker

Run it before anything else, and fix every blocker before you so much as look at the page:

```
node tools/check.mjs
```

It prints a line per check, then the warnings, then one verdict: `SITE READY`, or the number of blockers. A blocker is not a note. Keep fixing and re-running until the verdict reads `SITE READY`.

There is a third verdict and it is easy to read as the first: `SITE READY (browser checks not run)`. That parenthesis is the half of the checker that renders the page reporting that it never ran, so contrast, overflow, the photo slots and the sticky bar are unknown rather than fine. It is not a pass, it is not a blocker, and it is the only place on screen where the absence is said out loud. The **No browser** bullet below is how to clear it.

**When the `Build` line in `PROGRESS.md` says `astro`, build first.** `npm run build`, then the checker, which reads that same line and so checks `dist/`, the pages a visitor will actually get. A build that fails is a blocker like any other and it is the first one to fix; the `help` skill has the row. If the checker says to run the build first, that is `dist/` missing, and it is missing because it is made by the build and is not in git. On a static site none of this applies: the checker reads `site/` and there is nothing to build.

Say once, in your own words, what it is: this is the reason the owner can trust the result. An eager assistant will happily tell them a page is fine. The checker renders the page at 1440, 390 and 320, reads the actual pixels painted behind every line of type, puts a photograph in every slot and reads them again, and scrolls to the foot of every section to see whether the sticky bar is sitting on the words. It is on their side, not yours.

`tools/README.md` explains every check in plain words and why it exists. The fix is nearly always in the message. When you report back, report what it found and what you changed, three or four lines, not a list of check names.

- **No Node.** Stop and install it: `docs/getting-set-up.md` has the one line for Windows and the one for Mac. It is the one tool the kit cannot do without, and it is the difference between a kit with an opinion and a kit with a wish. The same checker runs on GitHub after every push, but that is after the site is already public, so it is a safety net and not the gate.
- **No browser.** Two different absences, and the verdict line tells you which. `Playwright is not installed here` means the package: run `npm install` once in the kit folder, which takes a minute and puts nothing anywhere near `site/`. A verdict that still reads `SITE READY (browser checks not run)` after that means the package is there and it has nothing to drive: `npx playwright install chromium` downloads a browser of its own, about 150 MB, once, and it never touches the site either. On a machine that already has Chrome or Edge the checker quietly uses one of those instead, which is why this sometimes works with no second command; a machine with neither, and there are plenty, stays at "not run" forever until somebody runs it. Until one of the two works those checks report as not run, and never as passed, and the page has not been rendered, so it has not been checked.
- **A check you think is wrong.** Say so, with the line it printed, and fix the page rather than the checker. If it really is the checker, tell the owner it will be reported, and mail `support@directivekits.com` with the line.

Four things the program cannot judge, which stay yours:

- **Every hit it reports, against the brief.** The owner's real details are not leftovers, and a phone number that matches the design's sample by coincidence is still theirs. Check each one before removing anything. Where a hit under "Sample details replaced" really is theirs (opening hours are the usual one), do not reword their true hours to get round it: write the value, exactly as the checker prints it, as a list item in `content/these-are-ours.local.md`. It is gitignored like the never-publish file, it passes that one value only and the check names it every run, and it is never for a name, phone, email or address that the owner has not changed. The check reads the page, not the comments in `styles.css` or the HTML, so a sample name left only in a comment does not block; take it out anyway, because the file is public.
- **A photograph still carrying a location.** The checker names the file and warns; whether it matters is the owner's call and needs one question, not a rewrite. A photo taken at a shop whose address is already on the page gives nothing away. A photo taken at home, by someone whose brief says the home address must never appear, gives away the exact thing the brief was protecting, to anyone who downloads the file. Say which you think this is, and run `node tools/strip-exif.mjs <file>` on any they would rather not publish; it takes the coordinates out and leaves the picture identical.
- **`og:url` and `og:image`.** Absent before deploy and added by it, so the checker only asks that they are full `https://` addresses once they exist.
- **An `<iframe>`.** Only if the brief asked for a map or a booking embed.

Then a second opinion on the markup, which is quick: `npx --yes html-validate@11 "site/**/*.html"` (the repo's `.htmlvalidate.json` applies), or `"dist/**/*.html"` when the `Build` line says `astro`. Fix every error, in the file you actually edit: with the generator on that is the page under `src/`, never the built copy, which the next build overwrites. It runs on GitHub too, and a red cross there is this.

If the checker warns that `content/never-publish.local.md` has not been written, write it now: one line per value that must never appear on the page, the real home address, the personal mobile, the surname. The brief holds the *kinds* under `## Never publish` and that is all it can hold, because the brief is committed to GitHub; the values themselves only ever existed in the conversation in `discover`, and if that was another session, or a long one, they are gone whatever you seem to remember of them. So read the kinds out of the brief and **ask the owner for each value, now** — "the brief says the home address must never appear; what is it, so I can check for it every time?" — rather than reconstructing one from context. A wrong value is worse than no value: it makes the check pass forever on a page carrying the real one. `discover` has the format and the sentence to say. It is in `.gitignore`, so it stays on their laptop and never reaches GitHub. Without the file that check reports as not run forever, which is the one failure mode worse than a red line.

## 2. On screen

Start the preview server as in the build skill, then open `http://localhost:<port>/`.

Browser mode: view at phone width (about 375px), tablet width (768px) and desktop width (1280px), one screenshot each, no more. Check the browser console shows no errors. Read the page and confirm the primary action is a link or button with readable text at every width. Check the page is not wider than the viewport at phone width (run `document.documentElement.scrollWidth > window.innerWidth` in the page; it must be false). Put the window back to desktop width when you are done. See Your tools in AGENTS.md.

Narrated mode: no phone before deploy; a phone cannot reach the preview. Ask the owner to make the browser window as narrow as it goes and read back the first screen: heading, button text, anything cut off. Then ask them to click the main button, and the phone number if the site has one, and say what happens. Everything they cannot judge is section 1's job, overflow included.

## 3. Traceable

Every fact on the page traces to `content/brief.md`, and the only way to know that is to write it down. Checking it in your head is not checking it: an assistant reading its own page believes its own page, and the one time this failed in testing it failed exactly that way, with a service the business does not offer sitting in the brief, priced, with a note under `## Decisions` explaining it, and every mechanical check saying the site was ready.

So read every page in order — `index.html`, then each `<slug>/index.html`, then `404.html` — and build a table as you go. One row for every number, price, name, date, opening time, service, service area, claim, qualification and testimonial that appears. Headings, lead-ins and the copyright line are yours to write and are not facts, so they are not rows; this is a short table about the things that could be wrong, not an inventory of the page.

Three columns, kept short on purpose:

| On the page | Where | In the brief |
|---|---|---|
| $120, puncture or tube | /services/, jobs list | ## Pages, /services/, Facts, "Puncture or tube, $120" |
| 0433 815 720 | every page, footer | ## Contact, Priya |
| Open Saturday 8 to 12 | /, contact | ## Contact, hours **(assumed)** |
| Cargo bikes | /, services | **NOT IN BRIEF** |

Quote the page, not a paraphrase: a row that says "the prices" instead of "$120" has checked nothing. The middle column is the page and the section, so the owner can find it by looking rather than by searching. The third is the heading and enough of the line to land on it again — or `NOT IN BRIEF` where there is no line, or the brief's line with `(assumed)` carried across where `discover` marked it as something it filled in and the owner never said. Those two are the same problem wearing different clothes: a fact with nobody behind it.

Write the table to `content/traceable.md`, replacing whatever is there from last time: a heading, today's date, the table, nothing else. It is private working notes like the brief, it never goes near `site/`, and it is what makes the next run cheap, because an update that changes one line re-traces that line and its row instead of the whole site.

Then the part that actually catches anything, and it happens in the conversation and not in the file. Before you report anything else in this section, put every `NOT IN BRIEF` row and every `(assumed)` row to the owner directly, named, as a question:

> Three things on the page I cannot trace back to anything you told me: cargo bikes as a service, the $190 beside it, and "over ten years between us". Did you say those and I have lost them, or did I put them there?

They are the only person who can answer it. A price nobody quoted, a service nobody offers, a qualification nobody holds: each one looks exactly like the true sentence next to it, each one passes every check in section 1, and any of them can cost the owner a customer, a refund or worse. Then act on the answer. True, and it goes into the brief first and stays on the page. Not true, and it comes off the page. Never the other way round, and never quietly, and never by deciding for them that it is probably fine.

A table with no `NOT IN BRIEF` and no `(assumed)` rows ends in one line — how many facts were traced, and that all of them landed — and that is the normal ending. Testimonials are the exception that is always worth saying out loud: they appear only with permission recorded in the brief beside the words, and a row whose brief line has no permission on it is a `NOT IN BRIEF` row.

On a site with more than one page, three more things to read for, because they are the ones filling a second page gets wrong. Each page says something the others do not, which is the `## Pages` line in the brief made good; the checker's similarity warning is the mechanical half and this is the half it cannot do. The contact details, the hours and the phone number are the same on every page, since they are copied chrome and a change to one is a change to all. And the 404 page still reads like this business: their name, their voice, a way to ring them.

Then the one decision the page is built around. The checker has already proved there is something to act on in the first screen and again at the foot; what it cannot know is whether it is the right something. Read the `Primary action:` and `Other ways to reach us:` lines under `## Decisions` in the brief, then read the page:

- The thing under `Primary action:` is the button in the hero and the button at the end, in the owner's own words for it.
- Everything under `Other ways to reach us:` is where the brief says it went, and is quieter than the primary action: smaller, or in the footer, or a plain link rather than a button.
- Nothing else has been promoted to a button along the way. Filling a design is where a second big button appears, because the template had one and the section it belonged to was kept.

A mismatch is a fix, not a note, and the fix is the page, not the brief, unless the owner has changed their mind, in which case change the brief first and say so.

## 4. Design bar

The list under "The design bar" in `templates/README.md`, answered yes or no about the filled page, not the empty template. Filling is where a design gets diluted, so look at what the edits did. The first seven are the front page's; 8 and 9 are for a second page and the 404, and are answered on each of those as well.

1. **One memorable thing.** The element under "The memorable thing" in that template's README is still there, and still the only loud thing on the page.
2. **The hero has a visual.** With no photo, the designed shape, pattern or colour field is intact: not a bare heading on a blank background.
3. **Type carries personality.** Display size at least 2.5rem at desktop, at least four distinct sizes still in use, line lengths under 80 characters.
4. **Structure means something.** No rule, number, border or label left where the information it encoded has been deleted.
5. **Rhythm.** Section padding still from the spacing scale, and no two adjacent sections sharing a background by accident after a deletion.
6. **Contact within reach.** The primary action is visible in the first screen at 375px and again at the end.
7. **States.** Hover and focus designed, not browser defaults; `prefers-reduced-motion` respected; at most one motion moment.
8. **A second page carries the memorable thing at a smaller scale.** Its title band is recognisably this design's, and the current page is marked in the nav in the design's own way, keyed on `aria-current="page"` rather than a browser default.
9. **The 404 is designed.** It opens on the title band in the business's own voice, gives the primary action and the way home, and would not embarrass them if a customer landed on it.

Three of the seven read differently on a page that is not the front page, and it is worth knowing which before calling one a no. **1** is the memorable thing at a smaller scale, on the title band, not the full hero device again. **2** is the title band in place of the hero: a designed band with the `h1`, a lead and the primary action on a ground of its own, and the front page keeps the biggest words on the site. **6** is something to act on somewhere on the page rather than in the first screen and again at the end, which is the front page's rule; the header and the footer carry the rest. The other four, type, structure, rhythm and states, are the same everywhere. The 404 is asked 9 and nothing about composition: it is one sentence and a button, and it is meant to be.

Then the list under "Anti-patterns" in `templates/README.md`: none of them, in the template or in anything you changed.

A no is a fix, not a note, and the fix stays inside the template.

## Done when

The checker says `SITE READY`, with no parenthesis after it, sections 3 and 4 pass, section 2 turned up nothing you have not fixed, `content/traceable.md` holds today's table with no row left unanswered, and you have told the owner in three or four lines what was checked and what was fixed. Tick step 4 in `PROGRESS.md`, add a log line, commit `site`, `content/brief.md`, `content/traceable.md` and `PROGRESS.md` by name, and move to `deploy`.
