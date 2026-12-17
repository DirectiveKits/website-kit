# tempo

The timetable page. Built for a business whose whole offer is a time and a day — gyms, boxing and martial arts, run clubs, dance schools, swim squads — and drawn around the one question a visitor actually has: *when can I turn up?* The week is not a detail near the bottom of the page. It is the page. Sample business inside: **Southpaw Boxing**, a fictional beginner boxing gym in Wollongong, New South Wales. Ships in the no-photo state and is finished that way.

Three pages ship in the folder: the front page in `index.html`, a sample second page at `page/index.html` (what it costs), and `404.html` at the root for every address that is not a page. All three share one `styles.css`, one top bar and one footer. **## Second page** says what the band is, which sections a second page may use, how the nav marks the page you are on, and what to copy when a page is added.

Six sections, not eight: the hero and the week, the first-timer's worry, the first forty-five minutes, what we run, Marco and two regulars, and the last word. There is no separate proof section, because two people saying why they stayed belongs beside the man they stayed for; it was its own band in the previous version and that band was a heading, two quotes and 250px of scroll. The footer is the seventh block and is not a section: it is the timetable again, quietly, with the address and the number.

**Everything on this page is in sentence case except the day names.** That is the whole hierarchy. The previous version set eight headings in capitals and the timetable had to shout over its own page to be heard.

The number is a `tel:` link everywhere it appears — top bar, buttons, footer, and beside each `sms:` link underneath the buttons. This gym really does book by text, but an `sms:` link does nothing on a laptop, and half the people reading a gym timetable are at a desk.

## Replace these

Every sample detail, with the length of the sample so a replacement lands in the same shape. Counts are characters, spaces included, measured from the markup; the page holds anything inside the range and starts to look different outside it. After filling, search `site/` for each sample and expect no hits outside comments, except a value that is truly theirs (step 2 of `templates/README.md`); grep `Southpaw`, `Marco` and `southpawboxing` last, because they appear in the most places.

| Slot | Sample | Count | Works between | Where |
|---|---|---|---|---|
| Business name | Southpaw Boxing | 15 | 8–26 | `<title>`, Open Graph title, top bar, copyright, `favicon.svg` |
| `<title>` | Southpaw Boxing: beginner classes, Wollongong | 45 | 36–58 | head |
| Meta description | Beginner boxing in Wollongong. Classes 6am… | 144 | 70–150 | head, and the same string as Open Graph |
| Top bar link | Call 0400 000 007 | 17 | 10–22 | top bar, a `tel:` link. Set `nowrap`, so a longer label pushes the bar wider instead of breaking the number |
| `h1`, the promise | It takes longer to learn to stand than to hit. | 46 | 28–48 | hero. Three lines at 1440 in a 16ch column, two at 390 where the column is the page; the measure is capped, not the wrap, so a shorter promise simply sets tighter |
| Hero lead | You skip, you shadow box, you hit a bag and you go to work. | 120 | 90–150 | hero |
| Hero button | Call 0400 000 007 | 17 | 8–22 | hero, a `tel:` link |
| Second action line | He is on the pads a lot: | 57, 55 | 30–58 | three (hero, closing band, second-page closing band), each pairing a `tel:` link beside the `sms:` link. Keep each under 60 characters or it becomes a paragraph the measure test judges |
| Timetable caption | Beginner class, every weekday | 29 | 16–40 | above the first rule |
| Day name | Mon | 3 | 3–9 | five rows. Three letters is the design, not a constraint: `Monday` to `Friday` were rendered at 1440, 390 and 320 and hold on one line at all three, with no overflow and no change in page height. What full names cost is the shape — the day column grows from about 203px to 352px at 1440 — and what they buy is a fuller field. Your call |
| Class time | 6am | 3 | 3–8 | ten cells, two a row. A row may carry one time or two |
| The statement | Everyone here walked in for the first time once. | 48 | 34–56 | problem |
| Problem lead | Plenty of people who want to learn to box… | 145 | 100–160 | problem |
| The aside | Turn up in whatever you own, at whatever fitness… | 190 | 140–200 | problem, the quiet third voice under the lead |
| Fact name | Ring, Bags, In a class, Coaches on the floor | 4–20 | 3–22 | four rows of the stand-in, only visible while the photo slot is empty |
| Fact figure | 10–14 | 1–5 | 1–6 | four, right-aligned on a shared edge |
| Picture caption | The room on Keira Street, rear of 118. | 38 | 20–48 | two, one a slot. True in both the empty and the filled state |
| Steps heading | Your first forty-five minutes | 29 | 18–38 | how |
| Step | Ring or text Marco with the day you want… | 98, 86, 99, 59 | 55–110 | four. The lengths differ on purpose: four sentences of the same length read as invented |
| Services heading | Classes, pads and sparring | 26 | 18–38 | services |
| Service name | Beginner boxing | 15–28 | 8–30 | three `h3` |
| Service note | Forty-five minutes: skipping, shadow boxing… | 113, 109, 102 | 80–130 | three. Three different sentence shapes: a colon list, a narrative, a dash |
| About heading | Marco, and two people who kept coming | 37 | 22–44 | about |
| Owner's name | Marco Reyes; Marco | 11 | — | about, nameplate, steps, services, quotes, email |
| Nameplate line | Coach and owner. Twelve years on this floor. | 44 | 24–56 | the about stand-in, only visible while the portrait slot is empty |
| About paragraph | Marco Reyes boxed as an amateur out of this town… | 179, 183 | 120–200 | two |
| Quote | I walked past this place for two years… | 112, 92 | 60–130 | two, recorded permission only. Different lengths on purpose |
| Quote name | Aimee started in March. | 23, 25 | 8–30 | two. Whole sentences, not `Firstname, qualifier`, which six of the nine designs in the library were using |
| Closing promise | First one is free. Ring Marco tonight. | 38 | 26–46 | cta |
| Closing lead | Tell him which day suits and whether 6am… | 121 | 80–150 | cta |
| Closing button | Call 0400 000 007 | 17 | 8–22 | cta, a `tel:` link, with its own second action line at 44 |
| Footer heading | Where the room is, and when | 27 | 16–38 | footer |
| Map link | Rear of 118 Keira Street, Wollongong, on a map | 46 | 28–58 | footer. The words are the address; the link is a maps search |
| Hours caption | When the roller door is up | 26 | 14–30 | footer table |
| Hours day | Mon–Fri | 3–7 | 3–9 | three rows |
| Footer note | Doors open fifteen minutes before each class… | 80 | 40–110 | footer |
| Nav item | Classes | 6–13 | 4–14 | four on every page, in the same order. Short enough to sit on one line at 320 |
| Page `<title>` | Prices and passes | 35 | 30–58 | the second page's head, with the business name after a pipe |
| Page meta description | What boxing costs at Southpaw in Wollongong… | 148 | 70–150 | the second page's head, and the same idea shorter as Open Graph |
| Band `h1` | Nothing to sign. Eighteen dollars a class. | 42 | 24–52 | the second page's title band. Two clauses, the house cadence; the front page's single clause is the exception, not this |
| Band lead | Casual, a ten-class pass or a month, and the first session… | 104 | 60–130 | the second page's band, one sentence |
| Band row name | First class | 11 | 6–28 | the ruled row at the foot of the band, one on each page that is not the front |
| Band row value | Free | 4 | 2–12 | the same row, right edge. `nowrap`, like every other figure on the page |
| Price list heading | Every price, in one list | 24 | 16–38 | the second page's `services` |
| Price name | Your first class | 9–24 | 8–30 | five `h3` on the second page |
| Price note | Any beginner class, morning or evening… | 74–104 | 55–120 | five |
| Price figure | $18 | 3–5 | 2–8 | five, right-aligned on a shared edge, the way the class times are |
| Second-page statement | There is nothing to sign and nothing to cancel. | 47 | 34–56 | the second page's `problem` |
| Second-page lead | No contract, no joining fee and no minimum term… | 121 | 90–150 | the same |
| Second-page aside | If you stop coming, you stop paying… | 189 | 140–200 | the same |
| Includes name | Wraps and gloves | 11–20 | 3–22 | four rows of the second page's stand-in, visible only while its slot is empty |
| Includes figure | Lent | 2–5 | 1–6 | four, right-aligned |
| Second-page closing | Come once and decide afterwards. | 32 | 26–46 | the second page's `cta` |
| 404 `<title>` | Page not found · Southpaw Boxing | 32 | 20–48 | `404.html` only |
| 404 `h1` | That page has gone. The 6am has not. | 36 | 26–52 | the 404's band. Two clauses: what happened, then the thing that has not changed |
| 404 sentence | Whatever you were looking for, the beginner class… | 196 | 110–230 | the 404, carrying the link home inside it |
| 404 row | Beginners, every weekday | 24 | 6–28 | the 404's ruled row, holding the one fact a lost visitor came for |

Sample values to swap, in full: `Southpaw Boxing` and `Southpaw`; `Marco Reyes` and `Marco`; `Aimee, six months`; `Dan, two years`; `0400 000 007`, `tel:+61400000007`, and `sms:+61400000007` across the header, buttons, action lines, and footer; `marco@southpawboxing.example` with its `?subject=`; `instagram.com/southpawgym`; the Google Maps link, which searches `118+Keira+Street+Wollongong+NSW+2500`; `Wollongong`, `Keira Street`, `rear of 118`; `2026`.

Claims that go or get replaced, never adapted: both quotes, the free first session, "there is nothing to sign", "no contract, no joining fee", the twelve years of coaching, the borrowed wraps and gloves, "nobody hits you", the two coaches on the floor, and every time in the timetable and the hours table. Each one is a promise somebody can be held to, and the timetable is the promise this design exists to make.

Curly quotes and apostrophes are used throughout (`&rsquo;`, `&ndash;`, `&mdash;`) and the font subset carries them. Type them, do not go back to straight ones.

**The h1 is one clause on purpose.** Decision 30 asks for two-part declarative headlines and five of the nine designs in the library open with one, which means half the set speaks in the same rhythm. This page breaks it: the headline is a single sentence, because the yellow field directly beneath it is the second half, and a promise in two beats over a timetable in two columns is one beat too many. The closing promise keeps the house cadence and is the only heading here that does. If you replace the `h1`, keep it to one clause or the field stops being the answer to it.

## Optional sections

`how` and `about` both carry `data-optional`, and nothing else does (step 3 of `templates/README.md`). `hero`, `problem`, `services` and `cta` stay, and so does the footer: they are the week, the reason to come, the offer and the number.

Delete either, or both, and the page still holds. Nothing is positioned against the section above it, no rule is drawn from one section into the next, and the background order still alternates, because the two that can go are the ink band and one of the two tint bands. All three combinations were built and re-checked rather than reasoned about: without `how` it is five sections and 3,457px at 390, without `about` five sections and 3,400px, and cut to the bone — hero, problem, services, cta, footer — four sections and 2,732px at 390, 2,939px at 320. `node tools/check.mjs --design` says SITE READY on all three.

**Deleting `about` deletes the proof.** Folding the two quotes into `about` is what brought this page to six sections, and it means a brief that skips the owner story silently takes both testimonials with it and leaves the page with nothing anybody said. If `about` goes, move the two `.row` blocks out of it first: they drop straight into `services` under the last service row, or above the closing band, and they need no CSS of their own in either place because they are the same ruled row the service list is built from.

The four steps in `how` are the only numbered thing on the page, because they are the only sequence. No numerals anywhere else.

## Photo slots

Two, both shipping empty (`is-empty`, no `<img>`); fill per step 5 of `templates/README.md`. **The frame is the constant here, not the picture.** Each slot is a block with a 5px ink rule top and bottom — the timetable's own rule weight — and a caption under a hairline inside it. While the slot is empty the frame holds something true. When a photograph arrives it takes the frame, the stand-in hides itself, and the caption stays.

| Slot | `data-photo` | Aspect | Where | Empty | Filled |
|---|---|---|---|---|---|
| The room | `gym` | 3:2 | beside the first-timer's worry | the frame holds a four-row table of what is in the room: ring, bags, class size, coaches. Real information in the page's own ruled grammar, not a grey rectangle | `aspect-ratio: 3 / 2`, `object-fit: cover`, so a photo of the wrong shape is cropped and never stretched |
| Marco | `portrait` | 4:5 | beside the about paragraphs | the frame holds a nameplate: his name in the display face and one line saying what he does | `aspect-ratio: 4 / 5`, `object-fit: cover` |
| The floor | `floor` | 3:2 | the second page, beside "nothing to sign" | the frame holds a four-row table of what every class includes: gear, coaches, joining fee, minimum term. The same ruled grammar as the room table on the front page, saying something the second page is about | `aspect-ratio: 3 / 2`, `object-fit: cover`, and the same frame and caption |

`404.html` has no photo slot at all, which is why it looks finished once rather than twice: there is no filled state to test.

With a photograph in, the frame keeps `padding-block-start` so its 5px top rule sits on the page ground rather than on the image: against a dark photograph a rule drawn hard against the picture disappears into it, and then "the frame is the constant" is true in the markup and not on the screen.

The two quotes sit **inside** the about text column, under the paragraphs, not in a band below the pair. That is what keeps the text column as tall as a filled 4:5 portrait beside it: measured with a photograph in both slots at 1440, the about text column is 598px against the figure's 603px. Before the quotes moved, it was 209px against 587px and the section shipped a 378px hole in its bottom left that only appeared once an owner added the picture.

Below 46em the empty frame goes (`display: none`) and comes back the moment there is a second column beside the text. That is a deliberate exception, and the number is the reason: on a phone there is no column to strand, the text already spans the page, and two empty frames cost about 440px of a 4,500px budget for information the reader did not ask for. A real photograph shows at every width.

No type sits over either photograph at any width, so neither needs a scrim. Keep it that way: if you move a heading onto a picture, put a scrim under it that holds 4.5:1 and re-run the checker, which measures the pixels actually painted behind the words.

## Images

What a picture has to be to sit in this design, and three words to hand to a photo search or an image tool. The mood words describe the picture, never the business.

| Slot | Ratio | Crop to | What the CSS does |
|---|---|---|---|
| `gym` | 3:2, and 12:5 below 46em | 3:2 landscape, the room itself — bags, ropes, the floor — with the far wall in it so a visitor can see how big it is, and nothing that matters in the top or bottom quarter, because a phone cuts it to a band. Not a close-up of gloves | the figure is framed top and bottom by a 5px ink rule; the image is `object-fit: cover` at 100% width, so the wrong shape is cropped, never squashed. Below 46em the ratio becomes `12 / 5` and the browser re-cuts the same file |
| `portrait` | 4:5, and 1:1 below 46em | 4:5 upright, one person, head and shoulders to mid-chest, looking at the camera, taken at their eye height, with room around the head so a square crop does not take the top of it | `aspect-ratio: 4 / 5`, `object-fit: cover`, the same frame and caption; `1 / 1` below 46em |
| `floor` | 3:2, and 12:5 below 46em | 3:2 landscape of the floor rather than the room: bags, wraps, a water bottle, the things a price buys. Nothing important in the top or bottom quarter, because a phone cuts it to a band | the same frame, the same `object-fit: cover`, the same re-cut below 46em |

**Mood:** early, sweaty, ordinary.

Shoot it at 6am with whoever turned up. Nobody in the frame has to be good at boxing and nobody should be posing; a wide shot of an empty room on a grey morning is still better than a stock gym, because a visitor is trying to work out whether this is the sort of place they could walk into. What not to send: anything taken at a competition, anything with a logo on the wall that is not yours, and anything cropped so tight that the room is gone.

**What photographs cost on a phone, measured.** These are the numbers, and they are why the two optional sections exist.

| State | 390 | 320 |
|---|---|---|
| Shipped, no photograph | 4,125px | 4,451px |
| The room only | 4,375px | 4,673px |
| Marco only | 4,579px | 4,839px |
| Both | 4,829px | 5,061px |
| **Both, with `how` deleted** | **4,161px** | **4,369px** |

The ceiling the checker applies is 4,500px at both widths, and it applies it to the state the folder ships in, which passes. Everything below the first row is the owner's page, and only the last row is inside the ceiling at both widths. So: **two photographs and six sections do not fit on a phone.** Add both pictures and delete `how`, or keep all six and add one picture and accept 4,674px at 320. Whichever you choose, re-run `node tools/check.mjs --design` on the filled page rather than on this folder, because the ceiling is real: it is the point at which a phone reader stops scrolling.

## Social card

The picture that appears when somebody sends the link, 1200 by 630, drawn by `node tools/social-card.mjs` from the tokens below and the words already on the page. It uses no photograph: type on this design's own colours.

- Ground: bg
- Device: bar

Chalk, `#eff0ea`, deliberately not cream, with the `--accent` yellow as the bar along the top edge. On the page the yellow is a field colour, painted behind the week and behind the closing band, and on the card that band is the one strip of it. The name and the promise set in Big Shoulders Display, the ultra-condensed face that is what lets a promise this long fit a card at all, and the foot carries the words on the button, "Call 0400 000 007", in the yellow. The week itself does not come with it: the timetable is what the link is for.

A real photograph of the room beats it: bags and ropes with the far wall in it, cropped to 1200 by 630. `build`'s image step says how to use one instead. The card is what ships until there is one.

`apple-touch-icon.png` is drawn in the same run, 180 by 180, from `favicon.svg`: the icon iOS puts on the home screen, where without it the phone saves a picture of the page instead. Redraw it whenever the favicon changes.

## Tokens you may change

At the top of `styles.css`. Floors are the contract's: 4.5:1 text, 3:1 buttons and focus rings. Shipped ratios in brackets, measured rather than guessed; re-run `node tools/check.mjs` after any change, because it reads the colour actually painted behind every line.

| Token | Sample | Change | Floor |
|---|---|---|---|
| `--accent` | `#ffdd00` | yes, from the logo or the brief, but keep it a field colour, not a type colour: it is painted behind the week and behind the closing band and nowhere else | 4.5:1 against `--accent-ink` (13.85). It never carries small type on a pale ground |
| `--accent-ink` | `#12130f` | with `--accent`; it is the type sitting on the field | as above |
| `--ink` | `#12130f` | yes, if the logo's dark is different; it is the type, the rules, the dark band and the button | 4.5:1 against `--bg` (16.28) and `--tint` (16.44) |
| `--bg` | `#eff0ea` | carefully. Chalk, not cream: cream with a warm accent is the look this design exists to avoid | as above |
| `--muted` | `#4d514a` | only if you know why; the second voice on chalk and on tint | 4.5:1 on `--bg` (7.07) and on `--tint` (7.14) |
| `--pale` | `#b6bab0` | only if you know why; the second voice inside the ink bands | 4.5:1 on `--ink` (9.45) |
| `--tint` | `#f6f1d9` | yes; a pale wash of the accent, and it carries two whole bands | `--ink` and `--muted` 4.5:1 on it |
| `--rule` | `#12130f` | rarely. It is every rule on the page and it is the same ink as the type on purpose | none, it never carries words |
| `--rule-weight` | `5px` | rarely. It is the timetable, the service list and the picture frames; one line thickness holds the page together. The hairlines inside the tables are 2px, and the footer's are 3px in `--pale`, so nothing but the main rules reads as a main rule | none |

Yellow carries one meaning on this page: *this is when*. The week field and the closing band, and nothing else. Give it to a heading or a rule as well and the timetable stops being the loudest thing on the page.

Backgrounds go chalk, tint, ink, chalk, tint, accent, ink. No two neighbours share a ground. If you delete both optional sections it becomes chalk, tint, chalk, accent, ink, which also holds.

Leave the type and the spacing scales. `--t-day` is the page.

## Type

Two families that agree about nothing, which is the point.

**Display: Big Shoulders Display**, an ultra-condensed industrial grotesque by Patric King (XOtype), under the SIL Open Font License 1.1 (`bigshoulders-OFL.txt` in this folder, which stays with the font wherever it goes). It is self-hosted and subset: `bigshoulders-subset.woff2`, **21,924 bytes** against a 40 KB ceiling, **with the weight axis kept from 500 to 800**.

**What the subset carries, and what it does not.** 216 glyphs: all of A–Z, a–z, 0–9, the full ASCII punctuation set, the whole of Latin-1 (so `é è ê à â ü ö ç ñ å ø æ` and their capitals, `£ € ¥ § ° « »`), the curly quotes, both dashes, the ellipsis, `© ® ™`, and the Œ, Š, Ž pairs. A first cut of this file held Latin basic only and dropped twenty-six characters that a real Australian business name can contain; that was found by probing the file character by character, not by reading the subset command. What still falls back is everything outside Latin-1 and that short extension — Greek, Cyrillic, Vietnamese, the Polish and Czech accents, `₹`, `→`. One of those in a business name falls back **mid-word in the wordmark and in every heading**, which looks like a bug rather than a choice, so either re-subset the font with the character in it or pick a different word. One file, three working weights: 800 for the day names, the promises and the section headings, 600 for the times and the service names, and the plain text face for everything a reader actually reads at length. That is the thing this page has that a single-weight display face cannot give it. The stack falls back to Arial Narrow, Liberation Sans Narrow, Roboto Condensed and Impact, so a browser that refuses the file still gets something condensed — **and that fallback is the reason the file is here**: Arial Narrow does not exist on iOS, and the previous version of this page relied on it, so the week rendered wide on every iPhone that opened it. If you type a character outside the subset it falls back mid-word and looks it: re-subset the font or avoid it.

**Body: Verdana**, with Tahoma, DejaVu Sans and Geneva behind it. It is on Windows and on macOS, so the page renders the same on both, which almost nothing in this library can say. It was chosen for disagreement: Verdana is the widest, roundest, plainest text face available, and beside an ultra-condensed display it reads as a different species at a glance, which is the test a layperson applies. It is also the one text face in the library nobody else uses — eight designs render Segoe UI and four render Arial.

The scale, measured from the rendered page:

| | 1440 | 390 | 320 |
|---|---|---|---|
| day name | **128px** | **52px** | **52px** |
| `h1` | 48px | 30px | 30px |
| band `h1`, second page and 404 | 38px | 26px | 26px |
| `h2` statement, closing | 36px | 23px | 23px |
| `h2` section heading | 30px, 800 | 21px, 800 | 21px, 800 |
| `h3` service name | 23px, 600 | 18px, 600 | 18px, 600 |
| lead | 19px | 17px | 17px |
| body | 16px | 16px | 16px |
| small | 14px | 14px | 14px |

**The 390 column is a decision, not what the clamps happened to produce.** Every
`clamp()` floor in `styles.css` is the number in that column, picked as a whole
pixel, and the ceiling is the 1440 number; nothing in between is left to chance
but the rate of change. Three things were chosen for the phone and are the
reason the column does not look like a scaled-down 1440:

1. **The day name does not shrink as far as everything else.** It is 52px
   against a 16px body, a ratio of **3.25:1**, where the headline is 30px and
   **1.875:1**. The week is still the display type at 390, which is the whole
   argument of the design; a phone is where a customer actually checks whether
   there is a 6am class.
2. **The headline steps down harder than the body.** 48px to 30px is a 37 per
   cent cut where the body does not move at all. Across nine designs in this
   library six phone ratios land between 2.00 and 2.53 because nobody set them;
   1.875 is below all of them on purpose, so the `h1` reads as a sentence on a
   phone rather than as a banner competing with the yellow field under it.
3. **The lead and the body converge, at 17px and 16px.** A 284px column at 320
   cannot carry a 19px lead without dropping to five words a line, so the lead
   gives up its size and keeps only its line height. Everything below the
   headline is deliberately flat on a phone: 23, 21, 18, 17, 16, 14, seven steps
   inside 9px, because on a 284px column hierarchy comes from the rules and the
   grounds, not from type size.

The section heading and the service name were the same size, the same weight, the same face and the same colour until a cold review pointed out that `services` then reads as four items in one list with the heading as the first of them. The heading has its own step now and the service name dropped to 600. Quiet is not the same as level.

Read the first two rows together, because they are the argument. **The day name over body is 8:1 and the `h1` over body is 3:1.** Sixteen of the nineteen designs audited on 12 September sat between 3.8 and 4.9, and the rebuilt `bold-trade` sits at 5.9. This page is deliberately outside that band at both ends: the biggest type on it is data, and the headline is small enough that the week is never in a fight with it. If you raise the `h1`, you take the design apart.

## The memorable thing

**The timetable, and the rule that draws it.** Five days, ten times, day left and time right, separated by 5px ink rules running the full content width on a field of electric yellow. It is the biggest type on the page, it is real information, and it is the only thing on the page set in capitals. It appears three times:

1. **The week**, above the fold on a phone and immediately under it at 1440: the hero's whole visual, with no photograph involved.
2. **The service list and the quotes**, below the fold and structural: the same 5px rules, the same name-left, detail-right shape, at a quarter of the voice. Delete the rules and those sections have no layout, only paragraphs.
3. **The hours**, at the foot of the page: the same table, day left and time right, 3px rules in `--pale` on the ink field. The close of the page answers the top of it.

The picture frames are the same rule at the same weight, which is what makes an empty slot look like part of the page rather than a hole in it.

**On a page that is not the front page it appears once, at one row.** The title band is the yellow field shrunk to a single ruled row: a name on the left, a value on the right, between two 5px ink rules the full width of the content, under the page's promise and its button. One row, never five, because the week is the front page's and a second page that reprinted it would be a second hero. The 404 carries the same row and puts the one fact a lost visitor actually came for in it — `Beginners, every weekday · 6am · 6pm` — so even the error page answers the question the site exists to answer. The price list below the band is the third appearance, structural: the same 5px rules, the name left and the figure right where the class time sits.

Counted rather than claimed: at 1440 the page paints **30 border-sides at 5px ink**, 4 at 5px chalk (the steps, reversed out of the dark band), 9 at 3px pale (the footer hours), 11 at 2px ink (hairlines inside the tables and under the picture captions) and 8 at 3px ink (the two button keylines). That is a lot of rules for a page that warns against a device becoming an eyebrow, and the only thing that makes it legitimate is that **every one of them separates two real things** — a day from the next day, a service from the next service, a picture from its caption. The test to apply before adding one is not "how many are there" but "what does this one divide". If the answer is "nothing, it sits under a heading", do not draw it.

The quotes used to be set in the display face and are not any more: an ultra-condensed face packs about 0.32em a character, so the two testimonials rendered at 80 and 78 characters a line at 1440 while a formula-based checker reported 52. Prose belongs in the text face. The display face is for the week, the promises and the labels.

## Second page

Every page that is not the front page, the sample `page/index.html` and `404.html` included, is built from three parts of the front page and one thing of its own.

**The title band.** `<section id="title">` is the first thing inside `main`, where the front page has the hero and the week, and it is the only place the week appears on a second page. It is the yellow field at one row: inside `.wrap`, the `h1` in `.title__head`, one `.lead` sentence, the `.btn`, and then one `.band-row` between two 5px ink rules, name left and value right. The `h1` is `--t-band`, 38px at 1440 and 26px at 390 and 320, between the front page's 48/30 promise and its 30/21 section headings, so the front page keeps the biggest words on the site. Nothing else goes on the band: no five-row timetable, no photo slot, no second column. It is the accent, so the section under it must not be: open with the plain chalk band (`services`), the tint band (`problem` or `about`) or the ink band (`how`), never with `cta`.

**The sections a second page may use.** Section styles here are keyed on the kit's section ids, so a second page reuses a style by reusing the id, once per page: `#services` for a ruled list on chalk, with `rows--tariff` when the list has figures on it; `#problem` or `#about` for a `.pair` of text and a photo slot on the tint; `#how` for a numbered sequence on the ink band, **only when the thing really is a sequence**; `#cta` for the last word on the yellow field. Two to four of them, in an order that keeps two neighbours off the same ground. `#hero` and the week are the front page's only, and the sample second page shows the usual shape: band, prices, the thing people worry about, the last word. The sample carries no `data-optional`: a second page is copied whole and edited, never cut down.

**The nav.** The top bar carries the same four items on every page, in the same order, and the one for the page you are on carries `aria-current="page"` and is **ruled**: the label in the display face at 800 with a 5px ink line under it, no underline, `.topnav a[aria-current="page"]`. Not yellow, because yellow on this page means *this is when* and nothing else; not capitals, because the day names are the only capitals here. The front page has no item of its own, so nothing is ruled there. Deleting an optional section takes its nav item with it (`how` is "First class", `about` is "Marco"). Links are relative and resolved from the page's own folder: the front page writes `#services` and `page/`; the second page writes `../#services`, `./` for itself, `../styles.css` and `../favicon.svg`. The 404 is the one exception: it writes root-relative links only (`/styles.css`, `/favicon.svg`, `/#services`, `/page/`, `/` for home), because a host serves `404.html` at whatever depth the missing address had, so a relative link on it would resolve against `/classes/typo/` and land nowhere; the font needs nothing, because `styles.css` reaches it by its own relative `url()`. Below 46em the nav takes its own line under the wordmark and the four items fit on it at 320.

**The 404.** `404.html` at the folder root, `<title>` "Page not found · Southpaw Boxing", `<meta name="robots" content="noindex">`, no meta refresh, and the same top bar and footer as every other page. The band with `title--lost`, which only adds air at the foot of it: the two-part `h1`, one sentence carrying the link home inside it, the call button, and the ruled row holding the class times. Nothing else, and no photo slot, so both states are the same page.

**Adding a page.** Copy `page/index.html` to `site/<slug>/index.html` and rename nothing else: the links in it are already relative to a folder one level down. Then replace, in it, the `<title>`, the meta description, the Open Graph title and description, the `h1`, the lead, the band row and every section; keep the head, the top bar and the footer byte for byte apart from the `href` of the page's own nav item. Copy `404.html` to `site/404.html` once, whether or not there is a second page. On every page, the top bar gains the new item, and the checker compares the head, the top bar and the footer across pages and warns when they drift. `styles.css` needs nothing added: the band, the ruled current item, the price figure and every section a second page may use are already in it.

## Motion

Two transition declarations, and nothing that moves on its own.

1. `.topbar__link, .contact a` — background and colour over 110ms, linear, so a text link answers a pointer with the accent behind it.
2. `.btn` — background and colour over 110ms, linear, the same answer on the two buttons.
3. Under `prefers-reduced-motion: reduce`, both are switched off along with any animation.

Nothing on the yellow field animates, and that is a decision with a reason: a wipe or a fade on the week was tried and cut, because every tool that pauses animations to take a picture — the kit's own review included — captures it at the start and reports a hero with nothing in it. The biggest thing on the page renders whole, always.

No fade-in, no scroll animation, no hover lift, no sticky bar. Anything that moves on its own replaces one of these notes first, and stays inside three declarations, because the checker counts them.

## Notes

- **No JavaScript at all.** The layout, both photo states and the empty frames are CSS. There is nothing here to break in a browser nobody has tested.
- **No sticky call bar, on purpose.** The number is reachable in four places that cannot cover anything: the top bar at every width, the button in the first screen, the button at the end, and the footer. All four are `tel:`, all four clear 24 by 24px, and the two `sms:` links sit underneath the buttons as the second choice. If you swap that round because your business only books by text, leave at least one `tel:` above the fold: the checker warns on an `sms:` link with a phone link beside it and blocks on one without.
- **Three warnings the checker prints, and the answers.** *"4 nowrap rules"* are the top bar link, the class times, the fact figures and the footer times — four short labels that must not break, exactly the case the checker's own note calls safe; every sentence on the page is free to wrap. *"2 sms: links"* are the second action lines under the two buttons, and the warning exists to catch a page whose only action is `sms:`, which this was until a cold review found it; both buttons are `tel:` now. *"4,125px at 390, 4,451px at 320; with a photograph in every slot, 4,829px and 5,061px"* is inside the 4,500 ceiling in the state the folder ships in and over it the moment both slots are filled: the whole table of numbers, and the one-line answer, is under **Images**.
- **Line length, counted in the real face rather than from a formula.** Fifteen paragraphs, **47 to 61 characters** on their longest line at 1440, 36 to 49 at 390 and **31 to 39** at 320, measured by dividing the rendered line box by the average glyph width of the element's own computed font. That distinction matters here more than on any other page in the library: the checker used to assume 0.5em a character, which under-reports an ultra-condensed face by half, and it reported the two quotes at 52 characters while they rendered at 80. A page set partly in a condensed face cannot be measured with a constant. At 320 nothing reaches 45, because a 284px column cannot, and the floor the checker blocks on is 22.
- **The empty state.** Two frames that hold something true is the answer to the thing nobody in the library had solved: an empty photo slot that neither disappears and strands a column nor paints a grey rectangle. Two honest limits, both under **Photo slots**: below 46em the frame leaves, and a dark photograph needs the frame's top rule lifted off it, which is a `padding-block-start` and not a guess.

- **The yellow field is three-quarters empty at 1440, and that is the idea.** The day cell is 951px and "MON" fills about 203px of it. A second data column — the level, or who is coaching — would fill it, and so would full day names (see **Replace these**). Both are fine. What is not fine is putting anything decorative there: the emptiness is what makes a five-row table read as a poster.
- Section ids are the kit's own (`title`, `hero`, `problem`, `services`, `how`, `about`, `cta`, `contact`) so the build step and any top bar link resolve, even though the headings say something else entirely. `title` is the band every page that is not the front page opens with.
- **The other two pages, measured.** No sideways scroll on either at 1440, 390 or 320, empty or with a stand-in photograph in every slot. `page/index.html` is 2,655px at 1440, 2,835px at 390 and 3,022px at 320 empty, and 2,708 / 3,085 / 3,264 filled; `404.html` is 1,058 / 1,128 / 1,176 and has no slot to fill. On the band, read from the pixels actually painted behind the words at 1440 and 390: the `h1`, the lead and both halves of the ruled row are ink on the accent at **13.85:1**, the call button is chalk on ink at **16.28:1** and the button's own edge against the yellow field is 13.85:1, and the ruled current nav item is ink on chalk at **16.28:1**. Adding the nav cost the front page 37px at 320, which leaves it at 4,488px, inside the 4,500 ceiling and unchanged in every other measure.
- `LICENSE.md` in this folder points at the repository `LICENSE` and `NOTICE` and stays here; do not copy it into `site/`. `bigshoulders-OFL.txt` is the font's licence and **does** travel with the font into `site/`.
