# bold-trade

The trades page. Built so a person standing in an inch of water can find the number in under a second, and so the rest of the page answers the two questions they ask next: when, and how much. Sample business inside: **Northside Plumbing**, a fictional plumber on Sydney's north shore. Ships in the no-photo state and is finished that way.

Five sections, not eight: the hero, the jobs, what happens, Dave, and the last word. There is no separate problem section, because the problem is one line in the hero and a person with a burst pipe does not need it explained to them.

Three pages in the folder: `index.html`, the front page; `page/index.html`, a sample second page (the hot water page, the one a plumber adds first); and `404.html`, the page a mistyped address lands on. The second page and the 404 open on a title band instead of the hero, and **## Second page** says how both are built.

## Replace these

Every sample detail on the page, as the literal words that ship, so that `node tools/check.mjs` can grep the finished site for each one and block while any of them survives. Nothing in this table is a label: every cell in the first column is a string that has to be gone. **The lengths that go with these live under `## Type`**, where the checker does not read them, because a column of words like `Quote` or `Button` greps a real page and blocks it for saying an ordinary thing.

| Sample | Where |
|---|---|
| Northside Plumbing | `<title>`, Open Graph title, top bar, footer name, copyright, the `aria-label` in `favicon.svg`, and the first comment line of `styles.css`, on all three pages. Change the comment too, since the file is public, though the checker skips comments |
| Same-day plumber, north Sydney | the rest of the `<title>` and of the Open Graph title |
| answers the phone and turns up the same day | meta description |
| We answer, and then we turn up. | the `h1`, and the Open Graph description opens with it |
| Burst pipe, blocked drain or no hot water | hero lead |
| The number you hear on the doorstep is the number on the invoice. | hero lead |
| 0400 000 001 | shown four times on the front page: top bar, hero button, last word, footer. Three times on the second page and three on the 404 |
| tel:+61400000001 | the links behind every one of those |
| dave@northsideplumbing.example | twice on the front page, once carrying a `?subject=`; twice on the second page; once on the 404 |
| Dave Kowalski | about paragraph. The bare first name is in the list below, not here, in case the real owner is a Dave |
| facebook.com/northsideplumbingsyd | every footer |
| 7am to 7pm, seven days. Emergencies any hour. | hero, under the button, and again in the last word, and in the last word of the second page |
| to come out and look | fact plate |
| price, agreed at your door | fact plate |
| years on the north shore | fact plate |
| Burst, blocked, or no hot water | the jobs `h2` |
| The van is loaded for these five. | jobs note |
| if you ring before about three | the Today line of the key |
| and we agree a day on the phone | the Booked in line of the key |
| Burst pipes, leaks, a drain backing up into the yard. | service line |
| Gas or electric, repaired the same day or replaced. | service line |
| A camera goes down the line before anything else does. | service line |
| Anything from one new tap to a full renovation rough-in. | service line |
| Licensed gas work, appliances connected, leaks found. | service line |
| From your call to a clean floor | the steps `h2` |
| Four things happen, in this order, every time. | steps note |
| Someone with dry hands picks up | step one |
| If we are both under a floor, you get a ring back inside fifteen minutes. | step one |
| If the job before yours turns into a dig, you hear that while your window is still open. | step two |
| One number for the whole job, written on the docket | step three |
| The job finished, the floor mopped, the old unit taken away | step four |
| Dave, and the people who ring him back | the about `h2` |
| has been on the tools since 2002 and running Northside since 2012 | about paragraph |
| It is him and two apprentices, one van each | about paragraph |
| Dave turned up within the hour on a Sunday | first quote |
| had our hot water back by lunch. Fair price, no drama. | first quote |
| Karen M rang on a Sunday, from Lindfield. | first quote |
| Third time we have used Northside. On time, tidy | second quote |
| Tom and Priya R, in Wahroonga, rang again in May. | second quote |
| Turn the mains off, then ring | the last-word `h2` |
| the mains tap is at the meter by your front fence | last word |
| Turn it clockwise until it stops, then call us. | last word |
| Sydney North Shore and Hornsby Shire, from Chatswood to Berowra. | every footer |
| Hornsby+NSW | the query in the Google Maps link, every footer |
| Northside on Facebook | footer link, every footer |
| When the phone is answered | the hours table caption, every footer |
| Hot water, repaired or replaced | `page/index.html`: the `<title>` and the Open Graph title of the sample second page |
| No hot water, Chatswood to Hornsby? | the second page's meta description opens with it |
| No hot water? Back on today. | the second page's `h1`, on the title band |
| Gas or electric, storage or continuous flow: repaired today if it can be, replaced tomorrow if it cannot. | the title band lead, and the second page's Open Graph description |
| Chatswood to Hornsby. Ring before three and the van comes today. | under the title band button |
| What we fix, and what we fit | the second page's jobs `h2` |
| The van carries the parts for the common units | the second page's jobs note, and its step two |
| and the new unit arrives with us | the Booked in line of the second page's key |
| Element, thermostat or valve, found and swapped on the spot. | second page, service line |
| Relit if it is safe to, or the unit isolated and the leak found. | second page, service line |
| A valve if it is the valve. A new unit if the tank has gone. | second page, service line |
| Gas or electric, 125 to 315 litres, fitted and the old one taken. | second page, service line |
| An instant gas unit on an outside wall, sized to your bathrooms. | second page, service line |
| Ring with the sticker in front of you | the second page's steps `h2` |
| Three things, and the hot water is back. | second page, steps note |
| The make, the litres and whether it is gas or electric | second page, step one |
| we bring the one that matches your fittings | second page, step two |
| One price for each, written on the docket before anything is touched | second page, step three |
| No hot water tonight? | the second page's last-word `h2` |
| Switch the unit off at the switchboard or the gas tap | second page, last word |
| A call after seven costs the same as a call at nine in the morning. | second page, last word |
| That page is not here. The number still is. | `404.html`, the `h1` |
| turn the mains off at the meter by your front fence, then ring | `404.html`, the sentence under it |
| which has the jobs, the prices and the hours | `404.html`, the line under the button |
| That address is not a page on the Northside Plumbing site | `404.html`, the meta description and the Open Graph description |

Also swap, though they are ordinary enough words that the checker is not asked to grep for them and block a real page that happens to use them: the bare `Dave`; the five service names, `Emergency repairs`, `Hot water`, `Blocked drains`, `Bathrooms and kitchens` and `Gas fitting`; the four step names, `You ring`, `You get a two-hour window`, `You hear the price first` and `We leave it clean`; the `Today` and `Booked in` chips; the top-bar links `Jobs`, `What happens` and `Dave`, on every page, and `Hot water`, which is the sample second page's own item and leaves the front page and the 404 with it when the design is filled (step 1 of `templates/README.md`); `Sydney`; the hours rows, `Monday to Friday`, `Saturday and Sunday`, `Any other hour`, `7am to 7pm` and `Emergencies`; `$0`, `1` and `14` on the plate; and the year in the copyright line. On the second page: the five unit names, `No hot water at all`, `Pilot light out, or a gas smell`, `Tank leaking or dripping`, `New storage unit` and `Continuous flow`; the three step names, `Read us the plate`, `We come loaded` and `You pick: repair or replace`; and the `?subject=Hot%20water` on the email link. On the 404: `back to the front page`, which is a link and stays a link.

Claims that go or get replaced, never adapted: both quotes, the fourteen years, the free call-out, the one fixed price agreed at the door, the two-hour window, the fifteen-minute call-back, same-day work at all, `Licensed plumber and gas fitter, NSW licence held` and `Member, Master Plumbers Association`. Each of those is a promise somebody can be held to, and the last two are a licence number away from being a legal claim. On the second page the same rule takes the litre range, the one-visit repair, the same-day chips and the after-seven price: a hot water page is a page of promises, and every one of them is the owner's to make.

Curly quotes and apostrophes are used throughout (`&#8217;`, `&#8220;`, `&#8221;`) and the font subset carries them. Type them, do not go back to straight ones.

## Optional sections

`how` and `about` both carry `data-optional` in the markup, and the top bar link goes with the section (step 3 of `templates/README.md`). `hero`, `services` and `cta` stay, and so does the footer: they are the number, the work and the hours.

Delete either, or both, and the page still holds: nothing is positioned against the section above it. The one place that could have been is the run arriving at the last section, and the red length of it above the colour boundary is drawn only when the section before `cta` is a stone one (`#how + #cta`, `#about + #cta`), so deleting both never leaves a stub floating on the dark field.

Proved on a filled site with both cut: `node tools/check.mjs` says SITE READY, five sections down to three, 4,222px down to 2,728px at 390. Re-run it after any cut. One thing to expect: running `--design` on a **cut copy of this folder** blocks with *"The README names real sections"*, because this file names `how` and `about` and the markup beside it no longer has them. Prune this file when you prune the markup, or leave it: the owner's site is checked in site mode, where the design README is read from `templates/` and the section names are not held against the page.

The four steps in `how` are the only numbered thing on the page, because they are the only sequence. No numbered cards anywhere else.

## Photo slots

Two, both shipping empty (`is-empty`, no `<img>`); fill per step 5 of `templates/README.md`.

| Slot | `data-photo` | Aspect | Where | Empty | Filled |
|---|---|---|---|---|---|
| On the job | `job` | 3:2, and 18:5 below 62em | under the heading in the dark jobs section | the figure leaves the flow, the row collapses to heading-and-list across the full width, and the Today/Booked-in key drops to the foot of the heading column so the space is used rather than left | `aspect-ratio: 3 / 2`, `overflow: hidden`, `object-fit: cover`, so it crops and never stretches. A 4px stone cap across the top |
| The three of them | `team` | 4:3, and 18:5 below 62em | beside the about text | the row collapses to one column and the licence lines move out beside the paragraph, so the width is used either way | `aspect-ratio: 4 / 3`, `object-fit: cover`, a 4px ink cap across the top |
| The unit, on the second page | `unit` | 3:2, and 18:5 below 62em | under the heading in the second page's jobs section, `page/index.html` | exactly as the `job` slot: the same class, the same collapse, the same key dropping to the foot of the column | exactly as the `job` slot |

The 404 has no photo slot. Its two states are the same page.

The caps are 4px, a quarter of the run's weight, so nothing on the page but the run reads as the run.

No type sits over either photograph, at any width, so neither needs a scrim. Keep it that way: if you move a heading onto a photo, put a scrim under it that holds 4.5:1 and re-run the checker, which measures the pixels actually painted behind the words.

## Images

What a picture has to be to sit in this design, and three words to hand to a photo search or an image tool. The mood words describe the picture, never the business.

| Slot | Ratio | Crop to | What the CSS does |
|---|---|---|---|
| `job` | 3:2, and 18:5 below 62em | 3:2, the hands and the work filling the middle, nothing important in the top four pixels where the cap sits | the figure holds the ratio with `overflow: hidden` and the image is `object-fit: cover` at 100%, so a photo of the wrong shape is cropped, not squashed. Below 62em the ratio becomes `18 / 5` and the browser re-crops the same file into a band, which is what keeps the filled page inside the phone ceiling |
| `team` | 4:3, and 18:5 below 62em | 4:3, the people and the van filling the frame, taken from eye height, and nothing important at the very top or bottom, which the phone band crops away | `aspect-ratio: 4 / 3`, `object-fit: cover`, no clipping. Below 62em it becomes the same `18 / 5` band as the job slot |
| `unit` | 3:2, and 18:5 below 62em | 3:2, the unit and the hands on it, as the `job` slot | the same rules as `job`; it is the same class on the second page |

**Mood:** daylight, mid-job, unposed.

A photograph of the real van outside a real house beats anything else you can put here. If there is none yet, ship empty: the page was drawn for it.

## Social card

The picture that appears when somebody sends the link to a friend, 1200 by 630, drawn by `node tools/social-card.mjs` from the tokens below, the faces below them and the words already on the page. It needs no photograph and uses none: type on this design's own colours, which is the only honest card for a page drawn to be finished without pictures. Nothing on it could be mistaken for a photograph of a real van, a real house or a real person.

- Ground: bg
- Device: run

Warm stone, the promise in Bevan at the largest size that sets inside the card, the business name above it in the same slab, and the run: down the left edge and turning into a red plate at the foot carrying the call button's own words. A card is its own surface, the way a second page is, so the count starts again and the run appears once. Red still means *now*, so nothing else on the card is red.

A real photograph of the business beats it. The van outside a real house, cropped to 1200 by 630, is a better thing to arrive in somebody's messages than any card, and `build`'s image step says how to use one instead. The card is what ships until there is one, and it is what ships for the owner who never takes one.

`apple-touch-icon.png` is drawn in the same run, 180 by 180, from `favicon.svg`: the icon iOS puts on the home screen, where without it the phone saves a picture of the page instead. Redraw it whenever the favicon changes.

## Tokens you may change

At the top of `styles.css`. Floors are the contract's: 4.5:1 text, 3:1 buttons and focus rings. Shipped ratios in brackets, all of them measured rather than guessed; re-run `node tools/check.mjs` after any change, because it reads the colour actually painted behind every line.

| Token | Sample | Change | Floor |
|---|---|---|---|
| `--accent` | `#c0271a` | yes, from the logo or the brief, but keep it a signal colour and keep it loud | 4.5:1 against `--bg` (4.71) and against `--accent-ink` (5.55) |
| `--accent-ink` | `#fdf7ec` | with `--accent`; it is the type sitting on it | as above |
| `--ink` | `#16302c` | yes, if the logo's dark is different; it is the type, the dark fields and the button keyline | 4.5:1 against `--bg` (11.20) and `--tint` (8.74) |
| `--bg` | `#eae5da` | carefully; a cooler grey kills the warmth the page runs on | as above |
| `--muted` | `#45554f` | only if you know why; second voice on stone and on tint | 4.5:1 on `--bg` (6.27) and on `--tint` (4.90) |
| `--pale` | `#b9cdc6` | only if you know why; second voice on the dark fields | 4.5:1 on `--ink` (8.45) |
| `--tint` | `#d5cbb6` | yes; the fact plate and the whole Dave field | `--ink` and `--muted` 4.5:1 on it. Red on tint is 3.68, so no red **type** on this field: the run and the chips are fine, words are not |
| `--rule` | `#b3a893` | rarely; hairlines only, never type | none, it never carries words |
| `--run` | `10px` / `14px` | rarely; it is the width of the red line, and the button elbow, the joints and the closing elbow all measure from it | none |

Red carries one meaning on this page: *now*. The call button, the phone number in the top bar, the line that leads to them, and the three jobs we come out for the same day. Nothing decorative is red. If you give `--accent` to something else as well, the page stops telling a visitor where to tap.

Backgrounds go stone, petrol, stone, tint, red, petrol. No two neighbours share a ground, which is the point of the tint field under Dave; if you flatten it back to stone, that section and the one above it merge.

Leave the type and the spacing scales. `--t-mega` is the page.

## Type

Two families that argue with each other, which is the point.

**Display: Bevan**, a slab from the wood-type tradition, by Vernon Adams, under the SIL Open Font License 1.1 (`bevan-OFL.txt` in this folder, which stays with the font wherever it goes). It is self-hosted and subset: `bevan-subset.woff2`, **7 KB**, holding Latin basic plus curly quotes, dashes and `©`. It is in this folder, so the page fetches nothing from anybody else's server, and the checker reports its size on every run. The stack falls back to Rockwell, Roboto Slab and Georgia, so a browser that refuses the file still gets a slab. If you type a character outside the subset (an accented name, a `€`), it falls back mid-word and looks it: re-subset the font or use the fallback deliberately.

**Body: Corbel**, with `Avenir Next` and `Avenir` for Mac and `Segoe UI` behind them. A humanist sans with open shapes, chosen because it does not look like the display face at any size and because it holds up at 15px on a phone in daylight. The library is full of pages set in Segoe UI; this one is not.

The scale is not one ratio at every width, and the difference is worth knowing before you change a size:

| | 1440 | 390 | 320 |
|---|---|---|---|
| `h1` | 100px | 48px | 42px |
| `h1` on a title band | 60px | 40px | 34px |
| `h2` | 41.6px | 32px | 28px |
| `h3` | 20px | 20px | 18px |
| body | 17px | 17px | 17px |
| display over body | **5.88:1** | 2.82:1 | 2.47:1 |

**Both phone scales are set, not inherited.** The clamp that produces 100px at 1440 would floor the `h1` wherever it happened to land; instead the sizes at 390 and at 320 are declared outright in their own media blocks, because that is the width most of this plumber's customers will read the page at, and a scale nobody chose is how the library ended up with six designs between 2.00 and 2.53 there.

- **390: 48 / 32 / 20 on 17, a ratio of 2.82.** 48px is the largest the promise can be and still set in three lines; 32px keeps a visible step down to the sub-headings, where the 28px the clamp gave collapsed toward them; 17px body stays because the page is read outdoors, one-handed, in a hurry.
- **320: 42 / 28 / 18 on 17, a ratio of 2.47.** The largest promise that still sets in four lines on the narrowest phone in use.

Nine to ten distinct sizes render at each width. The `h3` and the body sit three points apart on a phone and are told apart by **face** rather than size, a slab against a humanist sans; that is the pairing doing the work a second weight would otherwise do. Bevan ships one weight, which is the real limit on this page's hierarchy.

### How long each thing can be

The contract the copy is written to. Counts are characters, spaces included, taken from the markup rather than estimated; the page holds anything inside the range and starts to look different outside it. This table lives here, under Type, and not under **Replace these**, because the checker greps the first column of that table across a finished site: a row labelled `Quote` or `Button` there blocks a real page for using an ordinary word.

| Slot | Ships as | Count | Works between |
|---|---|---|---|
| Business name | Northside Plumbing | 18 | 8–28 |
| Page title | Northside Plumbing, then the promise | 51 | 40–58 |
| Meta description | Northside Plumbing answers the phone… | 142 | 70–150 |
| Open Graph description | We answer, and then we turn up… | 143 | 70–150 |
| The promise, the `h1` | We answer, and then we turn up. | 31 | 24–42 |
| Hero lead | Burst pipe, blocked drain or no hot water… | 144 | 90–150 |
| The call button | Call 0400 000 001 | 17 | 10–22. It is set `nowrap`, so anything longer widens the button rather than breaking the number |
| Hours line under it | 7am to 7pm, seven days. Emergencies any hour. | 45 | 30–56 |
| Plate figure | $0, 1, 14 | 1–3 | 1–4, right-aligned on a shared edge |
| Plate label | to come out and look | 20–26 | 14–30 |
| Section headings | Burst, blocked, or no hot water | 29–38 | 20–40, four of them |
| Service name | Emergency repairs | 9–22 | 6–24, five of them |
| Service line | Burst pipes, leaks, a drain backing up into the yard. | 51–56 | 34–58, one line each |
| Today and Booked in | Today | 5–9 | 4–10 |
| Jobs note | The van is loaded for these five. | 33 | 28–70 |
| Step name | You get a two-hour window | 8–25 | 6–28, four of them |
| Step sentence | Someone with dry hands picks up… | 98–114 | 70–120 |
| Steps note | Four things happen, in this order, every time. | 46 | 30–60 |
| About paragraph | Dave Kowalski has been on the tools… | 172 | 120–200 |
| Ticket line | Licensed plumber and gas fitter, NSW | 34–36 | 20–44, two of them, either can go |
| Quotes | Dave turned up within the hour on a Sunday… | 101 and 81 | 60–130. Different lengths on purpose: a ledger of identical blocks reads as invented |
| Attribution | Karen M rang on a Sunday, from Lindfield. | 41 and 49 | 24–56. A sentence, not the `Firstname, qualifier` six of the nine designs use |
| Last-word paragraph | If water is going where it should not… | 137 | 90–160 |
| Service area | Sydney North Shore and Hornsby Shire… | 64 | 40–80 |
| Hours caption | When the phone is answered | 26 | 16–34 |
| Title band `h1`, second page | No hot water? Back on today. | 28 | 18–44. One line at 1440 up to about 34; the 404 runs 43 and takes two |
| Title band lead | Gas or electric, storage or continuous flow… | 105 | 60–120, one sentence. The 36rem cap sets 72 characters a line at 1440, three short of the gate |
| Line under the band button | Chatswood to Hornsby. Ring before three… | 64 | 30–90 |
| Page title, second page | Hot water, repaired or replaced, then the business name | 52 | 40–58 |
| Meta description, second page | No hot water, Chatswood to Hornsby?… | 153 | 70–155 |
| 404 `h1` | That page is not here. The number still is. | 43 | 24–48, two parts |
| 404 sentence | If water is going where it should not… | 102 | 60–120 |


### The house cadence

The `h1` deliberately **holds** decision 30's two-part declarative: *We answer, and then we turn up.* Five of the nine designs speak in that rhythm, so it is a shared cadence rather than a shared sentence, and this is the design that should keep it: the whole page is one promise about answering and arriving, and the run makes the same statement in a line. Everything else on the page is written to break the set's shared formulas rather than to join them, which is why the hero's second sentence, the jobs note, the four steps and both attributions say what only a plumber on this coast would say. If you rewrite the promise, keep the two parts: it is the one place the page speaks in the house voice.

## The memorable thing

**The red run.** One heavy red line enters at the top of the page, turns, and every time it stops, it stops **touching** something you can ring. It appears three times:

1. **The hero**, above the fold: down the side of the promise, then an elbow right into the call button, meeting its left edge at the middle. The line ends level with the bottom of the button, not below it: it is drawn on `.hero__run`, which wraps only the headline, the lead and the button, and the hours line sits outside it.
2. **What happens**, below the fold and structural: the same line is the spine of the four steps, with a numbered joint sitting on it at each one. Each length of line is drawn from its own joint to the next, so the run starts at joint one and stops inside joint four. The steps hang off it; delete the line and the section has no layout.
3. **The last word**: the run arrives at the phone number and elbows right into it, at the number's middle. On a wide screen it drops the full depth of the red field's padding, turning ink so it stays visible on red, with a red length above the colour boundary drawn only when the section above is a stone one. On a phone the section stacks, so there is no stone above the number to come down from: the ink corner starts at the top of the number instead, rather than rising into the paragraph above it.

Keep it to three. A fourth is where a device becomes an eyebrow rule, which is how the last version of this page ended up with a diagonal under every heading. Every other bar on the page is 4px, a quarter of the run's weight, for exactly this reason.

On a second page the count starts again: the run opens the page on the title band, at the smaller scale, and then appears wherever the page reuses the steps or the last word. The 404 has it once, on the band, and nowhere else.

## Second page

Every page that is not the front page, the sample `page/index.html` and `404.html` included, is built from three parts of the front page and one thing of its own.

**The title band.** `<section id="title">` is the first thing inside `main`, where the front page has `#hero`, and it is the only place the front page's hero device appears on a second page. It is the run at a smaller scale: the same `.hero__run` down the side of the page's name, the same elbow into the same `.ring` button, on the deeper stone (`--tint`) so it reads as a band and not as a second hero. Inside `.hold.band`: the `.hero__run` block holding the `h1`, one sentence of `.say` and the call button, then one `.under` line outside the run, level with the button's left edge. The `h1` is `--t-band`, 60px at 1440, 40px at 390, 34px at 320, between the front page's `h1` and its `h2` at every width, so the front page keeps the biggest words on the site. Nothing else goes on the band: no plate, no photo slot, no second column. It is tint, so a page that opens with the Dave field (`#about`, also tint) would merge with it; open with the jobs, the steps or the last word instead.

**The sections a second page may use.** Section styles in this design are keyed on the kit's section ids, so a second page reuses a style by reusing the id, once per page: `#services` for a list of jobs on the dark field, with its key, its chips and a `job`-shaped photo slot; `#how` for a numbered sequence on the run; `#about` for a paragraph, tickets, a photo slot and quotes on the tint; `#cta` for the last word on red with the number at the end of the run. Two to four of them, in any order that keeps two neighbours off the same ground (band tint, then petrol, stone, tint, red). `#hero` and the plate are the front page's only, and the sample second page shows the usual shape: band, jobs, steps, last word. The sample carries no `data-optional`: a second page is copied whole and edited, never cut down.

**The nav.** The top bar carries the same items on every page, in the same order, and the one for the page you are on carries `aria-current="page"` and is stamped: the slab on an ink block, no underline, `.mast__nav a[aria-current="page"]`. The front page has no item of its own, so nothing is stamped there. `Hot water` is the sample second page's item and carries `data-sample-page` on all three pages, so that the marker is part of the item wherever the item is and the three bars stay one shape. Inside this folder the item is what keeps the sample page reachable, which the checker asks of every page. In a site being filled it is the one item pointing at a page `site/` does not have, because `page/` is not copied, so step 1 of `templates/README.md` deletes it from the front page and the 404 as they are copied. A filled site starts with three items in the bar, and the fourth arrives the day a real page does, written under **Adding a page** below and carrying no marker. Links are relative and resolved from the page's own folder: the front page writes `#services` and `page/`; the second page writes `../#services`, `./` for itself, `../styles.css` and `../favicon.svg`; the 404 is the one exception: it writes root-relative links only (`/styles.css`, `/favicon.svg`, `/#services`, `/page/`, `/` for home), because a host serves `404.html` at whatever depth the missing address had, so a relative link on it resolves against `/gallery/` or `/services/typo/` and lands nowhere; the font needs nothing, since `styles.css` reaches it by its own relative `url()`. Four items fit one line at 390; at 320 the stamped item's padding pushes the fourth onto a second line, which the bar is built to take (`flex-wrap`). Five items is the most the bar should carry.

**The 404.** `404.html` at the folder root, `<title>` "Page not found · Northside Plumbing", `<meta name="robots" content="noindex">`, no meta refresh, and the same top bar and footer as every other page. The band with the `lost` class, which only adds padding: the run, a two-part `h1` in the house cadence, one sentence that tells a person with a burst pipe what to do, the call button, and one line with the link home. Nothing else, and no photo slot, so both states are the same page.

**Adding a page.** Copy `page/index.html` to `site/<slug>/index.html` and rename nothing else: the links in it are already relative to a folder one level down. Then, in it, the `<title>`, the meta description, the Open Graph title and description, the `h1`, the lead, the `.under` line and every section. Keep the head, the top bar and the footer byte for byte apart from the nav, which changes on every page in the same breath: the new item goes into the bar in `site/index.html`, in `site/404.html` root-relative as `/<slug>/`, and in the page itself, where it is the item carrying `aria-current="page"` and the `href` `./`. On the first page added it is the bar's first item, the sample's having gone in the build, and the words in it are the page's name, not `Hot water`; `data-sample-page` comes off it as you rename it, because it marked the sample and this is a real page. `404.html` itself is already in `site/`: `build` copies it on the first day, second page or not. The checker compares the head, the top bar and the footer across pages and warns when they drift, so an item added to one page and not the others is caught. `styles.css` needs nothing added: the band, the stamp and every section a second page may use are already in it.

## Motion

Two transition declarations, and nothing that moves on its own.

1. `a:link, a:visited` — background and colour over 0.12s, linear, so a tap target answers a finger or a pointer and nothing else.
2. Under `prefers-reduced-motion: reduce`, that transition is switched off.

No fade-in, no scroll animation, no hover lift, and no sticky bar sliding about. Anything that moves on its own replaces this note first, and stays inside three declarations, because the checker counts them.

## Notes

- **No JavaScript at all.** The navigation, the empty photo state and the layout are CSS. There is nothing here to break in a browser nobody has tested.
- **No sticky call bar, on purpose.** The old version of this design had one, and it printed over the last two lines of five different sections on a phone; it was the worst defect in the library. The number is reachable instead in four places that cannot cover anything: the top bar at every width, the button in the first screen, the number at the end, and the footer. Every one of them clears 24 by 24px, which the checker tests. If you add a bar back, give every section at least the bar's height of clear space below its last line, and check it with `node tools/check.mjs --design`, which scrolls to the foot of every section in turn.
- **The empty photo state uses `:has()`** to collapse a row to one column, and the figure itself is `display: none`. The rebuild brief bans `display: none` where it leaves a two-column layout with one column empty; here the row reflows to a full-width composition, which is the other half of the same rule. Every browser shipping since late 2023 has `:has()`; an older one shows the text column and an empty grid track, which is untidy but not broken.
- **Two warnings the checker will print, and the answers.** *"2 nowrap rules"* are `.ring` and `.huge`, both of which hold the phone number: the checker's own note says nowrap is safe on a short label and a blocker on anything that can grow, and these two labels are the number itself. Without them the number breaks after "000" at 320. *"Page length on a phone"* reports four numbers and all four are inside the 4500 ceiling: **4222px at 390 and 4307px at 320 empty, 4461px and 4494px with a photograph in both slots.** It is flagged for being within ten per cent. That buys five sections, five services with a response time each, four steps, two quotes and an hours table, on a page with no sticky furniture hiding any of it. The filled numbers are why both slots become an 18:5 band below 62em: a 4:3 photograph on a phone was what pushed the page over.
- **Line length, and the 29rem cap.** Every paragraph sits between 45 and 75 characters a line at 1440, measured by the checker in the paragraph's own face rather than guessed from its size. Corbel is narrow: 34rem of it at 17px sets 76 to 78 characters, over the ceiling, so the prose caps on the steps, the about paragraph and the last word are **29rem**. That cap is still wider than a phone, so it does nothing at 390 or 320 and changing it only moves the desktop measure. At 320 every paragraph is short of 45 characters, because no column that width reaches 45 at a size anyone can read outdoors; the steps were the narrowest on the page until the joint and its indent were made to shrink with the viewport, which is worth watching if you widen the indent back.
- Section ids are the kit's own (`hero`, `services`, `how`, `about`, `cta`, `contact`) so the top bar links resolve, even though the headings say something else entirely. A second page reuses them for the same reason, and adds `title` for its band.
- **Both other pages were measured the same way as the front page**, empty and with a stand-in photograph, at 1440, 390 and 320: no sideways scroll on any of the six renderings, every piece of type on the band above 4.5:1 (ink on tint 8.74, muted on tint 4.90, the stamped nav item 11.20, the button's type on red 5.55), the second page 3,171px tall at 390 and 3,276px at 320 empty, 3,331px and 3,370px with a photograph, the 404 1,276px and 1,166px.
