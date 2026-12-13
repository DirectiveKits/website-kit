# daybook

Crisp, calm and cool: a page ruled like the appointment book on a clinic's front desk. Built for allied health and private appointment practices — physiotherapists, osteopaths, chiropractors, podiatrists, psychologists, counsellors, dentists, speech pathologists, dietitians — and for sole-trader accountants and bookkeepers, anyone whose business is an hour with one person, booked ahead. Sample business inside: **Linton Street Physiotherapy**, an invented two-physio practice in Castlemaine, Victoria. Five sections. Ships in the no-photo state and is finished that way.

Three pages ship in the folder: the front page in `index.html`, a sample second page at `page/index.html` (what to expect at a first appointment), and `404.html` at the root for every address that is not a page. All three share one `styles.css`, one top bar and one footer. **## Second page** says what the band is, which sections a second page may use, how the nav marks the page you are on, and what to copy when a page is added.

It is the first design in the kit that is not printed on warm paper. The ground is a cool mist, the accent a deep teal, and nothing on the page is rounded, shadowed, tinted for decoration or moving.

## Replace these

**Every cell in the first column is a literal string that is in this design's files and must not be in the finished site.** The review step greps `site/` for each one exactly as written. Nothing here is a label or a category, and nothing here is a sentence an honest practice would write anyway; those are in the list under the table, to be changed by eye.

| Sample | Where |
|---|---|
| Linton Street Physiotherapy | `<title>` of all three pages, Open Graph titles, the wordmark, the copyright, the 404 description, `favicon.svg` title and label |
| Linton Street | the name wherever it is shortened, the street address and the map link text |
| lintonstreetphysio | the email and the booking address |
| hello@lintonstreetphysio.example | footer, as text and inside the `mailto:` |
| lintonstreetphysio.example/book | the primary action: every Book an appointment button, five of them across the three pages |
| 03 0000 0024 | top bar, hero, closing band and footer, and the same on the other two pages |
| tel:+61300000024 | the href on every one of those |
| 41 Linton Street | footer address |
| query=41%20Linton%20Street | the map link |
| Ruth Calder | about, the first physio |
| Sam Ferreira | about, the second physio |
| Pick Ruth or Sam on the booking page. | the practitioner slot's empty state |
| Two physiotherapists in Castlemaine | the front page meta description and Open Graph description |
| Fifty minutes to find out what is going on. | the `h1` |
| Long enough to hear the whole story | the hero lead |
| every free hour for three weeks is on the booking page | the hero lead |
| Appointments, and what each one costs | services heading |
| For anything new. Assessment, a plan in plain words | services, first note |
| the plan changed if the week went badly | services, second note |
| a session spent mostly on the mat | services, third note |
| Within ten kilometres, weekday afternoons | services, fourth note |
| for when getting here is the hard part | services, fourth note |
| Where the fifty minutes go | the sequence heading |
| We talk first: what happened, what makes it worse | the sequence, 0 min |
| We watch you walk, bend and reach | the sequence, 10 min |
| hands-on where it helps, and exercises you will actually do | the sequence, 35 min |
| You leave with the exercises on paper | the sequence, 50 min |
| Two treatment rooms, each with a door that shuts. | the room slot's empty state |
| Ground floor, with a ramp at the side gate. | the room slot's empty state |
| Who you will see, and on which days | about heading |
| Her week is mostly backs, necks | about, first physio |
| the shoulders of people who garden | about, first physio |
| Came from a sports clinic in Bendigo | about, second physio |
| the netball knees and the runners | about, second physio |
| both are on the public register at ahpra.gov.au | about, the line under the two physios |
| The same physio every visit, unless you ask to change. | the practitioner slot's empty state |
| New patients are usually seen within the week. | the closing band |
| Where we are, and when | footer heading, on every page |
| Your first appointment, from the day before. | the `h1` of the sample second page |
| What to wear and bring to a first physio appointment in Castlemaine | its meta description |
| what it costs after your fund or Medicare | its Open Graph description |
| what it costs once your fund or Medicare has paid its part | the line under its band |
| Before you come, and after | its sequence heading |
| A text reminds you of the time, the address and where to park | its sequence, day before |
| Wear shorts, or loose pants that roll above the knee | its sequence, on the day |
| The form is two minutes on a clipboard | its sequence, at the door |
| Your exercises arrive by email, each with a short video | its sequence, that evening |
| A plinth that lowers to chair height. | its photo slot's empty state |
| Bring someone if you like. They can stay in the room. | its photo slot's empty state |
| Paying, and claiming some of it back | its fees heading |
| Moving it a day ahead costs nothing. | its closing band |
| Later than that is charged at half the fee | its closing band |
| Nothing is booked at this address. | the `h1` of `404.html` |
| That page is not in the book any more. | the sentence under it, which carries the link home |

Every one of those strings was parsed out of this table with the checker's own `replaceThese` and found in the folder; `node tools/check.mjs --design` repeats that on every run.

**Not in the table, and why.** These are in the sample and have to be changed or confirmed, but a grep for them would block a real practice that writes the same ordinary thing. Read them and change them by eye:

- **The fees and durations.** `$115`, `$90`, `$125`, `$170`, `50 min`, `30 min`, `45 min`, `60 min`. Every physio charges something like these, and `$90` matches inside `$900`.
- **The service names.** First appointment, Follow-up, Long follow-up, Home visit.
- **The payment line under the fees.** Card on the day, HICAPS, the gap, no referral needed. Each is true of most private physios in Australia and is only true here if it is true of this practice.
- **The rebate and funder rows on the second page.** Private health extras, Medicare and a GP's chronic condition plan, WorkSafe Victoria and the TAC, DVA and a Veteran Card. **These are regulated schemes whose rules change**, and they differ by state and by profession: a psychologist works under different Medicare items, a Queensland practice deals with WorkCover Queensland rather than WorkSafe Victoria, and the TAC is Victorian. Keep a row only if the owner confirms it, and write what they say, not what the sample says.
- **The cancellation policy.** A day ahead, half the fee. The owner's own policy, or the band goes.
- **The hours and the days.** Mon to Thu, Friday, Saturday, Sunday, the times beside them, and the working days in the gutter beside each physio.
- **The qualifications.** Bachelor of Physiotherapy, La Trobe; Doctor of Physiotherapy, Melbourne. A real practitioner may hold exactly these. Use only what the owner gives you.
- **The place.** Castlemaine, VIC 3450, Bendigo. A grep for the town would block every practice in it.
- **The button label.** Book an appointment. It is a good label and an owner may keep it.
- **Book a first appointment.** The closing heading, which a real practice may well keep.
- **The 404's sentences that are not in the table.** Its lead after the first sentence and its descriptions are written to be true of any practice; read them anyway.
- **Ruth** and **Sam** on their own: four and three letters, and "Sam" is inside "same". Search for them by hand, whole word.

The sample is written as "we", because it is two people. A sole practitioner rewrites it as "I": the sequence, the services note and the about lines are where it lives.

**No testimonials, on purpose, and never add one for a health practice.** The Health Practitioner Regulation National Law (section 133) prohibits using testimonials or purported testimonials in advertising a regulated health service, and AHPRA's advertising guidelines treat a practice's own website as advertising. That covers physiotherapists, osteopaths, chiropractors, podiatrists, psychologists, dentists, medical practitioners and the other registered professions. AHPRA's current guidance reads a testimonial as anything a patient says about the clinical side of their care — symptoms, diagnosis, treatment, outcome — and a comment that stays strictly on parking or punctuality is not caught; but the line is easy to cross by accident and costly to cross at all. So this design has no `proof` section and no quote component, and the proof is something a patient can check: who the practitioners are, their qualifications, their days, and a pointer to the public register. Do not add star ratings, review widgets or "what patients say". For a practice that is **not** a regulated health service — a bookkeeper, a counsellor (counselling is not a registered profession), a massage therapist — testimonials are lawful, but this design still has no place for them, and the right home is a different design. Also avoid, for the same law: "specialist" unless the practitioner holds specialist registration, outcome claims ("pain-free in three sessions"), and anything that creates an unreasonable expectation of benefit. When unsure, the owner reads AHPRA's own advertising guidance, not this paragraph.

**Shapes this copy avoids.** The cross-review of the nine earlier designs found shared formulas in their copy; this one was written to stay off them. The `h1` is one clause, not the two-part chiasmus. The hero does not open on a count, a street and a list of days. No sentence opens on "most" or "usually". The about heading is not "Firstname, and the ___". The hours heading is not "When the door is open". Nothing reads "one X, one Y, one Z", and nothing promises "we will tell you what ___".

Written to a count: `h1` 44 characters, headings 22 to 37, sequence entries 66 to 84, service notes 61 to 86, button label 19.

## Optional sections

Two sections carry `data-optional` (step 3 of `templates/README.md`), and they can go singly or together.

- `how`, where the fifty minutes go, carries `data-optional`. Deleting it removes the room slot with it, because the slot lives beside the sequence. The hero still says fifty minutes, and the gutter in the hero still reads 0 min to 50 min, so the page keeps its idea.
- `about`, the two physios and their days, carries `data-optional`. Deleting it takes the practitioner slot and the register line with it, and its nav item, Physios, must go too.

`services` stays: the fees are the reason most people open the page. `hero` and `cta` stay always.

The margin rule runs from the top of the hero to the end of the footer, and each section's leaf pads only its top, with the section before the closing band padding both; so a cut never leaves a break in the rule or a doubled gap, and nothing depends on a section's neighbour.

All three cuts were made in copies of this folder and checked, not asserted. In each, the matching line above was removed from this paragraph too. The one warning each copy prints is that the cut section's rows in Replace these now match nothing in that copy, which is the table doing its job; a filled site never runs that check.

| Cut | Sections | Verdict | Phone height, empty | With a photograph in every slot |
|---|---|---|---|---|
| how | 4 | SITE READY | 2,967px at 390, 3,176px at 320 | 3,113px and 3,266px |
| about | 4 | SITE READY | 2,938px at 390, 3,224px at 320 | 3,012px and 3,197px |
| both | 3 | SITE READY | 2,291px at 390, 2,432px at 320 | the same, no slots left |

## Photo slots

All three ship empty (`is-empty`, no `<img>`); fill per step 5 of `templates/README.md`. **No slot is ever `display: none`.** Empty, a slot is a blank page of the same book: ruled on the tint, with its own accent margin rule, and one true sentence written on the lines, with a note under it. Filled, `.shot:not(.is-empty) .slip` hides the page and the photograph takes the frame.

| Slot | `data-photo` | Aspect | Where | Empty | Filled |
|---|---|---|---|---|---|
| Room | `room` | 3:2, about 1200 x 800px | `#how`, beside the sequence above 64em, under it below | the ruled slip, 3:2 from 40em: 408 x 272px at 1440. On a phone it is as tall as its words, 342 x 154px at 390 | `object-fit: cover`, square corners. 408 x 272px at 1440, 342 x 228px at 390 |
| Practitioner | `practitioner` | 4:5, about 960 x 1200px | `#about`, beside the two physios above 64em, under them below | the ruled slip, 4:5 from 40em: 385 x 481px at 1440, a page with room left on it. 342 x 154px at 390 | `object-fit: cover`. 385 x 481px at 1440; on a phone it is held to 15rem wide, 240 x 300px, a portrait rather than a screen of face |
| First visit | `firstvisit` | 3:2, about 1200 x 800px | the second page, beside its sequence | the same slip: 408 x 272px at 1440, 342 x 182px at 390 | as the room slot |

- **An empty slip on a phone drops its ratio** and is as tall as its words, because a blank 4:5 page the width of the screen is a screen of nothing. A photograph keeps its ratio.
- **No type sits over any photograph**, so none needs a scrim.
- **The stand-ins are hidden, not removed**: a filled slot still carries its slip in the markup, invisible. Every slip sentence is in the Replace these table, which is what stops it shipping as somebody else's words.
- **The page is longer with photographs at phone width**, because the slips there are shorter than the photographs: 3,614px empty against 3,834px filled at 390, and 3,968px against 4,030px at 320.

## Images

Mood, for anyone choosing or making a picture for this design: **quiet, daylit, unposed**.

| Slot | Size | Crop and treatment |
|---|---|---|
| Room | 3:2, 1200x800 | `object-fit: cover`, square corners. A treatment room in daylight with nobody in it: the plinth, the window, the door. Renders at 274 to 408px wide, so one clear subject |
| Practitioner | 4:5, 960x1200 | `object-fit: cover`. The two practitioners together, or one if the practice is one person, at work in their own room, from the chest up. Not a studio portrait on a grey sweep |
| First visit | 3:2, 1200x800 | as the room slot. The waiting area or the front desk, empty, seen from the door: what a nervous first patient walks into |

No starter images ship in this folder. The owner's own photographs always win, and every slot is designed to look finished with nothing in it, so leaving one empty is a decision and not a broken page. A generated or stock image is never presented as the practice's real room or real practitioners: for a health practice that is also an advertising problem, because it is a misleading representation of the service.

## Social card

The picture that appears when somebody sends the link, 1200 by 630, drawn by `node tools/social-card.mjs` from the tokens below, the faces below them and the words already on the page. It uses no photograph: type on this design's own colours, nothing that could be mistaken for a picture of a real room or a real practitioner.

- Ground: bg
- Device: run

Mist, the promise in Literata at the largest size that sets inside the card, the name above it in the same face, and the run: an accent bar down the left edge, which is the booked bar on the margin rule at the size of a card, turning into an accent plate at the foot carrying the first way to act that the page offers, which as shipped is the phone number. The plate sits where the book's next entry would.

A real photograph of the practice beats it: the treatment room in daylight, cropped to 1200 by 630. `build`'s image step says how to use one instead. The card is what ships until there is one.

`apple-touch-icon.png` is drawn in the same run, 180 by 180, from `favicon.svg`: the ruled page with its margin rule and the booked bar, in mist on the teal. Redraw it whenever the favicon changes.

## Tokens you may change

At the top of `styles.css`. Every ratio below was computed from the hex with a relative-luminance script, and the checker re-measures the text it can read off the painted pixels.

| Token | Sample | Change | Floor |
|---|---|---|---|
| `--accent` | `#1d5468` deep teal | yes, the one meant to change: the margin rule, the booked bar, the times in the gutter, links, the button, the current nav item, the slip margins | **relative luminance at most 0.142.** It is text on the mist and on the tint (the band carries links), and the mist is text on it in the button. Shipped `#1d5468` is 0.076: 7.67 on the mist, 6.88 on the tint |
| `--accent-ink` | `#f3f6f7` | only with `--bg` | 4.5:1 on `--accent` (7.67) |
| `--bg` | `#f3f6f7` cool mist | with care, and keep it cool: warm white is what eight of the other nine are | `--ink` 14.31, `--muted` 6.33, `--accent` 7.67. The `theme-color` in all three heads carries it, so change both |
| `--ink` | `#16262e` | with care: type, headings, the day rule at the top of each section, the focus ring | 14.31 on `--bg`, 12.84 on `--tint`, 7.90 on `--rule` (slip type crosses rules) |
| `--muted` | `#4b5d66` | yes, no lighter | 6.33 on `--bg`, 5.67 on `--tint` |
| `--tint` | `#e2ebed` | yes, light: the title band and the empty slips | `--ink` 12.84, `--accent` 6.88 |
| `--rule` | `#a9bcc3` | yes, and keep it visible: every ruled line | none, but it has to be seen: 1.81 against `--bg`, 1.63 against `--tint`. It is structure, the quietest thing on the page by intention. Times in the gutter knock the rule out around themselves, so no type is ever read against it except the slips' ink, at 7.90 |
| `--deep` | `#163f4f` | with `--accent`, a step darker: the closing band | `--deep-ink` 9.78 on it; `--bg` button type `#163f4f` on mist 10.41 |
| `--deep-ink`, `--deep-muted` | `#e8f0f2`, `#b9d0d8` | only lighter | 9.78 and 7.04 on `--deep` |
| `--deep-rule` | `#4f7a8a` | yes | none; 2.41 on `--deep` |
| `--gut`, `--in` | 0 / 1rem on a phone, 6.5rem / 1.5rem from 40em, 9rem / 1.75rem from 64em | rarely. `--gut` must hold the longest gutter label on one or two lines: "Mon, Tue, Thu" is the longest shipped | |
| `--hs`, `--hl`, `--hb` and `--bs`, `--bl`, `--bb` | the promise's and the band's size, line pitch and rule position, per breakpoint | **only by re-measuring.** `--hb` is the baseline: `--hl / 2 + --hs × 0.4345`, rounded to a whole pixel. See **Type** | |
| `--mark`, `--booked` | `1px`, `3px` | no | |

**Alternative accents, measured.** The shipped teal is close to one other design: **5.8 ΔE2000 from Ink's `#1b4a66`**, the nearest any two accents in the library sit. They never meet on one page and the grounds differ (Ink's is a pink-grey, 5.2 ΔE from this mist), but a library reads better with its accents apart. Greener teals, all passing every floor on this page:

| Instead of `#1d5468` | Nearest other accent | On mist | On tint |
|---|---|---|---|
| `#1a5a5e` | 13.9 ΔE from Ink | 7.25 | 6.50 |
| `#175c5a` | 16.8 ΔE from Ink | 7.12 | 6.39 |
| `#1b5d52` | 20.4 ΔE from Ink | 7.07 | 6.34 |

Change `--deep` with it, keeping it a step darker, and the two hex values in `favicon.svg`.

## Type

**Two self-hosted subsets**, on the terms of the type rule in `templates/README.md`: under 40 KB each, an open licence beside each file, nothing fetched.

**Display: Literata**, by TypeTogether (Veronika Burian and José Scaglione), under the SIL Open Font License 1.1 (`literata-OFL.txt`). Instanced static at optical size 48 and weight 500 and subset to **26,908 bytes**, 346 characters: Basic Latin, Latin-1, Latin Extended-A, curly quotes, both dashes, the ellipsis, the bullet, the daggers, guillemets, `™`, `€`, `£`, the maths signs and arrows. **One weight only**: the `@font-face` declares `font-weight: 500`, every heading asks for 500, and `font-synthesis: none` stops a browser inventing a bold or an italic of it. A book face drawn for long reading, at the optical size of a heading: calm, slightly wide, unmistakably a printed page rather than an app.

**Text: Atkinson Hyperlegible Next**, by the Braille Institute of America, designed with Applied Design Works, under the SIL Open Font License 1.1 (`atkinsonhyperlegible-OFL.txt`). Variable weight 400 to 700, subset to **22,860 bytes** with the same coverage. **Why a second file rather than a system body face:** this is the one design in the library built for people who may be reading through pain, medication, worry or ageing eyes, and Atkinson Hyperlegible was drawn for low-vision readers. Its letters are made to be told apart: the capital I, the lowercase l and the figure 1 are three different shapes; the zero carries a slash, so 0 is never O in a phone number or a time; and the counters are open. A practice's page is mostly numbers a patient has to get right — a phone number, a fee, a time — and this is the face for that. No other design in the library uses it, and no system face does the same job on every platform.

**The fallbacks are metric-matched, not just listed.** Each face has a `local()` fallback family declared with `size-adjust`, `ascent-override`, `descent-override` and `line-gap-override`, computed from the subset's own metrics against the local face's, so a file that fails to load keeps the line lengths and the promise still sits on its rules:

| Family | Windows | macOS and iOS | Other (Linux, ChromeOS) | Overrides |
|---|---|---|---|---|
| Literata Fallback | Georgia | Georgia | Gelasio, metric-compatible with Georgia, where installed | size 109.5%, ascent 107.5%, descent 28.1% |
| Literata Fallback Times | Times New Roman | Times New Roman | Liberation Serif or Tinos | size 120.5%, ascent 97.7%, descent 25.6% |
| Atkinson Fallback | Arial | Arial | Liberation Sans or Arimo | size 100%, ascent 98.4%, descent 31.6% |

How the numbers were reached: the average advance of a letter-frequency-weighted English sample was measured in each face with fontTools — Literata 0.4882 em, Atkinson 0.4469 em, Georgia (via Gelasio) 0.4459, Times (via Liberation Serif) 0.4052, Arial (via Liberation Sans) 0.4470 — and `size-adjust` is the ratio. The overrides are the subset's ascent (Literata 1177, Atkinson 984 per 1000) and descent (308, 316) divided by that ratio, because an override is applied after the adjustment. Arial needs no scaling at all against Atkinson. None of these is the body face of another design: the other nine use Corbel, Palatino, Verdana, Trebuchet MS, Candara, Georgia (Late Table, as a body; here only a fallback for headings), Constantia, Calibri and Newsreader.

The scale, measured:

| Step | 1440 | 390 | 320 | Job |
|---|---|---|---|---|
| promise | 76px on an 88px pitch | 36 on 44 | 32 on 40 | the `h1` |
| band | 54px on 63 | 30 on 38 | 28 on 36 | the `h1` of the second page and the 404 |
| head | 36px | 26 | 24 | section headings, and the closing heading |
| name, figure | 23px | 20 | 20 | service and physio names, the fees |
| slip line | 22px | 18 | 18 | the sentence in an empty photo slot |
| lead | 21px | 17 | 17 | the hero and band lead |
| wordmark | 19px | 19 | 19 | the top bar |
| body | 18px | 16 | 16 | everything read as a sentence |
| small | 15px | 15 | 15 | nav, slip notes, copyright |
| time | 14px bold, tabular | 14 | 14 | the gutter |

The `h1` sits above the band at every width and the band above the section heading (76 / 54 / 36, 36 / 30 / 26, 32 / 28 / 24), so the front page keeps the biggest words on the site. The `h1`-to-body ratio is 4.2 at 1440 and 2.25 at 390.

**The promise is written on the book's lines, and that is arithmetic, not an eyeball.** Literata's ascent is 1.177 em and its descent 0.308 em, so in a line box of pitch `L` its baseline falls at `L / 2 + 0.4345 × size`. The rules behind the promise are a repeating gradient with that pitch and a one-pixel line at that y, written per breakpoint in whole pixels (`--hb: 77px` at 76 on 88; `54px` at 52 on 62; `38px` at 36 on 44; `34px` at 32 on 40) so every rule is one crisp pixel and every baseline sits on its top edge, within half a pixel. The times in the gutter are put on the same rules the same way: Atkinson's baseline in a line box of 1 falls at 0.834 em, so a time's box starts `0.834em` above the rule. The band does the same at 54 on 63 (`55px`), 40 on 48 (`41px`), 30 on 38 (`32px`) and 28 on 36 (`30px`). The empty slips' lines are on their rules by the same sum, with a measured nudge for each face.

## The memorable thing

**The appointment-book line.** A narrow gutter on the left that holds only a time, one accent margin rule beside it, and a hairline running across the page from the gutter for every entry, the way a paper day book is ruled.

It is one grammar, carried through the whole site:

1. **The hero.** The promise written on the book's lines, its baselines on the rules, with an empty ruled line above and below it so it reads as an entry on a page. In the gutter, **0 min** at its first line and **50 min** at its last, and a 3px accent bar on the margin rule between them: the booked stretch of the first appointment the promise describes. The bar's length is the promise's length.
2. **Where the fifty minutes go**, straight after the hero, because it is the hero's bar broken down. Elapsed minutes in the gutter — 0, 10, 35, 50 — a real sequence, so the numbers encode when each thing happens.
3. **The fees.** The duration in the gutter, the name on the line, the fee at the end of the same line, sharing one baseline.
4. **The two physios.** The days each one works in the gutter.
5. **The closing band.** The same entry reversed out of the deep teal: the duration in the gutter, the heading on the line.
6. **The footer hours.** The days in the gutter and the hours on the line.
7. **The margin rule itself** runs unbroken from the top of the hero to the end of the footer, through every section, the closing band included, and every section opens on a heavier 2px ink rule across the full width, the way a new day opens in the book.

**On a phone the gutter does not get squeezed; it moves.** Under 40em there is no room for a time column and a readable measure, so each time sits on its own rule above its entry: a short length of rule from the margin, the time, and the rule running on to the edge. It is the same rule with the time written into it. The hours, being short, keep the book's own row on a phone: the day against the margin and the time beside it. From 40em the time goes back to the gutter, right-aligned against the margin rule, and on the promise's lines it knocks the rule out either side of itself, which is also how it is on a phone.

**What the gutter may hold.** A time, a length of time, the days somebody is in, or when something happens ("Day before", "That evening"). On the second page's payment rows it holds the payer — health fund, Medicare, WorkSafe and TAC, DVA — the column a real practice's day book keeps for exactly that. Never an icon, never a number that counts nothing, never a category name for decoration. If a list has nothing that belongs in the gutter, leave the gutter empty rather than invent something.

Four things protect it:

- **The rules are information.** Each one is an entry. Do not add rules between paragraphs that are not entries.
- **The `h1` stays one clause of 30 to 50 characters**, so it sets on two lines at 1440 and three at 390. A four-line promise makes the booked bar longer than the thing it describes is long.
- **Only the hero carries the booked bar.** It means "this stretch of time is spent on you", and on the page it means the first appointment.
- **Nothing is rounded and nothing has a shadow.** The button is a rectangle; the slips are square. It is paper.

## Second page

Every page that is not the front page, `page/index.html` and `404.html` included, is built from three parts of the front page and one thing of its own.

**The title band.** `<section id="title" class="band">` is the first thing inside `main`. It is the hero's book at a smaller scale on the tint: the `h1` written on its own rules (54 on 63 at 1440, 30 on 38 at 390), the margin rule, a time in the gutter at its first line ("Day before" on the sample, because the page starts the day before the appointment), then one lead and the primary action. No booked bar: that is the front page's. No photo slot and no second column.

**The sections a second page may use**, keyed on the kit's ids and used at most once a page: `#how` for a sequence with a time in the gutter, beside a photo slot in a `.pair`; `#services` for the ruled list with a name, a figure on the line and a note; `#about` for a list of people with their days; `#cta` for the closing band. Two to four of them. `#hero`, the 0 to 50 minute bar and the 76px promise are the front page's. Every section opens on the 2px day rule, so neighbours are separated by the rule and the gap rather than by alternating grounds; the band is tint, the closing band deep teal, the footer mist.

**The nav.** Four items on every page, in the same order: Fees, First visit, Physios, Hours. The item for the page you are on carries `aria-current="page"` and is **booked**: the accent bar from the margin at the height of a label, the text in the accent at 700. The front page has no item of its own. The First visit item carries `data-sample-page` on all three pages. Deleting an optional section takes its nav item with it (`about` is Physios; `how` has none). The wordmark links home: `./` on the front page, `../` one folder down, `/` on the 404.

**The 404.** `404.html` at the root: `<title>` "Page not found · Linton Street Physiotherapy", `<meta name="robots" content="noindex">`, no refresh, the same top bar and footer. The band, with the `h1` on its rules and nothing in the gutter — an empty slot in the book — then one sentence with the link home, and the button and the number. All its links are root-relative.

**Adding a page.** Copy `page/index.html` to `site/<slug>/index.html`. Replace the `<title>`, the descriptions, the `h1`, the gutter time, the lead and every section; keep the head, the top bar and the footer byte for byte apart from the `href` and `aria-current` of the page's own nav item, and drop `data-sample-page` when the item is renamed. Copy `404.html` once, whether or not there is a second page. `styles.css` needs nothing added.

## Motion

None. Zero transition or animation declarations in the stylesheet, and the checker counts them. Nothing moves, fades or slides on load or on scroll; a hover is a change of colour and of underline weight, at once. This is a page somebody may open while in pain or anxious about an appointment, and a page that holds still is part of the design. There is therefore nothing for `prefers-reduced-motion` to turn off. If an owner adds a transition, it is the first one, it goes here, and it stays under three.

## Notes

- **Where it sits in the set**, measured with `node tools/check-set.mjs` against the other nine rather than claimed. Its section order (hero, how, services, about, cta), its headings and its empty-slot component — the figure itself as a ruled page, `figure(p+)` — are its own. Three overlaps remain and are stated rather than claimed away. **The accent** is 5.8 ΔE2000 from Ink's, under the set's floor of 8; the greener teals under **Tokens you may change** clear it. **The ground** is 3.3 ΔE2000 from Whistle's and 3.7 from Tempo's, under the floor of 4: in lightness all three are near-white, and what separates this one is that it is the only cool one, at hue 226 against Whistle's 91 and Tempo's 117, which ΔE2000 weighs lightly at a chroma of 1.2. **The `h1`-to-body ratio**, 4.22 at 1440, is within 20 per cent of Whistle's 4.60 and Ink's 3.74; with ten designs the band from 2.5 to 9.4 has no slot 20 per cent clear of every neighbour, so this one is placed by the job instead: big enough to read as a page heading on the book's lines, small enough to stay two lines on them.
- **No JavaScript.** The top bar is a wordmark, four nav items and a phone number. It wraps rather than hiding anything behind a menu: two rows on a phone, the wordmark and the number on the first and the four items on the second, which fit one line at 320.
- **Measured heights.** Front page: 3,742px at 1440, 3,614px at 390, 3,968px at 320 empty; 3,742 / 3,834 / 4,030 with a photograph in every slot, against the 4,500px phone ceiling. Second page: 2,980 / 2,980 / 3,191 empty, 2,980 / 3,026 / 3,191 filled. 404: 1,120 / 1,097 / 1,128. No sideways scroll on any page at 1440, 390 or 320. **The front page at 320 is the tightest number in the folder, 82px under the 90 per cent line the checker warns at**: add words to it and expect that warning first, and cut `how` if an owner needs the room (3,176px at 320).
- **The phone body is 16px and the desktop 18px.** Atkinson Hyperlegible's open shapes carry 16px further than most faces do; the lead holds at 17px and the gutter times at 14px bold at every width, because they are the numbers a patient acts on.
- **The fees are two things on one line on purpose.** The name and the fee share a baseline across the rule, like a booking and its charge; the note under them is held to 46ch so the measure stays inside 45 to 75 characters at 1440 while the fee sits at the far end of the line.
- **The margin rule is one element per section**, the `.leaf::before`, and the leaves touch, which is why each leaf pads only its top. The section immediately before the closing band pads its bottom as well, selected with `:has(+ .close)`, so deleting `about` moves that padding to `services` with no edit.
- **Forced-colours mode.** The ruled gradients are dropped in Windows high contrast, so the margin rule, the booked bar and the rules beside phone times are drawn in `CanvasText`, the slips get a border, and the current nav item gets a real left border instead of an inset shadow.
- **The focus ring is `--ink`**, 2px, offset 3px, which sits on the mist or the tint at 12.84 or better; inside the closing band it is `--deep-ink` at 9.78.
- **Accessible structure.** The fees, the sequence and the physios are lists, the sequence an `<ol>`; the hours are a `<dl>` with a `<dt>` per day; each phone number is a `tel:` link with the country code; the email carries `?subject=`; the address has a map link. No `sms:` link.
- **`favicon.svg`** is the hero at 32px: a teal square with three mist rules, the margin rule and the booked bar on it. Replace both hex values with the new accent and the mist, and the `<title>` and `aria-label` with the business name.
- Shipped sizes: `index.html` 8.6 KB, `page/index.html` 7.2 KB, `404.html` 3.2 KB, `styles.css` 20.4 KB, `literata-subset.woff2` 26.3 KB, `atkinsonhyperlegible-subset.woff2` 22.3 KB, `favicon.svg` 447 bytes. `node tools/check.mjs --design templates/daybook` prints SITE READY with no warnings.
