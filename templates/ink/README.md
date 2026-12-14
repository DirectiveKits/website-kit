# ink

The barbershop page as a printed sheet. One piece of paper, trimmed down both
sides, ruled rather than tinted, with the shop's name set vertically down the
margin the way a name runs down a book's spine. Sample business inside:
**Cutthroat Barbers**, a fictional three-chair shop on Brunswick Street,
Fitzroy. Ships in the no-photo state and is finished that way.

Five sections: the title page, the tariff, the visit, Jamie, and the closing
plate, plus a footer that is the address. There is no problem section, because
the problem is a marginal note beside the price list, and no proof section,
because one customer's line is a marginal too.

Three pages ship in the folder: the front page in `index.html`, a sample second
page at `page/index.html` (the hot-towel shave), and `404.html` at the root for
every address that is not a page. All three share one `styles.css`, one masthead
and one footer. **## Second page** says what the band is, which leaves a second
page may use, how the masthead marks the page you are on, and what to copy when
a page is added.

## Replace these

Every sample detail on the page, as the literal words that ship, so that
`node tools/check.mjs` can grep the finished site for each one and block while
any of them survives. The grep is case-sensitive, so the case here is the case
on the page. Nothing in this table is a label: every cell in the first column is
a string that has to be gone. **The lengths that go with these live under
`## Type`**, where the checker does not read them, because a column of words
like `Quote` or `Heading` greps a real page and blocks it for saying an ordinary
thing.

| Sample | Where |
|---|---|
| Cutthroat Barbers | `<title>`, Open Graph title, the masthead, the copyright line, the `aria-label` in `favicon.svg`, and the first comment line of `styles.css`. Change the comment too, since the file is public, though the checker skips comments |
| CUTTHROAT | the spine, twice: the hero and the closing plate. Uppercase in the markup, not by `text-transform`, so the grep finds it |
| the price is on the wall | the rest of the `<title>` and of the Open Graph title |
| Nothing here costs more than the wall says. | the `h1`, and the Open Graph description opens with it |
| The board on the wall is the whole price list | the meta description and the hero lead |
| Cuts, fades, beard trims and hot-towel shaves | the meta description and the hero lead |
| 03 0000 0017 | shown four times: masthead, hero, closing plate, footer |
| tel:+61300000017 | the four links behind those |
| hello@cutthroatbarbers.example | once, carrying a `?subject=` |
| cutthroatbarbers.example/book | the three Book a chair links |
| instagram.com/cutthroatfitzroy | footer |
| 228 Brunswick Street, Fitzroy | the particulars |
| 228 Brunswick Street | the footer heading |
| Fitzroy VIC 3065 | the footer address line |
| 228+Brunswick+Street+Fitzroy+VIC+3065 | the query in the Google Maps link |
| 2016, and the same three chairs | the particulars |
| One chair kept free, every day we open | the particulars |
| Card or cash, the same figure either way | the particulars |
| The tariff, unchanged since 2023 | the tariff `h2` |
| Nobody wants to book a haircut three weeks out | the marginal beside it |
| the board does not change on a Saturday | the same marginal |
| Every chair, the same figure. Card or cash. | the tariff caption |
| Scissor or clipper, washed off, finished dry. | tariff line |
| Down to the skin and blended up. Allow 45 minutes. | tariff line |
| Shaped and lined up. Oil if you want it. | tariff line |
| Both in the one sitting, about an hour. | tariff line |
| Straight razor, two hot towels, balm at the end. | tariff line |
| Tuesday to Friday, before four. | tariff line |
| Tram 11 to stop 16, then two doors up from the laundrette | the shopfront frame's caption |
| The door is the one with the list in the window. | the same caption |
| Sitting down, start to finish | the visit `h2` |
| Take the walk-in chair, or book a barber and a time online. | first turn |
| Say what you want, or say how long it has been and let the barber decide. | second turn |
| Pay what the board says. The next booking is up to you. | third turn |
| The hours painted on the door | the hours table caption |
| Same three chairs, same three barbers | the about `h2` |
| Jamie Doyle bought the chairs off the barber who trained him | about paragraph |
| kept the name on the window | about paragraph |
| Nell cuts Wednesdays and Saturdays; Ro took the shaves over in 2019. | about paragraph |
| You will be offered a coffee and that is the whole of the hospitality. | about paragraph |
| The chair you get is the one that is free | about paragraph |
| been going four years. Never booked once. | the quotation |
| That is Dex. He has never once rung ahead. | the quotation's attribution |
| Jamie, Nell and Ro. Whoever is free is the one you get. | the portrait frame's caption |
| Tuesday to Saturday. Sunday, never. | the closing plate's `h2` |
| Book a chair and a barber, or ring the shop | closing plate |
| somebody will look at the board and say how long | closing plate |
| Forty minutes, and you walk out awake. | the `h1` of the sample second page |
| Two hot towels, two passes with a straight razor | the lede under it |
| What the razor is on the board for | the heading over the shave tariff |
| Hot-towel shave | the first row of that tariff; the other three go with it |
| Forty minutes, in order | the heading over the five turns |
| The chair goes back and the first towel goes on | the first of those five turns |
| Book the razor, not the chair. | the closing plate on the second page |
| The strop hangs off the second chair | the caption in the second page plate |
| That page is not on the board. | the `h1` of `404.html` |
| The address you asked for has gone | the sentence under it, which carries the link home |
| The tariff | the first of four masthead items, which appear on every page |

Also swap, though they are ordinary enough words that the checker is not asked
to grep for them and block a real page that happens to use them: the six tariff
names, `Cut`, `Skin fade`, `Beard trim`, `Cut and beard`, `Hot-towel shave` and
`Under 12s`; the six figures, `$45`, `$50`, `$30`, `$65`, `$55` and `$30`; the
four particulars labels, `Opened`, `Where`, `Walk-ins` and `Paying`; the hours
rows, `Tuesday to Friday`, `Saturday`, `Sunday and Monday`, `9am to 7pm`,
`8am to 4pm` and `closed`; the bare names `Jamie`, `Nell`, `Ro` and `Dex`;
`Fitzroy`; and the year in the copyright line.

Claims that go or get replaced, never adapted: the quotation and its
attribution, the fixed price at every chair, the list unchanged since 2023, the
chair kept free for walk-ins every day, the tram number and the laundrette,
2016, buying the chairs off the barber who trained him, and Ro taking the shaves
over in 2019. Each of those is a promise somebody can be held to.

Curly quotes and apostrophes are used throughout (`&#8217;`, `&#8220;`,
`&#8221;`) and both faces carry them. Type them, do not go back to straight
ones.

The last line of the footer names the two typefaces. That is a colophon, and it
is true of the design as it ships. Change it if you change a face, or delete the
sentence after the copyright and keep the rest.

## Optional sections

`about` carries `data-optional`, and the footer has no nav links, so nothing
else has to change when it goes. `hero`, `services`, `how` and `cta` stay: they
are the promise, the prices, the hours and the number.

Deleting `about` also deletes the second photo slot and the one quotation, and
it takes nine rows out of **Replace these** with it. The checker now reads this
README against the markup, so when you cut the section, cut those nine rows and
the mention of `about` in this paragraph in the same edit. I rendered it:
`node tools/check.mjs --design` on the cut-down folder says **SITE READY, four
sections**, 3,178px at 390 and 3,495px at 320 empty, 3,308px and 3,547px with a
photograph in the one remaining slot. Nothing is positioned against the section
above it, so no rule is left floating.

`how` is deliberately **not** optional, because it carries the hours table. If a
brief has no visit to describe, keep the section, delete the `<ol class="turns">`
and rewrite the heading to name the hours instead of the steps. The stylesheet
knows about that path: `#how:not(:has(.turns)) .head` drops the heading into the
measure so the hours sit beside it, the way the tariff's heading sits beside its
marginal, instead of leaving the hours stranded in the right third. I rendered
that too, with the heading changed to "The door is open at nine": SITE READY,
3,336px at 1440 and 3,503px at 390, and the section is a heading and a table
side by side ruled to the same depth
(`redesign-2026-09-12/pair4-shots/ink-noturns-1440-fold.png`).

## Photo slots

Two, both shipping empty (`is-empty`, no `<img>`); fill per step 5 of
`templates/README.md`.

| Slot | `data-photo` | Aspect | Where | Empty | Filled |
|---|---|---|---|---|---|
| The shopfront | `shopfront` | 12:5 | under the tariff. **Empty it is the measure wide; with a photograph in it spans the whole type area**, so a caption is never a short line under a long rule | the frame is a ruled panel and its caption **is** the content: the directions, set in the display face at lead size. Nothing is hidden, nothing is stranded | the photograph goes in above the caption, `aspect-ratio: 12 / 5`, `object-fit: cover`; the caption drops to the text face at small size and becomes a caption |
| The three of them | `chairs` | 4:5, and 3:2 below 62em | the note column beside the about text | the same: a ruled column with the three names in it, stretched to the depth of the text beside it so the two columns rule to the same line | `aspect-ratio: 4 / 5`, `object-fit: cover`, capped at `max-width: 18rem` so the filled frame never outgrows the text column beside it |
| The strop and the towels | `razor` | 12:5 | the second page, under the shave tariff, and it behaves exactly as the shopfront does: the measure wide while it is empty, the whole type area once a photograph lands | the same ruled panel whose caption is the content, this time the directions to the second chair | the same `aspect-ratio: 12 / 5` and `object-fit: cover` |

**Neither figure is ever `display: none`, at any width**, and there is no hidden
stand-in element left in the markup when the photograph arrives: the caption
simply changes face and size. That is the answer to the defect the library audit
found in fifteen of nineteen designs.

No type sits over either photograph, at any width, so neither needs a scrim.
Keep it that way: if you move a heading onto a photograph, put a scrim under it
that holds 4.5:1 and re-run the checker, which measures the pixels actually
painted behind the words.

## Images

What a picture has to be to sit in this design, and three words to hand to a
photo search or an image tool. The mood words describe the picture, never the
business.

| Slot | Ratio | Crop to | What the CSS does |
|---|---|---|---|
| `shopfront` | 12:5 at every width | a wide strip: the door, the window and the list in it, shot square-on from across the footpath. Nothing important in the top or bottom sixth | the image is `object-fit: cover` at 100% inside a `12 / 5` box, so a photograph of the wrong shape is cropped through the middle, never squashed. The frame widens from 480px to 990px at 1440 the moment the photograph lands |
| `razor` | 12:5 at every width | a wide strip of the second chair with the strop hanging off it and the towel cabinet behind, shot square-on. Nothing important in the top or bottom sixth | the same: `object-fit: cover` inside a `12 / 5` box, and the frame widens to the full type area the moment the photograph lands |
| `chairs` | 4:5, and 3:2 below 62em | 4:5, the three of them standing at the chairs, taken from about chest height with the mirrors behind. Crop so the group still reads when the bottom third goes | `aspect-ratio: 4 / 5` at 62em and up inside an 18rem column, which is 288 by 360px at 1440 — tight for three faces, so shoot closer than you think; below 62em the ratio becomes `3 / 2` and the browser re-crops the same file into a wide group shot, which is what keeps the filled phone page inside the height ceiling |

**Mood:** afternoon light, shop open, nobody posing.

One honest photograph of the actual door beats anything else you can put in the
first slot, because the first slot is directions. If there is none yet, leave
both empty: the frames were drawn to hold words.

## Social card

The picture that appears when somebody sends the link, 1200 by 630, drawn by `node tools/social-card.mjs` from the tokens below and the words already on the page. It uses no photograph: type on this design's own colours.

- Ground: bg
- Device: bar

A warm paper, `#f3eced`, with the faint mauve bias of a stock that has been through a press before, and the printing blue `#1b4a66` as the bar along the top edge, the second printing colour the page sets its rules and its tariff in. The name sets in Bodoni Moda at the top left in the warm black, the promise under it in the same Didone at the largest size that sets inside the card, and the foot carries the words on the page's button, "Book a chair", in the blue. No rule, no panel and no shopfront: on the card the type is the whole of it, which is the same bargain the page's shopfront panel makes when it says a photograph is what goes there.

A real photograph of the shopfront beats it: the window at closing time, cropped to 1200 by 630. `build`'s image step says how to use one instead. The card is what ships until there is one.

`apple-touch-icon.png` is drawn in the same run, 180 by 180, from `favicon.svg`: the icon iOS puts on the home screen, where without it the phone saves a picture of the page instead. Redraw it whenever the favicon changes.

## Tokens you may change

At the top of `styles.css`. Floors are the contract's: 4.5:1 text, 3:1 buttons
and non-text marks. Shipped ratios in brackets, all of them computed from the
hex rather than guessed; re-run `node tools/check.mjs` after any change, because
it reads the colour actually painted behind every line.

| Token | Sample | Change | Floor |
|---|---|---|---|
| `--bg` | `#f3eced` | yes, but keep it a paper: near-white, uncoated, warm, with the faint mauve bias of a stock that has been through a press before. A cool grey turns the page into a document | 4.5:1 against `--ink` (16.05) and `--muted` (6.42) |
| `--ink` | `#14120f` | yes, if the logo's dark is different. It is the type, the rules and the closing plate. Keep it a warm black rather than `#000`, which is what the old version of this design used | as above |
| `--accent` | `#1b4a66` | yes, from the logo or the brief, but keep it a second *printing* colour: a named ink, dark enough to set type in, at a hue nobody else in the library holds | 4.5:1 against `--bg` (8.13) and against `--accent-ink` (8.13) |
| `--accent-ink` | `#f3eced` | with `--accent`; it is the type sitting on the button | as above |
| `--muted` | `#5b5449` | only if you know why; the second voice, on the tariff lines, the imprint labels and the marginals | 4.5:1 on `--bg` (6.42) |
| `--rule` | `#8a8375` | rarely. It draws every hairline, the trim down both sides of the sheet, and it is also the second voice **on** the closing plate | 3:1 on `--bg` (3.23) as a mark, and 4.5:1 on `--ink` (4.97) where it carries words |

The second colour is **Prussian blue**, the pigment engravers and letterpress
printers have used since 1706. It is here because it is a printing ink with a
name and a date, which is this page's whole argument, and because nothing else
in the library holds a blue as its accent. Measured in CIELAB hue, this accent
sits at 255 degrees; the nearest of the other eight is groundwork's olive at 128,
a distance of 128. The other eight run 3, 15, 38, 46, 77, 93, 126 and 359
degrees, four of them inside a sixteen-degree crimson band that this design used
to sit in. If you retune the accent, keep it thirty degrees clear of all of
those.

There is no `--tint`. The contract lists one and this design does not declare
it, because the sheet is one piece of paper from the masthead to the copyright
line: the sections are separated by rules, not by alternating colour fields.
That is the whole argument of the page, and it is the one thing here that is
different from thirteen of the nineteen designs the audit measured. If you paint
a section a second colour you will get a stripe, and the page stops being a
sheet.

The paper is a decision as much as the ink, and its reason is separation. Eight
of the nine designs in the relaunch set are a page of warm near-white, and the
cross-review found nine pairs of them inside 4 ΔE of each other. `#f3eced` is
the one sheet that is nobody else's. Measured in ΔE2000 against the other eight
grounds: 4.92 from whistle, 6.15 from tempo, 6.56 from marquee, 6.76 from
bold-trade, 8.54 from field, 8.85 from groundwork, 8.86 from warm-local. The
cross-review's own implementation puts the nearest at 6.2; both numbers are well
clear. Anything under about 2.3 is the same sheet by another name, so if you
retune the paper, keep it that far from the others.

**The spot colour prints on two things only: a figure you pay, and a control you
tap.** The six prices, the three Book buttons, the phone links, the three turn
numerals and the focus ring. Nothing decorative is blue. Give it to anything
else and the page stops telling a visitor where the money and the taps are.

`--accent` on `--ink` is **1.97:1**, so the spot never prints on the closing
plate: the button there is paper on ink, and `.leaf--plate :focus-visible`
switches the ring to paper as well. If you change `--accent`, do not undo
that.

The four measurements under `/* The sheet's own measurements */` — `--pad`,
`--margin`, `--gutter` and `--measure` — are the page grid. Change `--measure`
and every paragraph on the page changes width together; change `--margin` and
the spine, the turn numerals and every rule's left end move together. Leave the
type and spacing scales.

## Type

Two families that disagree about what type is for.

**Display: Bodoni Moda**, a Didone by Owen Earl at indestructible type\*, under
the SIL Open Font License 1.1 (`bodonimoda-OFL.txt` in this folder, which stays
with the font wherever it goes). It is self-hosted and subset:
`bodonimoda-subset.woff2`, **28,120 bytes**, 396 glyphs, with the optical-size
axis instanced at 72 (the display cut) and the **weight axis kept live from 400
to 900**. The subset holds Latin basic, **all of Latin-1 and all of Latin
Extended-A**, the curly quotes, both dashes, the ellipsis,
`© ® ™ ° ± × ÷ £ € ¥ ¢`, the guillemets and the bullets. Probed glyph by glyph
against the cmap: nothing on that list falls back, so `Ł`, `Ş`, `Ő` or `Č` in a
business name will not fall back mid-word, which is the mistake the marquee
review found in another design.

It is self-hosted because the face it needs does not exist on a plain machine.
The fallback stack is `"Bodoni MT", Didot, "Playfair Display", Georgia, serif`:
Bodoni MT arrives with Microsoft Office and not with Windows, Didot is on macOS
and iOS and not on Windows. On Android and Linux there is no Didone at all and
**both stacks fall through to the system serif, so the display face and the body
face collapse into one family** — that collapse is what the 28 KB buys, and it
is why the file is not optional. Rendered with the font file deliberately
broken, this machine falls back to Bodoni MT and the page still looks like
itself (`redesign-2026-09-12/pair4-shots/ink-fallback-1440.png`).

The axis is declared 400 to 900 and the page renders **three** of those weights:
400 on the empty frames' captions, 700 on the headings, the wordmark in the
masthead, the buttons, the tariff names and the figures, and 800 on the two
spines. One file, three voices, one request.

**Body: Constantia**, with `Iowan Old Style` and `Charter` for macOS and iOS and
Georgia behind them. A humanist screen serif with wedge serifs, low contrast and
a small x-height, drawn for 10pt text; it disagrees with the Didone at every
point where a Didone has an opinion. Probed by canvas width on this Windows
machine the body really renders Constantia, and no other design in the nine uses
it, a serif body, or this stack. Its figures are old-style by default, so `2016`
in the imprint has descending digits and reads as a date; the tariff overrides
that with `font-variant-numeric: lining-nums tabular-nums`, so the six prices
line up on their right edge. The imprint labels are set in Constantia rather
than the Didone, because an `opsz 72` display cut at 15px is being used four and
a half times smaller than the size it was drawn for; the one place the Didone
still runs small is the two small buttons at 17px, which is deliberate — a
control is a control, and it sits next to the 17px phone link in the same face.

The scale, measured:

| | 1440 | 390 | 320 |
|---|---|---|---|
| `h1`, and the closing statement | 74.9px | 40px, 24px | 40px, 24px |
| band `h1`, second page and 404 | 56px | 32px | 32px |
| band spine | 36px | 28px | 28px |
| hero spine | 46px | 38px | 38px |
| `h2` | 40px | 24px | 24px |
| price figure | 32px | 24px | 24px |
| plate spine | 30px | 24px | 24px |
| lead | 22px | 19px | 19px |
| body | 20px | 17px | 17px |
| button, phone link | 18px, 17px | 18px, 17px | 18px, 17px |
| small | 15px | 15px | 15px |
| display over body | **3.74:1** | 2.35:1 | 2.35:1 |

Ten distinct sizes render at 1440 and nine at 390. The closing statement takes
the title's own size from 62em up, which is why the table pairs them: the back
of the sheet answers the front, and reusing the size rather than inventing an
eleventh is what keeps the count at ten. The 3.74 is the number that
matters and it is deliberate: measured live across the nine designs, the
h1-to-body ratios are 2.82, 2.95, 3.00, 4.60, 5.88, 7.29, 8.89 and 9.36, and
3.74 is the only gap wider than twenty per cent at both ends (24.7% above 3.00,
23.0% below 4.60). It is also the right number for the idea. Four of the other
designs open with a headline between 92px and 158px; a printed title page does
not shout, it sets the title at about four times the text and gives the rest of
the fold to the imprint. Raise the `h1` past about 90px and the spine and the
particulars fall below the fold at 1440, which is the one thing this page cannot
afford, because the spine is the idea.

The body runs 17px on a phone, 18px from 48em and 20px from 62em. Twenty is
generous, and Constantia needs it: its x-height is small enough that 17px reads
like 15px in another face.

**The phone scale is its own decision, not the leftovers of the desktop one.**
Most of the visitors to a Fitzroy barbershop arrive at 390px, so the numbers in
the 390 column were chosen first and then checked against 1440, not the other
way round. Three of them are set rather than clamped: the `h1` floors at **40px**
because the fold has to hold the promise, the lead and the two controls, and a
larger one pushes the buttons off the first screen; the `h2` is **24px** so the
step from the body is a fifth and not a tenth; and the price figure is **24px**,
the same as the `h2`, so the tariff reads as a table of headings rather than a
paragraph with numbers in it. The resulting display-over-body figure at 390 is
**2.35:1**, which is deliberately flatter than the desktop 3.74: a 40px Didone
on a 312px column is already the loudest thing on the screen, and pushing it
further costs the fold. The one consequence rather than a choice is the spine,
which floors at 38px because that is the largest size whose nine letters fit the
depth of the row beside them.

**On the house cadence.** Decision 30 asks for two-part declarative headlines,
and the cross-review found five of the nine relaunch designs speaking in that
rhythm. This one **deliberately breaks it**: the `h1` is a single clause
("Nothing here costs more than the wall says.") and the about heading is a
repetition rather than a pair ("Same three chairs, same three barbers"). The
two-part cadence is kept where it belongs to the business rather than to the
house, on the closing plate: "Tuesday to Saturday. Sunday, never."

### How long each thing can be

The contract the copy is written to. Counts are characters, spaces included,
taken from the markup rather than estimated, and **every top in this table has
been rendered at 320 with both photo slots filled**. This table lives here,
under **Type**, and not under **Replace these**, because the checker greps the
first column of that table across a finished site.

| Slot | Ships as | Count | Works between |
|---|---|---|---|
| Business name | Cutthroat Barbers | 17 | 8–26. Longer and the masthead wraps to two lines, which is tidy but costs 30px |
| The spine | CUTTHROAT | 9 | **4–11 characters.** It is `nowrap` in a vertical box, so its length is the height of the hero's first row, and every character past nine costs about 22px of phone page. Measured at eleven with both photographs in: 4,239px at 320 empty, 4,433px filled, and the checker says SITE READY. Twelve renders without colliding with anything, at 4,480px filled, but that is 20px under the ceiling and outside the supported range. Use the short form of the name |
| Band `h1` | Forty minutes, and you walk out awake. | 38 | 24–48. It is set at 56px on a 22ch column and takes two lines at 1440; past 48 it takes three and the spine has to stretch to meet them |
| Band lede | Two hot towels, two passes with a straight razor… | 137 | 80–150 |
| Band particular | Who shaves / Ro, most days; Jamie on a Saturday | 9–47 | 4–55. Two rows on the band, where the title page has four |
| Masthead item | The tariff | 9–11 | 4–14. Four of them, on every page |
| Page title | Cutthroat Barbers, then the promise | 52 | 40–58 |
| Meta description | Three chairs on Brunswick Street… | 149 | 70–155 |
| Open Graph description | Nothing here costs more than the wall says… | 127 | 70–150 |
| The promise, the `h1` | Nothing here costs more than the wall says. | 43 | 28–46 |
| Hero lead | The board on the wall is the whole price list… | 120 | 90–120 |
| Book button | Book a chair | 12 | 8–18 |
| Phone link | Ring 03 0000 0017 | 17 | 10–22 |
| Particulars label | Opened, Where, Walk-ins, Paying | 5–8 | 4–12, four of them |
| Particulars line | One chair kept free, every day we open | 29–40 | 16–44 |
| Section headings | The tariff, unchanged since 2023 | 20–37 | 18–38, five of them including the footer |
| The marginal note | Nobody wants to book a haircut three weeks out… | 132 | 80–130 in a page that is otherwise at its shipped lengths. One only: a second marginal turns the note column into a sidebar |
| Tariff caption | Every chair, the same figure. Card or cash. | 43 | 24–50 |
| Tariff name | Hot-towel shave | 3–15 | 3–16, six of them |
| Tariff line | Down to the skin and blended up. Allow 45 minutes. | 31–50 | 20–58, one line each. Past 52 the note wraps to a third line at 320 and the six rows cost about 24px each |
| Price figure | $45 | 3 | 2–6, set `nowrap` and right-aligned on a shared edge |
| Turn | Say what you want, or say how long it has been… | 55, 59, 73 | 40–70, three of them, and deliberately three different lengths |
| Hours caption | The hours painted on the door | 29 | 14–34 |
| About paragraphs | Jamie Doyle bought the chairs off the barber… | 163 and 156 | 100–172, two of them. Different lengths on purpose |
| Quotation | I’ve been going four years. Never booked once. | 46 | 28–50. Short is the point: it is set in the display face, and a long one sets four lines of Didone in a 480px column |
| Quotation attribution | That is Dex. He has never once rung ahead. | 42 | 10–48. A sentence, not a name and a qualifier: six of the nine designs write "Firstname, [qualifier]" and this one does not |
| Shopfront caption | Tram 11 to stop 16, then two doors up… | 107 | 60–113 |
| Portrait caption | Jamie, Nell and Ro. Whoever is free is the one you get. | 55 | 30–62 |
| Closing lead | Book a chair and a barber, or ring the shop… | 97 | 70–100 |
| Footer address | Fitzroy VIC 3065 | 16 | 10–30. The street is the heading above it, so this line is the locality |

**These are per-slot, not a budget.** The shipped page is 4,390px at 320 with
both photographs in, so there are about 110px of headroom, which is four or five
extra lines of text in the whole page. Every top above has been rendered on its
own; taking all of them to their top at once, with an eleven-character wordmark
as well, measures **4,506px at 320 filled**, six pixels over the ceiling, which
the checker reports as a warning and not a blocker. If you run long in one
place, run short in another, or leave the portrait slot empty, which buys 195px.

## The memorable thing

**The spine, and the margin it lives in.** The shop's name set vertically,
reading bottom to top, in the sheet's left margin. It is the only vertical type
on the page and it appears **twice**:

0. **Every page that is not the front page**, in its title band: the same spine
   in the same margin with the same inked edge, 6px instead of 10 and 36px
   instead of 46, so a visitor who lands on a second page or on the 404 meets
   the one thing this design is before they read a word. It is the device at
   the size of a running head, and it is the only thing on those pages that is
   not ordinary type.

1. **The hero**, above the fold at every width: the spine stands in the margin
   beside the lead, the buttons and a four-row imprint, and the `h1` runs across
   the whole type area *above* it. That arrangement is the fix for the defect
   the library audit named: in the old version the spine and the headline shared
   forty pixels of gutter at 390 and neither could be read. They are never in
   the same horizontal space now, at any width, because the spine's companion is
   always small type. Only this spine sets a depth (`min-height: 7.3em`), and it
   sets it for the hero alone.
2. **The closing plate**, below the fold: the same wordmark reversed out of the
   ink field, in the same margin column, on the same line, at 30px rather than
   46 so it takes its height from the plate's own text instead of dictating it.
   The closing statement beside it is set at the title's size from 62em up, so
   the words cross the plate instead of sitting in its top left corner and the
   back of the sheet answers the front. Measured at 1440, the plate's two
   columns are 306px and 306px. Take the spine away and the plate is a black
   band with a paragraph in it.

**And one mark that is not made of letters.** A solid 10px ink rule stands down
the left edge of the margin beside the hero's spine, 6px below 62em: the inked
edge of a press sheet. It is there because the cross-review rendered all nine
heroes with every glyph made transparent and this was the only design that could
not be named at either width — a spine made of type disappears when the type
does. With the rule in, the hero reads as a tall solid bar with a hairline foot,
a blue block butted against it and one heavy rule above, which is nobody else's
silhouette. Rendered and checked at both widths
(`pair4-shots/ink-blind-1440.png`, `ink-blind-390.png`). It is one mark and not
a second device: it is drawn on the spine itself, as a border, so it survives
forced colours like every other rule here, and it is the only element on the
page that is neither type nor a hairline.

The **margin** is the structural half, and it is what makes the device more than
an ornament. Every section is the same three-column grid — margin, measure,
notes — and everything on the page lands on one of five lines. Measured at 1440:

```
136        313.1              793.1  840.7                   1304
|  margin  |     measure      |  gut  |        notes         |
```

The title, the spine and the turns start at 136. The lead, every heading, the
tariff, the empty shopfront frame, the about text, the footer address and the
closing statement start at 313.1 and, where they are measure-wide, end at 793.1.
The imprint, the tariff's marginal, the hours table, the portrait frame and the
footer's contact lines start at 840.7. Three things stop short of 1304 on
purpose, all of them caps and all of them named here: the 26rem cap on the notes
column takes the marginal, the hours and the contact lines to 1256.7, the 18rem
cap takes the portrait frame to 1128.7, and the same 26rem cap takes the
colophon line to 729.1. Nothing else is off a line. Delete the margin and the
turn numerals have nowhere to sit, the spine has no column and the rules have no
left end.

Two rules do not start at 136, and they are the two heaviest: the closing
plate's and the footer's, at 113 and 112, because those two run to the trim
rather than to the type area. They are the edge of the sheet, not a division
inside it.

Because every row is a grid row and nothing is `align-items: start`, **the two
columns of a row are always the same height**: the notes column is stretched and
ruled down its inside edge rather than left to end wherever its text ends.
Measured at 1440 in the state the design ships in: the turns and the hours table
255px each, the about text and the portrait frame 366px each, the footer address
and the contact lines 126px each, the plate's spine and its text 209px each.
With a photograph in every slot the numbers change and the pairs stay equal.
That is the answer to the 378px and 261px voids two earlier reviews found beside
a filled photo slot.

The one place a column is much taller than its content is the tariff's marginal,
which is ruled down 726px beside about 60px of text, because the note annotates
the whole price list and a marginal rule in print runs the depth of what it
annotates. That is the intention; if you disagree, take `grid-row: 1 / span 2`
off `p.note` and the rule stops beside the heading.

### The rules

Three weights, three jobs, and nothing on this page is a rule that separates
nothing:

- **1px `--rule`, 17 declarations.** Divides entries inside a block — tariff
  rows, hours rows, turns, contact lines, the four particulars — and draws the
  vertical edges of the margin and the notes column, and the trim down both
  sides of the sheet.
- **1px `--ink`, 1 declaration.** Between one section and the next. It is the
  only thing that separates sections, because the sheet never changes colour.
- **3px `--ink`, 8 declarations.** Opens or closes a block: under the masthead,
  above and below the tariff, above the quotation, above each photo frame, above
  the closing plate and above the footer.

No tick, no numeral off a sequence, no shape as filler. The three numerals in
the margin of the visit section are the only numbered thing on the page, because
the three turns are the only sequence.

Some of those rules run past the words on them. Measured at 1440 from the last
glyph to the right edge of the rule: the footer's three contact lines leave 328,
306 and 133px, the three particulars lines 226, 215 and 168px, the hours caption
219px and the tariff caption 212px. Those are short labels on a ruled list,
which is what a printed list looks like; the rules are capped at 26rem so that
they stop on the same line as each other rather than running to the trim. If you
want them tighter, drop the cap, and the columns will stop ruling to the same
depth.

## Second page

Every page that is not the front page, the sample `page/index.html` and
`404.html` included, is built from three parts of the front page and one thing
of its own.

**The title band.** `<section id="title" class="leaf leaf--band">` is the first
thing inside `main`, where the front page has the title page. It is the title
page again at the size of a running head: the same spine standing in the same
margin with the same inked edge on it, 6px of solid ink instead of 10 and set
at 36px instead of 46, the `h1` across the type area beside it, the lede and
the two actions under it, and a two-row imprint in the note column where the
title page has four. The `h1` is `--t-band`, 56px at 1440 and 32px at 390 and
320, between the front page 74.9 / 40 promise and its 40 / 24 section heads, so
the front page keeps the biggest words on the site. **There is one ground on
this design, because it is a printed sheet**: what tells the band apart from the
leaf under it is the spine, the inked edge and the 1px rule every leaf draws
between itself and the next. Nothing else goes on the band: no tariff, no plate,
no photograph.

**The leaves a second page may use.** Leaf styles here are keyed on the kit
section ids, so a second page reuses a style by reusing the id, once per page:
`#services` for a heading, a note in the margin column and a `.tariff` table
with a figure hard right, with a `.plate` under it; `#how` for the numbered
`.turns` and a `.when` table beside them; `#about` for prose, a quote and the
tall plate; `#cta` for the closing ink plate with the spine reversed out of it.
Two to four of them, in the order the sample page runs: band, tariff, turns,
plate. `#hero`, its four-row imprint and the 10px inked edge are the front
page. The sample carries no `data-optional`: a second page is copied whole and
edited, never cut down.

**The masthead.** It carries the same four items in the same order on every
page, set in the text face at small size so they read as a running head rather
than as a second wordmark. The item for the page you are on carries
`aria-current="page"` and takes **the inked edge at its smallest**: a 3px ink
rule down its left side, which is the mark the title page makes down the whole
margin, and the label moves into the display face. The front page has no item of
its own. Deleting an optional section takes its masthead item with it (`about`
is "The barbers"). Links are relative and resolved from the page own folder: the
front page writes `#services` and `page/`; the second page writes `../#services`,
`./` for itself, `../styles.css` and `../favicon.svg`. The 404 is the one
exception: it writes root-relative links only (`/styles.css`, `/favicon.svg`,
`/#services`, `/page/`, `/` for home), because a host serves `404.html` at
whatever depth the missing address had, so a relative link on it would resolve
against `/shave/typo/` and land nowhere; the font is not named in the markup, so
`styles.css` reaches it by its own relative `url()`.

**The 404.** `404.html` at the folder root, `<title>` "Page not found · Cutthroat
Barbers", `<meta name="robots" content="noindex">`, no meta refresh, and the
same masthead and footer as every other page. The band with `leaf--lost`, which
only adds air under it: the spine, the `h1`, one sentence carrying the link home
inside it, the two actions, and the imprint saying that one chair is kept free
every day the shop opens. Nothing else, and no photo slot, so both states are
the same page.

**Adding a page.** Copy `page/index.html` to `site/<slug>/index.html` and rename
nothing else: the links in it are already relative to a folder one level down.
Then replace, in it, the `<title>`, the meta description, the Open Graph title
and description, the `h1`, the lede, the imprint and every leaf; keep the head,
the masthead, the spine and the footer byte for byte apart from the `href` of
the page own masthead item. Copy `404.html` to `site/404.html` once, whether or
not there is a second page. On every page, the masthead gains the new item, and
the checker compares the head, the masthead and the footer across pages and
warns when they drift. `styles.css` needs nothing added: the band, the inked
edge on the current item and every leaf a second page may use are already in it.

## Motion

Zero transition and zero animation declarations. Nothing on this page moves,
and that is the decision, not an omission: it is a printed sheet, and paper does
not fade in. Hover and focus are still designed — the Book button swaps to ink
and paper, the phone link goes from blue to ink, and `:focus-visible` draws a
3px blue ring at 3px offset, switching to paper on the closing plate where the
blue is only 1.97:1 — they simply happen at once.

There is no `prefers-reduced-motion` block, because there is nothing for it to
turn off. Add one the moment you add anything that moves, and change the first
line of this section at the same time: the checker counts the declarations in
the stylesheet and compares them with the number written here.

## Notes

- **No JavaScript at all.** The layout, the empty photo state and the navigation
  are CSS. There is nothing here to break in a browser nobody has tested.
- **No sticky bar.** The number is reachable in four places that cannot cover
  anything: the masthead at every width, the hero button inside the first
  screen, the closing plate and the footer. All of them clear 24 by 24px, which
  the checker tests at 390.
- **`:has()` is used twice**, on `.head:has(+ .note)` so a heading that carries
  a marginal note shares its grid row with it, and on
  `#how:not(:has(.turns))` so the alternative path under **Optional sections**
  is real rather than advice. Every browser shipping since late 2023 has it; an
  older one puts the marginal in a row of its own above the heading and leaves
  the hours in the right third, which is untidy and not broken.
- **Forced colours.** Every rule on the page is a `border`, never a coloured
  background pretending to be a line, so Windows high-contrast mode keeps the
  structure. Three declarations put back what the mode would otherwise flatten:
  a `ButtonText` border on the button, a `CanvasText` border round the closing
  plate, and `CanvasText` on the spine, the prices and the turn numerals.
  Rendered at 1440 in forced colours and checked: nothing disappears.
- **The other two pages, measured.** No sideways scroll on either at 1440, 390
  or 320. `page/index.html` is 2,962px at 1440, 3,229px at 390 and 3,650px at
  320 empty, and 3,344 / 3,359 / 3,726 with a stand-in photograph in its slot;
  `404.html` is 1,114 / 1,344 / 1,484 and has no slot to fill. Read from the
  pixels actually painted, at 1440 and 390 alike: on the band the `h1`, the
  lede, the spine and both imprint lines are ink on the sheet at **16.05:1**,
  the book button is the sheet on Prussian blue at **8.13:1**, the phone link
  blue on the sheet at 8.13:1, and the current masthead item is ink on the
  sheet at 16.05:1 with the 3px inked edge beside it. Adding the masthead items
  cost the front page 43px at 390 and 85px at 320, both still inside the
  ceiling.
- **Two warnings the checker will print, and the answers.** *"2 nowrap rules"*
  are `.spine`, holding the one-word wordmark in a vertical box, and
  `.tariff td`, holding `$45`; both are short labels that must not break, and
  the spine's length limit is in the count table above. *"Page length on a
  phone: 3,820px at 390 and 4,280px at 320; with a photograph in every slot,
  4,163px and 4,475px"* — all four are inside the 4,500 ceiling, and the filled
  figure at 320 has 110px of headroom, which is what the count table's budget
  paragraph spends.
- **Line length.** Every paragraph is between 45 and 75 characters a line at
  1440, measured by the checker in the paragraph's own face rather than guessed
  from its size; prose is capped at `--measure`, 30rem, and the notes column at
  26rem, and both caps are written as `p.note` and `p.colour` so they outrank
  the blanket `.leaf p` rule and actually take effect. At 320 every paragraph is
  short of 45, because a 242px column cannot reach 45 characters at a size
  anyone can read on a tram. The checker only applies the lower bound at 1440,
  for that reason.
- **The stranger's test.** Three lines were rewritten in somebody else's words
  and the page re-rendered: the `h1` at 46 characters ("Every cut has a price,
  and the price is fixed."), the quotation at 50 ("Four years now, and I have
  never once had to book.") and its attribution at 41 ("Dex has not rung ahead
  once in four years."). `node tools/check.mjs --design` said SITE READY. The
  page grew **24px at 320**, from 4,195 to 4,219, and did not move at 390 or
  1440: the quotation gains a line at the narrow width when it goes from 46
  characters to 50, which is the cost the count table's range is there to warn
  about. The shots are `ink-stranger-desktop-fold.png` and
  `ink-stranger-phone-fold.png`.
- Section ids are the kit's own (`hero`, `services`, `how`, `about`, `cta`,
  `contact`) so a top bar added later resolves, even though the headings say
  something else entirely.
