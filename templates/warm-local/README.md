# warm-local

The corner-shop page. Built for the place people walk past every day and come into most mornings: a café, a bakery, a florist, a salon, a bookshop. It answers the three things a passer-by wants — what is on, what it costs, and whether the door is open — and it answers them the way the shop already does, with a name, a row of dots and a number. Sample business inside: **The Corner Grind**, a fictional café on the corner of Gilbert and Wakefield in Adelaide. Ships in the no-photo state and is finished that way.

Four sections, not eight: the hero, the board, Lena and Marco, the door. There is no problem section, no how-it-works and no testimonials. A shop's proof is the queue, and the page is shorter than the walk from the tram stop.

Three pages in the folder: `index.html`, the front page; `page/index.html`, a sample second page (the whole menu, the page a café adds first); and `404.html`, the page a mistyped address lands on. The second page and the 404 open on a title band instead of the hero, and **## Second page** says how both are built.

## Replace these

Every sample detail on the page, with the length of the sample so a replacement lands in the same shape. Counts are characters, spaces included, and they were counted from the markup, not estimated; the page holds anything inside the range and starts to look different outside it. After filling, search `site/` for each sample and expect no hits outside comments, except a value that is truly theirs (step 2 of `templates/README.md`).

| Sample | As it ships | Count | Works between | Where |
|---|---|---|---|---|
| Business name | The Corner Grind | 16 | 8–26 | `<title>`, Open Graph, top bar, the sign in the about slot, footer, copyright, `favicon.svg`, on all three pages |
| Page title | The Corner Grind \| Café on Gilbert Street, Adelaide | 51 | 40–58 | head |
| Meta description | A corner café in Adelaide. The grinder goes on… | 144 | 70–150 | head |
| Open Graph description | Gilbert and Wakefield, Adelaide. Beans roasted… | 135 | 70–150 | head |
| Top-bar location link | Gilbert & Wakefield | 19 | 10–26 | top bar, links to the map |
| Promise, the h1 | The first pot goes on at 6:30. | 30 | 24–44 | hero |
| Hero lead | We are the shopfront on the Gilbert Street side… | 160 | 110–170 | hero. Three lines at 1440; under 110 it leaves the column short |
| Hero button | Find the corner | 15 | 8–22 | hero, the primary action |
| Second hero action | Or ring the counter, 08 0000 0004 | 33 | 20–40 | hero, a `tel:` link |
| Day band caption | How a weekday goes | 18 | 12–26 | the cream band under the hero |
| Day row name | Bread out of the oven | 10–23 | 6–23 | four rows. See the note under **The memorable thing** for what the leader does past 23 |
| Day row time | 6:30am | 6 | 4–13 | four rows, in mulberry |
| Section heading | On the board this week | 22–29 | 18–36 | three `h2` |
| Board group name | Coffee / The kitchen | 6–11 | 4–18 | two `h3` |
| Board row name | Flat white, latte, long black | 18–29 | 6–29 | ten rows. 29 is measured, not guessed: it is the longest name that still keeps its leader on one line at 390 |
| Board row price | $4.50 / no extra | 5–8 | 3–10 | ten rows. Words work as well as figures |
| Board note | The wall gets rewritten on Monday morning. | 42 | 28–60 | the board, level with the heading at 1440 |
| Board footnote | Off the board: a coffee cart or a crate of rolls… | 112 | 70–140 | the board, under both columns |
| Owners' names | Lena; Marco | 4–5 | — | about heading and paragraph, board footnote. Two first names and no surname: a shop is on first-name terms and a surname is a thing an owner may not want published |
| About paragraph | Marco roasts on Mondays and comes back smelling of it… | 155, 138, 125 | 100–160 | three, deliberately different lengths |
| Closing paragraph | Walk in and stand at the counter… | 151 | 100–170 | the door |
| Hours caption | When the door is open | 21 | 14–30 | the door table |
| Hours row name | Monday to Friday | 13–22 | 8–26 | four rows in the door table |
| Hours row value | 6:30am to 3pm | 4–13 | 3–14 | four, and they carry the nowrap |
| Service area | Corner of Gilbert Street and Wakefield Street, Adelaide SA | 58 | 30–70 | footer |
| Instagram line | The courtyard, on Instagram | 27 | 14–36 | footer |
| Top-bar links | The board / The menu / The door | 8–9 | 5–14 | `The board` and `The door` point at front-page sections and are on every page. `The menu` is the sample second page's own item: it is on all three pages here, and it leaves the front page and the 404 with the sample when the design is filled (step 1 of `templates/README.md`) |
| Shopfront line | Look for the fig tree and the green door | 40 | 20–48 | the band under the hero, shown only while there is no photograph, and the row at the foot of the 404 |
| Shopfront line value | Gilbert Street | 14 | 4–16 | the same row, both places |
| Copyright line | 2026 The Corner Grind | 21 | — | footer, after the ©, on every page |
| Second page title | The whole board \| The Corner Grind, Adelaide | 44 | 30–58 | `page/index.html`, head |
| Second page meta description | Everything The Corner Grind serves on Gilbert Street… | 148 | 70–155 | `page/index.html`, head |
| Second page Open Graph description | Breakfast until eleven, lunch until two, and the coffee keeps going until the door shuts at three. | 125 | 70–150 | `page/index.html`, head |
| Title band h1 | The whole board, written down. | 30 | 18–40 | `page/index.html`, the band |
| Title band lead | Breakfast until eleven, lunch until two, and the coffee keeps going until the door shuts. | 89 | 50–120 | the band, one sentence |
| Title band row | Kitchen stops | 13 | 6–23 | the row at the foot of the band, a name against a time; the time is in the swap list |
| Second page board heading | Breakfast, then lunch | 21 | 18–36 | `page/index.html`, the board `h2` |
| Second page board note | What runs out gets crossed off the wall. | 40 | 28–60 | level with the heading at 1440 |
| Second page group names | Until eleven / Until two | 9–12 | 4–18 | two `h3` |
| Second page board rows | Sourdough, butter and jam | 22–29 | 6–29 | twelve rows, the same rule as the front page: 29 is the longest name that keeps its leader at 390 |
| Second page footnote | Allergies: ask Lena, who knows what is in everything… | 142 | 70–150 | under both columns; 72 characters a line at 1440, three short of the gate |
| Loaves heading | Loaves, and the cabinet | 23 | 18–36 | `page/index.html`, the oat section `h2` |
| Loaves paragraphs | The sourdough goes into the oven at five… | 127, 161 | 100–170 | two, different lengths on purpose |
| Take-home rows | Sourdough loaf | 14–19 | 6–29 | three rows under the paragraphs |
| Cabinet sign | Out of the oven / every morning, six days / 7:00am | 15, 23, 6 | 8–20, 12–30, 4–13 | what the empty `cabinet` slot paints, three lines |
| Crowd heading | Ordering for a crowd | 20 | 14–36 | `page/index.html`, the closing `h2` |
| Crowd paragraph | A coffee cart for the office, or a crate of rolls… | 148 | 100–170 | the closing section |
| Notice caption | How much notice | 15 | 10–30 | the closing table |
| Notice rows | Rolls for ten / Rolls for fifty / The cart, any size | 13–18 | 8–26 | three rows; the values, `the day before`, `three days` and `a week`, run 6–14 and carry the nowrap |
| 404 title | Page not found · The Corner Grind | 33 | any | `404.html`, head: the words before the dot stay |
| 404 meta description | That address is not a page on The Corner Grind site. | 147 | 70–155 | `404.html`, head, and its Open Graph description opens the same way |
| 404 h1 | That page is not on the board. | 30 | 18–40 | `404.html`, the band |
| 404 sentence | Whatever you were after, the front page has the board and the hours… | 134 | 60–150 | the band; `front page` in it is a link and stays one |

Sample values to swap, in full: `The Corner Grind`; `Lena and Marco Ferraro`, `Lena`, `Marco`; `Biscuit the kelpie`; `08 0000 0004` shown three times on the front page, three on the second page and twice on the 404, with `tel:+61800000004` behind every one; `hello@cornergrind.example` (once on each of the front page and the second page, each with its own `?subject=`); `instagram.com/thecornergrind`; `Gilbert Street`, `Wakefield Street`, `Gilbert & Wakefield`, `Adelaide`; the Google Maps link, which searches `Gilbert+Street+and+Wakefield+Street+Adelaide+SA` and is used three times on the front page and twice on each other page; every price on the board, on both pages; `6:30am`, `7:00am`, `2:00pm`, `3:00pm`, `7am to 3pm`, `until 2pm`; `2015`; `ten to two hundred`; `2026`; on the second page, `until eleven`, `until two`, `Fridays`, `Mondays`, `six days`, `the day before`, `three days` and `a week`.

Claims that go or get replaced, never adapted: the opening times in the day band and the hours table, every price, `no extra` on the milks, `Since 2015` on the sign, `roasted across town`, `bread out of our own oven`, the free wifi until noon, the four courtyard tables and the water bowl, the dog being welcome at all, and the catering range. Each one is a promise a customer can hold the shop to, and two of them, the dog in the courtyard and bread baked on the premises, are council questions in some places. On the second page the same rule takes every price, the kitchen times, the gluten-free bread at no extra cost, the allergy line, the baking days and the notice periods.

The page uses no apostrophes and no quotation marks, which is why none appear here as straight ones. If you write one, type the curly form (`’`, `“`, `”`, `–`): the font subset carries them and the fallback stack does too.

## Optional sections

**`about` is the only section carrying `data-optional`.** Delete it, and its top-bar link if you add one, per step 3 of `templates/README.md`. `hero`, `services` and `cta` stay, and so does the footer: they are the promise, the prices and the door, and a shop page without any one of them is not finished.

Nothing is positioned against the section above or below it, so the cut is clean. `node tools/check.mjs --design` on the cut-down page says **SITE READY**, which is worth re-running after any cut: it was run on this one twice, with the section deleted, and the only things that moved were the section count, four to three, and the page height, 3,942px to 2,969px at 390 and 4,042px to 3,124px at 320. One thing to do at the same time: the checker reads this paragraph and blocks if it names a section the markup no longer has, so when you delete `about`, say so here in the same commit.

Four sections is the floor this design was drawn to, not a ceiling to fill. If the shop needs a fifth, build it out of something the board row can actually carry, because a leader row is a name against a value and a testimonial is neither:

- **A regulars ledger**, which is the café version of proof and reads better than a review: `The Wednesday book club …… since 2019`, `Table by the window …… four years`, `Biggest order …… 240 rolls`. Put it in a `proof` section on the straw ground, above the door.
- **What people order**, if the numbers are true and counted: `Flat whites, on a Saturday …… about 300`.
- A quoted review is prose, so it does not go in a row. Set it as one paragraph at the display face's 400 weight, with the name and the source under it in `--muted`, and keep it to one: written permission only, per the claims paragraph above.

Whatever you add, put the rule in this file so the next person keeps it, and re-run the checker: six sections is the contract's ceiling and this page is two under it.

## Photo slots

Two, both shipping empty (`is-empty`, no `<img>`); fill per step 5 of `templates/README.md`. **Neither slot is `display: none` when it is empty, and neither photograph has type over it.** Each slot paints something true while it is waiting, which is the part of the rebuild brief the rest of the library has never done.

| Slot | `data-photo` | Aspect | Where | Empty | Filled |
|---|---|---|---|---|---|
| The shopfront | `shopfront` | 3:1 | a full-bleed band at the foot of the hero, flush with the board section below it | the band **says how to recognise the shop from the street**, which is the one thing the missing photograph would have told you: one board row, `Look for the fig tree and the green door …… Gilbert Street`, cream on damson under a 3px rule. 64px tall at 1440, 102px at 390 |
| | | | | | the line goes (`.front:not(.is-empty) .front__art`) and the photograph takes the band at **full strength, with no scrim and no tint over it**: 1440×480 at 1440, 390×260 at 390, 320×213 at 320, `object-fit: cover` inside `overflow: hidden`, cropping to 3:1 above 62em and 3:2 below it |
| The courtyard | `courtyard` | 4:5 | beside the about paragraphs, on the left at 1440 | the figure **paints the shop sign**: the name, the corner and the year, cream on damson, in the display face | the sign hides (`.plaque:not(.is-empty) .plaque__art`) and the photograph takes the same 4:5 frame with `object-fit: cover` |
| The cabinet, on the second page | `cabinet` | 4:5 | beside the loaves paragraphs in `page/index.html`, the same `.plaque` in the same oat section | paints a sign of its own: `Out of the oven`, `every morning, six days`, `7:00am` | exactly as the courtyard slot |

The 404 has no photo slot. Its two states are the same page, and the row at its foot is the shopfront line, which on the front page is the one thing that goes when a photograph arrives; on the 404 it stays, because there is no photograph to replace it.

**No type sits on either photograph at any width, so neither needs a scrim.** That is a decision, not an omission, and it replaced an earlier version of this page where the hero photograph sat behind the headline under an 86 per cent damson scrim: the words were readable and the photograph was not a photograph any more. A band the owner's picture owns outright beats a background nobody can see. If you ever move a heading onto one of these slots, put a scrim under it that holds 4.5:1 and re-run `node tools/check.mjs --design`, which fills every slot with a white-to-black stand-in and reads the pixels actually painted behind every line.

The day band under it stays cream for the same reason the shopfront band has no scrim: the times on it keep their mulberry whatever else is on the page, and mulberry on damson measures 1.78:1.

## Images

What a picture has to be to sit in this design, and three words to hand to a photo search or an image tool. The mood words describe the picture, never the business.

| Slot | Ratio | Crop to | What the CSS does |
|---|---|---|---|
| `shopfront` | 3:1, supply 16:9 or wider | a wide shot of the front of the shop from across the street, **subject in the middle band**: the awning, the window, the door. The band crops hard top and bottom above 62em, so sky and footpath are the first things lost | the figure holds `aspect-ratio: 3 / 1` above 62em and `3 / 2` below it, with `overflow: hidden` and the image `object-fit: cover` at 100% of it, so a photograph of the wrong shape is cropped and never squashed. Nothing is painted over it |
| `courtyard` | 4:5 | portrait, one thing filling the frame: the courtyard table, the loaves on the rack, one pair of hands at the machine. No faces unless the person has agreed in writing | `aspect-ratio: 4 / 5`, `overflow: hidden`, `object-fit: cover`, capped at 20rem wide so an 800×1000 file is plenty |
| `cabinet` | 4:5 | portrait, the cabinet or the loaves, as close as the courtyard slot | the same rules as `courtyard`; it is the same class on the second page |

**Mood:** morning, close, unstyled.

A phone photograph of the real shop at opening time beats anything else that can go here. If there is none yet, ship empty: both slots were drawn for it, and the empty page is the one in the screenshots.

## Social card

The picture that appears when somebody sends the link to a friend, 1200 by 630, drawn by `node tools/social-card.mjs` from the tokens below, the faces below them and the words already on the page. It needs no photograph and uses none: type on this design's own colours, which is the only honest card for a page drawn to be finished without pictures. Nothing on it could be mistaken for a photograph of a real shopfront, a real courtyard or a real person.

- Ground: bg
- Device: leader

Straw, with a damson band across the top carrying the shop's name in Baloo, the promise under it in the same face, and one board row at the foot: a name, a run of dots, and the value in mulberry. The row does on the card what it does everywhere else on the page, which is put a name against a number you can plan by, and the rule that governs it holds here too: dots only ever sit between a name and a value, so where the button's words carry no number the card sets them alone and draws no leader.

A real photograph of the business beats it. The shopfront in the morning, cropped to 1200 by 630, is a better thing to arrive in somebody's messages than any card, and `build`'s image step says how to use one instead. The card is what ships until there is one, and it is what ships for the owner who never takes one.

`apple-touch-icon.png` is drawn in the same run, 180 by 180, from `favicon.svg`, so the cup ring is what lands on a phone's home screen instead of a picture of the page. Redraw it whenever the favicon changes.

## Tokens you may change

At the top of `styles.css`. Floors are the contract's: 4.5:1 text, 3:1 buttons. Shipped ratios in brackets, all measured from the rendered pixels rather than guessed; re-run `node tools/check.mjs` after any change.

| Token | Sample | Change | Floor |
|---|---|---|---|
| `--accent` | `#8d2a52` | yes, from the logo or the brief, but it has to stay dark enough to carry small type: it is every price and every time on the page | 4.5:1 on `--bg` (6.81), `--tint` (5.86) and `--paper` (7.41) |
| `--accent-ink` | `#fdf3e7` | with `--accent`; it is the type on the button once it is hovered | 4.5:1 on `--accent` (7.41) |
| `--ink` | `#3a2138` | yes, if the shop's dark is different; it is the type, the hero field and the sign. There is no `rgba()` anywhere in the stylesheet, so nothing else has to be changed with it | 4.5:1 on `--bg` (12.10), `--tint` (10.42), `--paper` (13.17) |
| `--bg` | `#f4ead8` | carefully; a cooler or greyer ground takes the warmth out of the whole page | as above |
| `--paper` | `#fdf3e7` | with `--bg`; it is the day band, the closing field and the type on damson | 13.17 both ways against `--ink` |
| `--tint` | `#ead9bd` | yes; the top bar, the about field and the footer | `--ink` 10.42 and `--muted` 4.90 on it. `--muted` has almost no room here: re-measure if you darken it |
| `--muted` | `#6b5560` | only if you know why; second voice on all three light fields | 4.5:1 on `--bg` (5.69), `--tint` (4.90), `--paper` (6.19) |
| `--pale` | `#cdb9c2` | rarely; it appears on the sign in the empty about slot and nowhere else | 4.5:1 on `--ink` (7.78) |
| `--rule` | `#c9b49b` | rarely; it is the dots and the hairlines, and it never carries a word | none, it is never type |

**Mulberry means a number you can plan by.** Every price on the board, every time in the day band and the hours table, and the phone number at the end. Nothing decorative is mulberry, no heading is mulberry, and numerals inside a sentence (`2015`, `ten to two hundred`) stay ink, because they are words. If you give `--accent` to something else as well, the page stops being a board and becomes a page with a colour on it.

Two colours the sample business would have asked for and this design refuses: its brand mustard (`#d9a02c`-ish) measures 1.9:1 on straw and cannot carry a price, and a rust-red would put this page back beside `bold-trade`. If the owner's brand colour is a light one, keep it for a photograph or a sign and leave `--accent` dark.

Backgrounds run damson, straw, oat, paper, oat. No two neighbours share a ground, the page opens dark and **ends light**, which is the opposite way round from every other design in the library.

Say the honest part about that out loud, because a reviewer will measure it: the only big step is the first one, damson to straw at 12.10:1. The three light grounds are 1.16:1 (straw to oat), 1.28:1 (oat to paper) and 1.09:1 (straw to paper, which is what you get when the optional section is deleted and the board meets the door). Those are steps you feel rather than see, and what actually separates the sections is the 3px ink rule at the top of each one. That is the design: one hard boundary at the top of the page and a slow warm rise after it. If you want the changes to read as changes, the lever is `--tint`: it can go as deep as `#e7d4b4` before `--muted` drops under 4.5:1 on it, and past that you have to darken `--muted` in the same pass. Leave the type and spacing scales. All four sections take the same padding, `--s5` on a phone and `--s6` above 62em, and the footer sits one step down at `--s4`/`--s5` so it reads as the end rather than a fifth section.

## Type

Two families that a layperson tells apart at a glance, because one is round and one has serifs.

**Display: Baloo 2**, by Ek Type (Sarang Kulkarni, Maithili Shingre, Noopur Datye and others), under the SIL Open Font License 1.1 (`baloo2-OFL.txt` in this folder, which stays with the font wherever it goes). Self-hosted and subset to Latin basic plus curly quotes, dashes, `©` and `é`: **`baloo2-subset.woff2`, 19 KB** against the contract's 40 KB ceiling. **The weight axis is kept**, 400 to 800, so headings run at 800, the board's values and group names at 700, and the hierarchy is not carried by size alone. It is a warm, slightly flared rounded sans drawn for signage, which is what a corner shop paints above its door. The stack falls back to Trebuchet MS and Segoe UI, so a browser that refuses the file still gets a friendly sans rather than a serif. A character outside the subset falls back mid-word: re-subset it or use the fallback on purpose.

**Body: Palatino Linotype**, with `Palatino` for Mac, `Book Antiqua` and Georgia behind it. An old-style serif with a large x-height that holds up at 17px; it is what a neighbourhood shop's printed menu is set in, and it is the opposite species from the display face. The checker probes what actually renders and reports **Palatino Linotype**, a face none of the nineteen audited designs use — and, unlike a system sans, it resolves to the same drawing on Windows and on a Mac, so this page is not two pages.

The scale is quiet on purpose. `bold-trade` shouts at 5.88:1; this page is a sign, not a poster.

| | 1440 | 390 | 320 |
|---|---|---|---|
| `h1` | 56px | 38px | 33px |
| `h1` on a title band | 44px | 32px | 28px |
| `h2` | 34px | 26px | 24px |
| `h3` | 21px | 21px | 19px |
| day band value | 22px | 19px | 17px |
| board and hours value | 19px | 19px | 17px |
| the phone number | 48px | 32px | 28px |
| body | 19px | 19px | 17px |
| display over body | **2.95:1** | 2.00:1 | 1.94:1 |

2.95 at 1440 sits more than twenty per cent clear of every design in the audit, which ran 3.8 to 4.9, and a long way from `bold-trade`.

**The 390 column is a decision, not what the clamps happened to produce**, because that is the column almost every customer of this shop will read. Each figure was chosen and then checked on screen:

| At 390 | Size | Why that number |
|---|---|---|
| `h1` | 38px | the floor of the clamp, not a `vw` result: at 3.9vw a 390px screen would give 15px, and an earlier draft floored it at 34px and read timid. 38px puts a 30-character promise on two lines in a 350px column with the lead and the button still above 640px |
| `h2` | 26px | 1.46 times the body, which is the smallest step that still reads as a new section when the rule above it is only 3px |
| `h3` | 21px | two points over the body on purpose. At this width the board's group names are told apart by **face and weight**, a 700 rounded sans against a 400 serif, not by size; a bigger `h3` would crowd the `h2` above it, and the checker tests that an `h2` still outranks the `h3`s under it |
| the phone number | 32px | the largest size at which `08 0000 0004` holds one line at 390 with the `nowrap` on it. It is the one figure on the page set by what must not break |
| body | 19px | Palatino has a small x-height for its size: 17px is legible indoors and thin in daylight, and 19px is what a menu is printed at. Only `ink` and `whistle` set their body larger, at 20px, and a body this size is why a 56px headline is enough at 1440 |
| `--t-small` | 16px | the floor for `--muted`, which holds 5.69:1 on straw at that size and is the smallest type on the page |

So the ratio closes from 2.95 to **2.00** on a phone. That is the page getting quieter rather than the clamp giving up: the headline drops 32 per cent while the body does not move at all, because a phone is held 30cm from the eye and the hierarchy can be carried by face and weight instead. 320 steps every figure down one notch in its own block, which is why that width is shorter than 390 rather than taller.

## The memorable thing

**The board row.** A name, a run of dots, a number. It is how a shop writes down anything with a price or a time on it, and this page never draws it for anything else.

It appears three times with a photograph in the page, and four times without one:

1. **At the foot of the hero, while the shopfront slot is empty:** one row, full width, how to find the door. It is the widest leader on the page, 629px of dots at 1440 and 221px at 390, and it is the only one of the four that goes when a photograph arrives.
2. **The day band, straight under it and still in the first screen at 1440:** four rows on cream, two columns of two above 62em and one column below it, the day from the grinder going on at 6:30 to the doors shutting at 3. It runs the whole width of the page, the same as the shopfront line above it, and it is deliberately **not** a card beside the headline: `bold-trade` opens with a headline left and a panel of name-and-value rows top right, and these two designs are the shop window, so this one opens on the field with nothing beside the promise but the way in.
3. **The board, below the fold and structural:** ten rows in two columns, the prices of everything. Take the rows away and the section has no layout, no alignment and no reason to exist. This is the device holding a whole section up.
4. **The door:** the opening hours as a real `<table>`, the dots painted on the `th` and the label masked over them.

The rule that keeps it from becoming an eyebrow: **a run of dots only ever sits between a name and a value.** No dotted rule under a heading, no dotted border anywhere, no dots as a divider. Every other line on the page is solid and there are exactly **two weights, 1px and 3px**: 1px under every row, 3px for everything structural (the top bar, the board's group rules, the closing section, the hours caption, the shopfront band, the day band's mulberry cap and the footer). The focus ring is a 3px outline, which is the same weight on purpose.

**What the leader does when a name is too long for its row.** This is the part that decides whether the device is real, and the answer is different at each width because the arithmetic is:

| Width | What happens |
|---|---|
| 1440 | every row is one line, and the dot runs are 80 to 296px, plus the band's 629px |
| 390 | every sample name is one line, and the runs are 26 to 134px, plus the band's 221px. A board name past about 29 characters wraps, and then the leader is a stub beside the first line: keep them under 29, or shorten the value |
| 320 | **the row stacks on purpose.** The name takes its own line and the dots then run the whole column to the value under it, 171 to 234px, which is the longest leader on the page. The hours table is the exception: a table that stops being a table stops being read as one, so its cells stay cells, the dots come off below 22.5em and the value goes to the right edge. Two of the three leaders hold at 320, and none of them points at the wrong value |

The one other mark on the page is the **cup ring**, and it lives in `favicon.svg` only: the ring a cup leaves on paper, in mulberry on straw. It is not repeated anywhere in the page, because a circle with nothing in it is a shape, and the sign in the empty courtyard slot says more with three lines of type than it did with a ring above them.

On a second page the count starts again: one row at the foot of the title band, then the board wherever the page draws one. The 404 has it once, at the foot of its band, and nowhere else.

## Second page

Every page that is not the front page, the sample `page/index.html` and `404.html` included, is built from three parts of the front page and one thing of its own.

**The title band.** `<section id="title">` is the first thing inside `main`, where the front page has `#hero`, and it is the only place the front page's hero device appears on a second page. It is the damson field at a third of the depth, with one row of dots at its foot: `.inside` holding the `h1`, one sentence of `.say` and the same `.acts` pair as the hero (the `.go` button to the map, the `.call` link to the counter), then `.band__row`, a full-width row under a 3px paper rule, `<p class="band__row"><span class="inside entry">…</span></p>`, carrying one fact a visitor can plan by: the sample gives `Kitchen stops …… 2:00pm`. That is the shopfront line's shape and place, the device at its smallest, and on a phone it stacks the same way. The `h1` is `--t-band`, 44px at 1440, 32px at 390, 28px at 320, between the front page's `h1` and its `h2` at every width, so the front page keeps the biggest words on the site. Nothing else goes on the band: no day card, no photo slot, no second column. `--field` is damson there, which matters only if a table is ever drawn on it; none is.

**The sections a second page may use.** Section styles in this design are keyed on the kit's section ids, so a second page reuses a style by reusing the id, once per page: `#services` for a board on straw, two groups of rows with a note and a footnote; `#about` for paragraphs beside a `.plaque` slot on oat, and a `.board__list` may sit under the paragraphs, as the sample's take-home loaves do; `#cta` for the closing field on paper, with the number, the email and a `.when` table, which is a real table with the dots on the `th`. Two to four of them, in the front page's order, so the grounds still run damson, straw, oat, paper, oat. `#hero`, the shopfront band and the day card are the front page's only. The sample second page shows the usual shape: band, board, loaves, the crowd. It carries no `data-optional`: a second page is copied whole and edited, never cut down.

**The nav.** The top bar carries the same items on every page, in the same order, and the one for the page you are on carries `aria-current="page"` and is pinned: a paper card inside a 2px damson keyline, in the display face, no underline, `.awning__nav a[aria-current="page"]`. The front page has no item of its own, so nothing is pinned there. `The menu` is the sample second page's item and carries `data-sample-page` on all three pages, so that the marker is part of the item wherever the item is and the three bars stay one shape. Inside this folder the item is what keeps the sample page reachable, which the checker asks of every page. In a site being filled it is the one item pointing at a page `site/` does not have, because `page/` is not copied, so step 1 of `templates/README.md` deletes it from the front page and the 404 as they are copied. A filled site starts with two items in the bar, and the third arrives the day a real page does, written under **Adding a page** below and carrying no marker. Links are relative and resolved from the page's own folder: the front page writes `#services` and `page/`; the second page writes `../#services`, `./` for itself, `../styles.css` and `../favicon.svg`; the 404 is the one exception: it writes root-relative links only (`/styles.css`, `/favicon.svg`, `/#services`, `/page/`, `/` for home), because a host serves `404.html` at whatever depth the missing address had, so a relative link on it resolves against `/gallery/` or `/menu/typo/` and lands nowhere; the font needs nothing, since `styles.css` reaches it by its own relative `url()`. Three items fit one line at 320 on every page, pinned one included; the bar wraps past that.

**The 404.** `404.html` at the folder root, `<title>` "Page not found · The Corner Grind", `<meta name="robots" content="noindex">`, no meta refresh, and the same top bar and footer as every other page. The band with the `lost` class, which stretches it to fill the window so the row sits at the foot of the screen the way the shopfront line sits at the foot of the hero: the `h1`, one sentence with the link home in it, the map button and the counter, and the shopfront line as the row, because how to find the door is the one true thing a lost visitor needs. Nothing else, and no photo slot, so both states are the same page.

**Adding a page.** Copy `page/index.html` to `site/<slug>/index.html` and rename nothing else: the links in it are already relative to a folder one level down. Then, in it, the `<title>`, the meta description, the Open Graph title and description, the `h1`, the lead, the band row and every section. Keep the head, the top bar and the footer byte for byte apart from the nav, which changes on every page in the same breath: the new item goes into the bar in `site/index.html`, in `site/404.html` root-relative as `/<slug>/`, and in the page itself, where it is the item carrying `aria-current="page"` and the `href` `./`. On the first page added it is the bar's first item, the sample's having gone in the build, and the words in it are the page's name, not `The menu`; `data-sample-page` comes off it as you rename it, because it marked the sample and this is a real page. `404.html` itself is already in `site/`: `build` copies it on the first day, second page or not. The checker compares the head, the top bar and the footer across pages and warns when they drift, so an item added to one page and not the others is caught. `styles.css` needs nothing added: the band, the pinned item and every section a second page may use are already in it.

## Motion

**None.** Zero transition and zero animation declarations in `styles.css`, which is a decision and not an oversight.

A shop page is read in ten seconds by somebody standing on a footpath deciding whether to come in, and nothing on it is improved by arriving late. Hover and focus are designed and instant: the button swaps to mulberry with cream type, links thicken their underline, and every focusable takes a 3px outline at 3px offset, cream inside the hero and mulberry everywhere else. Because nothing moves, there is nothing for `prefers-reduced-motion` to switch off, and the page behaves identically whether or not it is set.

If you add motion later, replace this note first, keep it to three declarations, and say what each one does: `node tools/check.mjs` counts them against this section.

## Notes

- **No JavaScript at all.** The layout, the two photo states and the top bar are CSS. Nothing here can break in a browser nobody tested.
- **No `:has()`, no container queries, no modern CSS the page depends on.** The only recent property is `text-wrap: balance` on the headings, which older browsers ignore and which costs nothing when they do. Both photo states are ordinary CSS, because the empty state paints rather than reflows.
- **One warning the checker prints, and the answer.** *"3 nowrap rules"* are `.entry__val`, `.when td` and the big phone number: the three places a value must not break across lines. The longest is `6:30am to 3pm` at 13 characters, and the checker's own note is that nowrap is safe on a short label and a blocker on anything that can grow. If you put a long phrase in a value, take the nowrap off that rule rather than letting the row push the page sideways at 320. There is no page-length warning: **4,008px at 390 and 4,042px at 320**, against a 4,500 ceiling and a 4,050 flag. That is 40px of headroom at 320, so a fifth section or a sixth board row will cross it; the warning is not a failure, but re-read this line before adding one.
- **Line length, and the yardstick that matters.** The checker measures the real glyph widths of the face that renders, not a half-em guess, and Palatino is narrower than the guess: it reads about 6 per cent more characters a line than the arithmetic does. Measured that way, the six paragraphs run **55 to 68 characters at 1440** and 36 to 43 at 320. The widest is the board's footnote, capped at `33rem` for exactly this reason: at `36rem` it measured 76 and blocked the whole design. If you widen a prose cap, re-run the checker rather than counting characters by hand.
- **The hours table is a real table**, with a `<caption>`, `scope="row"` and the times in the cells, so a screen reader reads "Monday to Friday, 6:30am to 3pm" and not a row of dots. The dots there are a background image on the `th`, masked by the label's own background, which is why `--field` is redeclared on every section: it is the colour the label paints over the dots. Below 22.5em the dots come off and the value moves to the right edge, because a day name wraps at 288px and a leader that runs under the second line points at a value on the first. The cells stay cells at every width: `display: block` on a `th` is how a table stops being announced as a table.
- **The primary action is the door, not the phone.** For a shop, "where are you" is the first question and "are you open" is the second; the phone is the third. So the button is the map, the `tel:` link sits beside it, and both are inside the first screen on a phone. The number is then given three times: hero, the door, the footer.
- **The about section is centred at 1440**, not flush left like the rest of the page: a 20rem sign, the token gap, and a 33rem text column, which comes to 904px inside a 1120px container. It is centred rather than packed left because 33rem is the widest this body face may run, and packing it left leaves 216px of nothing at the right edge. The oat ground makes it read as an inset panel, which is the point.
- Section ids are the kit's own (`hero`, `services`, `about`, `cta`, `contact`) so the top bar links and the build step resolve, even though nothing on the page is headed "Services" or "About". A second page reuses them for the same reason, and adds `title` for its band.
- **Both other pages were measured the same way as the front page**, empty and with a stand-in photograph, at 1440, 390 and 320: no sideways scroll on any of the six renderings, every piece of type on the band above 4.5:1 (paper on damson 13.17, the row's pale name 7.78, the pinned nav item 13.17, the map button 13.17 with its paper against damson), the second page 3,755px tall at 390 and 3,634px at 320 in both states, because the cabinet slot holds its 4:5 frame either way, and the 404 1,005px and 1,013px.
