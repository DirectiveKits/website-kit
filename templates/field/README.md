# field

The seasonal page. Built for a business whose answer to "what have you got?" changes every month, and whose selling point is saying so plainly. Florists, flower farms, farm gates, market gardens, growers, nurseries, produce boxes, cellar doors, oyster leases, orchards. Sample business inside: **Hollow Creek Flower Farm**, a fictional six-acre cut-flower farm on Hollow Creek Road, Margaret River, Western Australia. Ships in the no-photo state and is finished that way.

If a business has no real seasonal variation, this is the wrong design. The growing year is the page, and a year that says "everything, all year" says nothing.

Three pages ship in the folder: the front page in `index.html`, a sample second page at `page/index.html` (wedding flowers), and `404.html` at the root for every address that is not a page. All three share one `styles.css`, one top bar and one footer. **## Second page** says what the band is, which sections a second page may use, how the nav marks the page you are on, and what to copy when a page is added.

Six sections: the year, why fresh is different, what we sell, Saturday at the gate, the block, and the last word, then a footer that carries the hours. No separate proof section: one customer says one thing, at the end of the section about the block, because a flower farm with a wall of testimonials is a florist.

## Replace these

Every sample detail on the page, with the length of the sample so a replacement lands in the same shape. Counts are characters, spaces included, extracted from the markup by script rather than guessed; the page holds anything inside the range and starts to look different outside it. After filling, search `site/` for each sample and expect no hits outside comments, except a value that is truly theirs (step 2 of `templates/README.md`); grep `Hollow`, `Halloran` and `hollowcreekflowers` last.

| Slot | Sample | Count | Works between | Where |
|---|---|---|---|---|
| Business name | Hollow Creek Flower Farm | 24 | 10–32 | top bar, copyright, `favicon.svg` title and label |
| `<title>` / `og:title` | Hollow Creek Flower Farm, Margaret River | 40 | 30–58 | head |
| Meta / Open Graph description | Dahlias, ranunculus and native foliage grown at… | 138 | 70–150 | head, twice |
| `h1`, the promise | Everything was cut before breakfast. | 36 | 32–38 | hero. Set at 124px in a seven-month column, and tuned so its longest line lands 11.7px off the seventh month line; past 38 it takes a fourth line and opens a hole beside it, under 32 it takes two and stops reaching the line |
| Nav item | Flowers | 7–10 | 4–12 | four on every page, in the same order. Short enough to sit on one line at 320 |
| Page `<title>` | Wedding flowers | 43 | 30–58 | the second page's head, with the business name after a pipe |
| Page meta description | Wedding and event flowers grown at Hollow Creek… | 146 | 70–150 | the second page's head, and the same idea shorter as Open Graph |
| Band `h1` | Tell us the date. We will plant for it. | 39 | 24–52 | the second page's title band, set at 56px in a seven-month column |
| Band lead | Bouquets, table flowers or buckets of stems… | 118 | 70–140 | the second page's band, one sentence |
| Band button | Ask about your date | 19 | 8–24 | the second page's band and its closing section, a `mailto:` |
| Band bar label | Weddings and events | 19 | 6–32 | the one span on the band, with its month range after it |
| Second-page heading | Four ways to take flowers off this farm | 39 | 18–44 | the second page's `services` |
| Second-page offer | Bouquets and buttonholes | 13–24 | 8–30 | four `h3` |
| Second-page offer note | The bridal bouquet, bridesmaids to match… | 99–118 | 60–130 | four |
| Second-page steps heading | How a wedding runs here | 23 | 18–38 | the second page's `how`, on the dark field |
| Second-page step | A season out, tell us the date… | 118–137 | 60–150 | three, and three is the grid: a fourth is not placed |
| Second-page limits heading | What the paddock will and will not do | 37 | 18–44 | the second page's `about` |
| Second-page quote | We picked the colours off what was in the beds… | 116 | 60–130 | one, recorded permission only |
| Second-page quote name | Priya was married at Witchcliffe in March 2025. | 47 | 8–56 | a sentence about a person, not a tag |
| Second-page closing | March books out first. | 22 | 16–32 | the second page's `cta` |
| 404 `<title>` | Page not found · Hollow Creek Flower Farm | 41 | 20–56 | `404.html` only |
| 404 `h1` | Nothing is growing at that address. | 35 | 26–52 | the 404's band |
| 404 sentence | That page has been moved or was never here… | 178 | 110–230 | the 404, carrying the link home inside it |
| 404 bar label | Saturday mornings, 8 to 11 | 26 | 6–32 | the 404's one span, holding the fact a lost visitor came for |
| Hero lead | We grow about forty kinds on a creek block outside… | 114 | 95–130 | hero, right of the seventh month |
| Button | Order this week&rsquo;s bunch | 23 | 12–28 | hero and the last word, the same words both times. The apostrophe is curly in the markup, so grep for it that way |
| Micro-copy under the button | Orders close Thursday night. | 28 | 16–40 | hero. One line, and the only qualifier on an action |
| Strip label | The growing year, August to July. Warm months are the full ones. | 64 | 40–80 | hero, above the band. It is the key to the twelve colours as well as the title of the chart, and it labels both the band and the bars through `aria-labelledby` |
| Season name | Ranunculus and anemones; Dahlias; Native foliage; Weekly bunches; Farm gate and pick-your-own | 7–27 | 5–30 | five, one per bar |
| Season months | August to October; all year; seven to fourteen days | 8–22 | 4–24 | seven, `nowrap`, so keep them short |
| Strip note | Weather moves these by a fortnight either way… | 98 | 70–120 | hero, under the bars, four months wide |
| Statement | A cold room hides how old a flower is. | 38 | 28–52 | the second section |
| Statement, closing | The gate is open on Saturday. | 29 | 20–40 | the last word |
| Section heading | Bunches, weddings, and a gate on Saturday; Saturday morning at the gate; Six acres on Hollow Creek Road; Hollow Creek Road, and when the gate is open | 28–44 | 20–46 | four `h2` |
| Body paragraph | A supermarket bunch was cut a week or two ago… | 97, 113, 116, 118, 138, 157 | 80–170 | six, three in each of the two text columns |
| Chart label | How old the stems are | 21 | 14–30 | the freshness chart |
| Chart bar name | Cut at Hollow Creek; A supermarket bunch | 19 | 10–24 | two |
| Chart ends | Cut today / A fortnight ago | 9 and 15 | 6–18 | one pair, and they name the scale |
| Frame table caption | A Saturday, hour by hour; What the six acres are doing | 24 and 28 | 16–44 | two, one per photo frame |
| Frame table row | Bunched and wrapped / 7.15am | 3–19 and 6–11 | 3–22 and 4–24 | six rows across the two frames |
| Photo caption | Saturday, before six.; Jess and Ari, at the shed. | 21 and 26 | 14–34 | two, under a hairline inside the frame |
| Service name | Weekly bunches | 14–25 | 8–28 | four `h3` |
| Service note | Whatever is best that week, wrapped in paper… | 72, 92, 101, 126 | 60–130 | four. Four different lengths on purpose: four notes of the same length read as a form |
| Step | Come down Hollow Creek Road between 8am and 11am… | 98, 121, 123 | 80–140 | three, and they are the only numbered thing on the page |
| Quote | I had a bunch every week through summer and not… | 114 | 70–150 | one, recorded permission only |
| Quote name | Nadia has driven over from Cowaramup most Saturdays since 2023. | 63 | 40–75 | one, and it is a sentence rather than a name-and-qualifier tag; see Type for why |
| Closing lead | Hollow Creek Road, 8am to 11am, October to April… | 107 | 80–130 | the last word |
| Hours caption | When you can get flowers | 24 | 14–32 | footer table |
| Hours row | Gate, Oct to Apr / Saturday, 8 to 11am | 13–16 and 6–19 | 8–20 and 4–24 | four rows, and the left column is short on purpose so the row holds at 320px |
| Footer note | We sell around Margaret River, Cowaramup and… | 98 | 60–110 | footer |

Sample values to swap, in full: `Hollow Creek Flower Farm`; `Hollow Creek Road`; `Hollow Creek` on its own, in the description and in the freshness chart; `Margaret River`, `Cowaramup`, `Witchcliffe`, `WA 6285`, `Perth hills`; `Jess`, `Ari`; `Nadia`; `0400 000 009` shown twice and `tel:+61400000009` linked twice; `hello@hollowcreekflowers.example`, once as text and once in a `mailto:` carrying `?subject=Flowers%20from%20Hollow%20Creek`; `https://hollowcreekflowers.example/order` twice; `https://instagram.com/hollowcreekflowers`; the Google Maps link, which searches `Hollow+Creek+Road+Margaret+River+WA+6285`; `2026`.

Claims that go or get replaced, never adapted, because each is a promise somebody can be held to: the quote; `$35`, `$30 on a standing order`, `$25 a jar`; `5.40am`, `7.15am`, `8.00am`; `8am to 11am`, `October to April`, `7am to 7pm`, `Orders close Thursday night`; `Everything was cut before breakfast`; `about forty kinds`; `most of what we pick goes out the same day`; `We put nothing on them`; `Three acres`, `Two acres`, `One acre`; and the five seasons in the strip, which are the whole point and must be the owner's real ones.

The twelve month colours and the twelve month labels are the year, not decoration. A business whose year starts in a different month relabels `Aug`…`Jul` and rotates `--m1`…`--m12` to match; the warm middle should land on its busiest months, because the strip label tells the visitor that is what warm means.

Curly quotes and apostrophes are used throughout (`&rsquo;`, `&copy;`) and the font subset carries them. Type them, do not go back to straight ones.

## Optional sections

`how` and `about` both carry `data-optional` in the markup (step 3 of `templates/README.md`). `hero`, `problem`, `services` and `cta` stay, and so does the footer: they are the year, the reason, the goods and the hours.

Proved, not asserted. All three cuts were made and re-checked with `node tools/check.mjs --design`:

| Cut | Sections | Verdict | Empty, 390 / 320 | Filled, 390 / 320 |
|---|---|---|---|---|
| nothing cut | 6 | SITE READY | 3,963 / 4,404 | 4,095 / 4,445 |
| `how` cut | 5 | SITE READY | 3,562 / 3,940 | 3,693 / 3,981 |
| `about` cut | 5 | SITE READY | 3,221 / 3,572 | 3,234 / 3,550 |
| both cut | 4 | SITE READY | 2,820 / 3,109 | 2,833 / 3,086 |

The three cuts are checked on `index.html` and `styles.css` alone, because this README describes the design as it ships and the checker rightly compares the two: leave it in a folder whose sections have been deleted and it blocks on claims the markup no longer bears out. In a real build that never arises, because only the page, the stylesheet and the font are copied into `site/` and the README stays behind in `templates/`.

Nothing is positioned against the section above it, and no background sits next to itself after any of the three cuts. Two things a cut costs, which the page cannot tell you itself:

- **Cutting `about`** takes the second photo slot and the customer's quote with it, which is why the frame in `problem` is the one that has to carry the business.
- **Cutting `how` takes the dark field.** It is the only ink-grounded section in the body, and without it the page runs paper, tint, paper, accent — the alternating stripe that thirteen of the nineteen designs this library started with were built on. If you cut `how`, give another section the dark ground, or accept the stripe knowingly.

## Photo slots

Two, both shipping empty (`is-empty`, no `<img>`); fill per step 5 of `templates/README.md`.

**The frame is the constant, not the photograph.** Each slot is a 2px ink frame on the page ground with a caption under a hairline inside it. While the slot is empty the frame holds a small table of something true. Drop an `<img>` in and remove `is-empty`, and the photograph takes the frame while the table goes. Neither state is a grey rectangle, neither leaves a hole, and nothing is `display: none` at any width — the stand-in is the thing that hides, not the figure.

**From 62em the stand-in takes the slot's own aspect ratio**, so the empty frame and the filled one are the same box: at 1440 the frames are 442px and 441px tall whether or not there is a photograph in them, the columns beside them do not move, and the page is 4,173px long either way. On a phone the stand-in is only as tall as its table, because there is no column beside it to strand and 205px is worth more than symmetry there.

| Slot | `data-photo` | Aspect | Where | Empty | Filled |
|---|---|---|---|---|---|
| The morning's pick | `field` | 3:2, and 2:1 below 26em | the last six months of the `problem` row | a three-row table, Cut / Bunched and wrapped / Gate open, against the times | `object-fit: cover`, full width of the frame, so a photo of the wrong shape is cropped and never squashed |
| Jess and Ari | `portrait` | 1:1, and 5:4 below 26em | the last four months of the `about` row, flush to the container's right edge | a three-row table of what the six acres are doing | `object-fit: cover`, square, four months wide so it cannot outgrow the words beside it |
| One wedding | `wedding` | 3:2, and 2:1 below 26em | the last six months of the second page's `about` row | a four-row table of what one February wedding actually took: bouquets, jars, buckets, the hour it was cut | the same frame, the same `object-fit: cover` |

`404.html` carries no photo slot at all, which is why it looks finished once rather than twice: there is no filled state to test.

No type sits over either photograph, at any width, so neither needs a scrim. Keep it that way: if you move a heading onto a photo, put a scrim under it that holds 4.5:1 and re-run the checker, which measures the pixels actually painted behind the words.

## Images

What a picture has to be to sit in this design, and three words to hand to a photo search or an image tool. The mood words describe the picture, never the business.

| Slot | Ratio | Crop to | What the CSS does |
|---|---|---|---|
| `field` | 3:2, and 2:1 below 26em | 3:2 landscape, the work in the middle third: hands, a bucket, a row. Nothing important in the top and bottom sixth, because a narrow phone re-crops the same file to 2:1 | the frame holds the ratio and the image is `object-fit: cover` at 100% width. The caption stays under the picture, inside the frame, in both states |
| `portrait` | 1:1, and 5:4 below 26em | square, two people at waist height with room above their heads; the frame is a third of the page wide at 1440, so a face smaller than a fifth of the frame will not read | `aspect-ratio`, `object-fit: cover`, no clipping, right-aligned on the eighth month line |
| `wedding` | 3:2, and 2:1 below 26em | 3:2 landscape of flowers in the beds or in buckets rather than of a wedding: this slot sits on a page about what the paddock can do, and a photograph of somebody else's wedding is a photograph of somebody else's work | the frame holds the ratio, `object-fit: cover` at 100% width, the caption under it inside the frame |

**Mood:** early, unstyled, wet.

A photograph of the actual paddock at seven in the morning beats anything else you can put here, and a flat grey studio shot will fight the twelve colours at the top of the page. If there is none yet, ship empty: the frames were drawn for it.

## Social card

The picture that appears when somebody sends the link to a friend, 1200 by 630, drawn by `node tools/social-card.mjs` from the tokens below and the words already on the page. It uses no photograph: type on this design's own colours.

- Ground: bg
- Device: bar

Paper, `#f1f3e8`, with the deep red of `--accent` as a bar along the top edge, the single deep note the page reserves for the thing a visitor can act on. The name sets in Fraunces at the top left in the ink, the promise under it in the same face at the largest size that sets inside the card, and the foot carries the button's own words, "Order this week's bunch", in the accent. The twelve colours the page uses for its flowers are not on it: the card is type and one note of red.

A real photograph of the flowers beats it. A bunch on the counter in daylight, cropped to 1200 by 630, is a better thing to arrive in somebody's messages than any card, and `build`'s image step says how to use one instead. The card is what ships until there is one, and it is what ships for the owner who never takes one.

`apple-touch-icon.png` is drawn in the same run, 180 by 180, from `favicon.svg`: the icon iOS puts on the home screen, where without it the phone saves a picture of the page instead. Redraw it whenever the favicon changes.

## Tokens you may change

At the top of `styles.css`. Floors are the contract's: 4.5:1 text, 3:1 buttons, focus rings and the marks that carry meaning. Shipped ratios in brackets are measured, not guessed; re-run `node tools/check.mjs` after any change, because it reads the colour actually painted behind every line.

| Token | Sample | Change | Floor |
|---|---|---|---|
| `--accent` | `#a8123f` | yes, from the logo or the brief, but keep it a single deep note, not a second bright | 4.5:1 on `--bg` (6.63) and on `--tint` (5.90); `--accent-ink` on it (7.44) |
| `--accent-ink` | `#ffffff` | with `--accent`; it is the type and the button on the closing field | as above |
| `--ink` | `#1c2413` | yes, if the logo's dark is different; it is the type, every frame, every bar outline, the dark band and the footer | 4.5:1 on `--bg` (14.28) and on `--tint` (12.70) |
| `--bg` | `#f1f3e8` | carefully; a whiter ground makes the twelve colours look like a chart in a spreadsheet | as above |
| `--muted` | `#4b5540` | only if you know why; second voice, on paper and on tint | 4.5:1 on `--bg` (7.01) and on `--tint` (6.23) |
| `--ink-pale` | `#c8d0b8` | only if you know why; second voice on the dark footer | 4.5:1 on `--ink` (10.05) |
| `--tint` | `#e3e7d4` | yes; the second and fifth sections | `--ink` and `--muted` 4.5:1 on it |
| `--rule` | `#738449` | rarely; every hairline and every 2px separator on the light grounds, never type | 3:1 on `--bg` (3.65) and on `--tint` (3.25). It was a much paler green until a review measured it at 1.45:1: on a page whose argument is that structure means something, the separators have to be seen |
| `--rule-ink` | `#6e7d5b` | rarely; the same separators on the dark field and in the footer table | 3:1 on `--ink` (3.62) |
| `--m1`…`--m12` | twelve | **yes, and they are the design.** Warm means peak, and the strip label says so, so a rotation that puts the warm months on a quiet season makes the page lie | none as blocks; `--m4` also carries the step numerals on the dark field (9.29), so if you recolour it, keep that one above 4.5:1 on `--ink` |

The accent carries one meaning: *buy*. The button, the phone number in the top bar, the weekly-bunch bar in the year, and the stem cut this morning in the freshness chart — the thing you buy, and how you buy it. Nothing decorative is accent-coloured. Give it to something else as well and the page stops telling a visitor where to tap.

Backgrounds go paper, tint, paper, **dark**, tint, accent, dark footer. No two neighbours share a ground, and the dark field under "Saturday morning at the gate" is the early morning that section describes, not a stripe in a pattern. See Optional sections for what deleting it costs.

Leave the type and the spacing scales; both are fluid and both are load-bearing on the 320px page length.

## Type

Two families that disagree, and the reason they do is that one of them is a picture and the other is a label.

**Display: Fraunces**, by Phaedra Charles and Flavia Zimbardi at Undercase Type, under the SIL Open Font License 1.1 (`fraunces-OFL.txt` in this folder, which stays with the font wherever it goes). Self-hosted and subset: `fraunces-subset.woff2`, **22,420 bytes**, holding Latin basic plus curly quotes, dashes, the ellipsis, `©` and `°`. It is in this folder, so the page fetches nothing from anybody else's server, and the checker reports its size on every run. It is a variable font on one axis, **400 to 900**, with `opsz` pinned to 144, `SOFT` to 20 and `WONK` to 1: the display cut, with the wonky leg on the *g* and the flat-topped *a*. The weight axis is live, which is why the wordmark (800), the headline (700) and the quote (500) are three different voices out of one 22 KB file. **Why this face:** Fraunces is drawn from the same late-Victorian advertising stock as a seed catalogue cover, which is exactly what a grower's page should look like. The stack falls back to Rockwell, Roboto Slab and Georgia, so a browser that refuses the file still gets a high-contrast serif; a character outside the subset (an accented name, a `€`) falls back mid-word and looks it, so re-subset the font rather than living with it.

**Body: Trebuchet MS**, with Lucida Grande and Lucida Sans Unicode behind it. It is on every Windows and every Mac and iPhone, so the page renders the same on all three, which is more than most of this library can say. It was chosen because it is the one humanist sans in the system set with no display ambition at all: beside Fraunces it reads as handwriting on a label beside printing on a poster, and a layperson can tell them apart at arm's length. It is **one of two** body faces in the library that are not Segoe UI or Arial — `marquee` sets Trebuchet too — which is the limit the design bar allows and worth knowing before a third design reaches for it.

**Two scales, both decided, with a fluid ramp between them.** The 1440 column is the one every design in this library documents; the 390 one is the one the owner's customers will actually read, so it is set rather than left to whatever the clamps interpolate. Every step at 390 and below is the floor of its own clamp, which is what makes it a decision you can change in one place.

| | 1440, decided | 390 and 320, decided | ramp |
|---|---|---|---|
| `h1` | 124px | 44px | `clamp(2.75rem, 8.7vw, 7.75rem)` |
| band `h1`, second page and 404 | 56px | 32px | `clamp(2rem, 5.2vw, 3.5rem)` |
| statement | 44px | 28px | `clamp(1.75rem, 4.2vw, 2.75rem)` |
| section `h2` | 32px | 23px | `clamp(1.4375rem, 2.9vw, 2rem)` |
| `h3`, the quote | 28px | 20px | `clamp(1.25rem, 2.6vw, 1.75rem)` |
| lead | 21px | 16px | `clamp(1rem, 0.86rem + 0.5vw, 1.3125rem)` |
| body, chart labels | 17px | 16px | `clamp(1rem, 0.93rem + 0.24vw, 1.0625rem)` |
| captions, bar names | 15–17px | 14px | `clamp(0.875rem, 0.82rem + 0.2vw, 0.9375rem)` |
| month label | 13px | 10px | `clamp(0.625rem, 1.5vw, 0.8125rem)` |
| **display over body** | **7.29:1** | **2.75:1** | |

**Why 7.29 at 1440.** Sixteen of the nineteen designs this library started with sat between 3.8 and 4.9, and the rebuilt `bold-trade` sits at 5.88; 7.29 is more than twenty per cent clear of all of them. It is also the only way a three-line headline can sit under a band of twelve colours without either of them winning.

**Why 2.75 at 390, which is the part most designs leave to chance.** A phone shows about 46px of the colour band at a time, so the band cannot be the loud object there the way it is at 1440 and the headline has to hold the fold instead: 44px, not the 36 the ramp would otherwise have produced. Six of the nine designs in the set land between 2.00 and 2.53 at 390 because that is what their clamps happen to give; this one is outside that band on purpose, at the same end as its desktop scale. Two consequences worth knowing before you change a size. The `h1` is capped at 38 characters in the contract table because 44px over three lines is what fits beside a 206px action column; and **the lead and the body are both 16px on a phone**, also on purpose, because a 17px lead over a 16px body is a step nobody sees and two more lines of page — the lead is told apart there by where it sits and by the button under it. The headline's leading is 0.88 at every width, which is tight for a serif this size and is what lets three lines of 124px type sit beside the action without a hole.

**This page breaks the house cadence on purpose.** Decision 30 asks for two-part declarative headlines, and five of the nine designs oblige: *"We answer, and then we turn up"*, *"Turn up at six. We'll teach you the rest"*, *"A short menu. A long wine list"*, *"The price is on the wall. The wall is here"*. This one used to be the fifth of those. It is now one clause — *"Everything was cut before breakfast."* — because at five of nine the cadence had stopped being a house voice and started being one writer, and because a grower saying one flat thing about the morning is more like this business than a balanced pair. If you rewrite it, a single clause of 32 to 38 characters is what the hero is built for; if you want the two-part form back, expect four lines and a hole beside them.

**The rest of the sample copy was rewritten off six shared formulas** the cross-review found running through all nine designs: the "[count] on [street], [suburb]. [services]. [days]." hero lead, "N years somewhere else first", "Most/usually" as the opener of a generalisation, "No X, and no Y", "We will tell you what ___", and "Firstname, [short qualifier]" on a testimonial. Every one of them is gone from this page. What replaced them is in the grower's own register — *"does not miss the trucks"*, *"a cold room hides how old a flower is"*, *"what will not survive a hot car"* — and the attribution under the quote is a sentence about a person rather than a tag. Keep that when you fill it: the counts in the contract table matter less than not sounding like the other eight.

**Nothing on this page is a heading set smaller than the body text.** The strip label and the freshness-chart label look like small headings and are not: they are paragraphs that name their list through `aria-labelledby`, because a 15px `h2` over 17px body is a heading in name only.

## The memorable thing

**The growing year, and it is the page grid.** Twelve equal columns run the width of the container at every width. Not a graphic parked in the hero: the thing the whole page is measured against, and measurable.

At 1440 the container is 1,208px and a month is 100.7px. Every internal split lands on a month line, to the pixel:

| Edge | Month line |
|---|---|
| the headline's column, and its longest rendered line | 7 (the line, and 11.7px short of it) |
| the lead, the button and the micro-copy | 7 |
| the strip note | ends on 4 |
| the words in both text-and-picture rows, and the chart and the quote under them | 6, with the gutter as the text column's own right padding |
| the frame in `problem` | 6 to 12 |
| the frame in `about` | 8 to 12 |
| the two service columns | 0 to 5 and 7 to 12 |
| the three steps | 0 to 4, 4 to 8, 8 to 12 |
| the closing statement and the closing action | 6 |
| the footer's contact block and hours table | 6 |

The air between two columns is always the left-hand child's own right padding or margin, never a grid gap, because a gap pushes both edges off the line by half of itself. Nothing on this page is 18px or 24px off a month line, which is the distance at which alignment reads as a mistake rather than as a different grid.

The device itself appears **three** times:

1. **The top of the page, above the fold on a phone.** Twelve flat colour blocks, August to July, month-labelled, under a label that says what warm means — a visitor on a 390px screen sees the idea in the first 110 pixels. In the markup the promise, the lead and the button come *before* the twelve months, so a screen reader hears what the business does before it hears a list of month names; the grid puts the band back on top for anybody looking. Below the band the same columns carry five bars, each drawn from its first month to its last, so a bar's **width is literally its season**. Delete the twelve columns and the hero has no layout: the band becomes an unlabelled swatch strip, the headline overruns its lead, and the seasons become five stubs.
2. **The freshness chart**, below the fold. The same bar grammar over a different unit, fourteen days instead of twelve months: one bar a fourteenth of the width, one bar half of it. It is the claim in the label above it, drawn.
3. **The year as one band**, the only rule between the page and the footer: the same twelve colours in the same order, ten pixels tall.

**On a page that is not the front page it appears twice, and never as the twelve blocks.** The title band draws **one** labelled span across the same twelve month columns, saying when the thing that page is about actually happens: `Weddings and events, October to April` runs from the third column to the tenth, so the bar's width is the answer to the question the page exists to answer. The year returns as the flat band above the footer, as it does everywhere. The twelve painted blocks stay on the front page, because a second page that reprinted them would be a second hero. The 404 uses the same one bar for the opening hours, so even the error page answers a real question.

Three, and three is the number. A fourth is where a device becomes an eyebrow rule. Everything else on the page is a hairline or a 2px frame, and nothing else is ever coloured.

## Second page

Every page that is not the front page, the sample `page/index.html` and `404.html` included, is built from three parts of the front page and one thing of its own.

**The title band.** `<section id="title">` is the first thing inside `main`, where the front page has the year. It is the growing year at **one bar**: the `h1` on the first seven month columns, the sentence and the button starting on the seventh, and under both of them one labelled `.span` drawn across all twelve, saying when the thing this page is about happens. On the tint, so the paper band under it is a change of ground. The `h1` is `--t-band`, 56px at 1440 and 32px at 390 and 320, between the front page's 124/44 display size and its 32/23 section heads, so the front page keeps the biggest words on the site. Nothing else goes on the band: no twelve painted blocks, no photo slot, no second column beyond the one the hero already uses.

**The sections a second page may use.** Section styles here are keyed on the kit's section ids, so a second page reuses a style by reusing the id, once per page: `#services` for the two-column `.offers` list on paper; `#how` for the numbered steps on the dark field, **and exactly three of them**, because the steps are placed on the month grid at 1/5, 5/9 and 9/13 and a fourth would not be placed; `#problem` or `#about` for a `.duo` of words, a second object under them and a framed slot beside; `#cta` for the last word on the accent. Two to four of them, in an order that keeps two neighbours off the same ground: the sample page runs tint, paper, dark, tint, accent. `#hero`, the twelve blocks and the freshness chart are the front page's only. The sample carries no `data-optional`: a second page is copied whole and edited, never cut down.

**The nav.** The top bar carries the same four items on every page, in the same order, and the one for the page you are on carries `aria-current="page"` and **one month block under it**: a flat accent field 8px tall, closed top and bottom by the same 2px ink edge the twelve blocks in the year band have, `.topnav a[aria-current="page"]::after`. Not an underline, because the underline is what every other link on the page does. The front page has no item of its own, so nothing is blocked there. Deleting an optional section takes its nav item with it (`how` is "Saturdays", `about` is "The block"). Links are relative and resolved from the page's own folder: the front page writes `#services` and `page/`; the second page writes `../#services`, `./` for itself, `../styles.css` and `../favicon.svg`. The 404 is the one exception: it writes root-relative links only (`/styles.css`, `/favicon.svg`, `/#services`, `/page/`, `/` for home), because a host serves `404.html` at whatever depth the missing address had, so a relative link on it would resolve against `/weddings/typo/` and land nowhere; the font needs nothing, because `styles.css` reaches it by its own relative `url()`. The four items sit on one line at 320.

**The 404.** `404.html` at the folder root, `<title>` "Page not found · Hollow Creek Flower Farm", `<meta name="robots" content="noindex">`, no meta refresh, and the same top bar and footer as every other page. The band with `title--lost`, which only adds air at the foot of it: the `h1`, one sentence carrying the link home inside it, the order button, and one bar holding the opening season. Nothing else, and no photo slot, so both states are the same page.

**Adding a page.** Copy `page/index.html` to `site/<slug>/index.html` and rename nothing else: the links in it are already relative to a folder one level down. Then replace, in it, the `<title>`, the meta description, the Open Graph title and description, the `h1`, the lead, the bar and its label, and every section; keep the head, the top bar and the footer byte for byte apart from the `href` of the page's own nav item. Copy `404.html` to `site/404.html` once, whether or not there is a second page. On every page, the top bar gains the new item, and the checker compares the head, the top bar and the footer across pages and warns when they drift. `styles.css` needs nothing added: the band, the current-page block and every section a second page may use are already in it.

## Motion

Three transition declarations, and nothing that moves on its own.

1. `.topbar__link, .contact a` — `text-decoration-thickness` over 120ms, linear: an underline thickens from 1px to 3px under a pointer or a focus ring. One declaration covering both link families.
2. `.topnav a` — the same underline, the same 120ms, because the nav is a third link family and answering a pointer differently from the other two would read as a bug.
3. `.btn` — `background-color` and `color` over 120ms, linear, so the button inverts rather than flashing.

No fade-in, no scroll animation, no hover lift, nothing sticky. Under `prefers-reduced-motion: reduce` both are switched off along with everything else. **Nothing in the strip animates, deliberately:** twelve colour blocks that grow or fade on load turn a year into a chart animation, and an owner would have to sit through it every visit. Anything that moves on its own replaces this note first, and stays inside three declarations, because the checker counts them.

## Notes

- **No JavaScript at all.** The layout, both photo states and the hours table are CSS and markup. There is nothing here to break in a browser nobody has tested.
- **Copy the font file, and check that you did.** With `fraunces-subset.woff2` missing, the `@font-face` rule still fires, the page asks the internet for a file that is not there, and `node tools/check.mjs` blocks on *"Nothing loaded from the internet: 1 external request"*. That is the intended behaviour and it is the cheapest catch in the kit: run the checker once after copying the folder into `site/`. The fallback itself is sound — Rockwell or Georgia, 4,435px at 320, inside the ceiling — so the only symptom is a page that does not look like this one.
- **Four warnings the checker prints, and the answers.** *"2 nowrap rules"* are `.topbar__link`, which holds the phone number and must not break after `000`, and `.span__when`, the month range after each bar name — both short labels, which is the case the checker's own note calls safe. *"Line length: 20 paragraphs, all between 45 and 75, the widest 72"* is the checker naming the closest call rather than a fault; 72 is the footer note, capped at 32rem for exactly that reason. *"Page length on a phone"* is **3,963px at 390 and 4,404px at 320 empty, and 4,095px and 4,445px with a photograph in both slots**, all four inside the 4,500px ceiling, flagged only for being within ten per cent of it at 320. Filling the slots costs 41px at 320 rather than the 200 it would cost without the shallower phone crops, which is why `field` becomes 2:1 and `portrait` 5:4 below 26em. Those four numbers moved to **4,026 / 4,438 empty and 4,157 / 4,479 filled** when the top bar gained a nav, which every page in a site with more than one page needs. *"Motion is declared: 3"* is the third transition, on the nav links, and it is listed under **Motion**.
- **The other two pages, measured.** No sideways scroll on either at 1440, 390 or 320, empty or with a stand-in photograph in every slot. `page/index.html` is 2,797px at 1440, 2,955px at 390 and 3,284px at 320 empty, and 2,797 / 2,931 / 3,225 filled; `404.html` is 988 / 1,022 / 1,097 and has no slot to fill. On the band, read from the pixels actually painted behind the words at 1440 and 390: the `h1`, the lead, the chart label and the bar's name are all ink on the tint at **12.70:1**, the button is white on the accent at **7.44:1**, and the current nav item is ink on paper at **14.28:1** with its accent block below the words rather than behind them. Adding the nav cost the front page 34px at 320, which leaves it at 4,438px empty and 4,479px filled, both inside the 4,500 ceiling.
- **Line length.** All twenty measured paragraphs sit between **47 and 72** characters a line at 1440, the quote included at 48. At 320 they run 32 to 42, because no column 288px wide can reach 45 at a size anybody can read outdoors.
- **The steps run three across at desktop** so the dark band fills its width rather than leaving two thirds of it blank, and each rule starts on a month line with the gap between rules taken as a right margin.
- **The frames do not leave on a phone.** Below 62em the layout is one column and each frame is full width with its table inside it; the two of them cost **410px** of the phone page at both 390 and 320, and that is the price of an empty state that is composed rather than absent.
- **The hero's right column is shorter than its headline**, 206px against 327px, which is 63 per cent of it and inside what the checker tolerates. Two things got it there rather than one trick: the headline's leading is 0.88, tight for a 124px serif and better for it, and the micro-copy under the button has the spacing step above it that a qualifier wants. The alternative — stretching the block so the lead sits at the top and the button 150px below its own sentence — was rendered and rejected. If you lengthen the `h1` past 38 characters it takes a fourth line, the difference goes past 200px and the checker says so.
- **If you put a link on the dark field**, give it a focus ring in `--bg` or `--m4`: the page's default ring is `--accent`, which measures 2.15:1 on `--ink` and would be invisible there. Nothing in `how` is focusable today, so no such rule ships.
- Section ids are the kit's own (`hero`, `problem`, `services`, `how`, `about`, `cta`, `contact`) so the top bar links and the build step resolve, even though the headings say something else entirely.
- `styles.css` is 22.7 KB and `index.html` is 11.2 KB, both inside the contract's caps; the font is the rest of the folder's weight.
