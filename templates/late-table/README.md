# late-table

The after-dark page, built as a printed wine list. A figure column exactly `--rail` wide runs down the right-hand side of every band, with a hairline drawn along its edge, and every number the business wants a visitor to leave with hangs in it: the price of a plate, the price of a glass, the hour the door opens, the hours in the footer. Nothing else crosses into it. For wine bars, small restaurants, bistros, pubs and anywhere whose customer wants two things before they set off — what is on, and when the door opens. Sample business inside: **Maude’s**, a fictional twenty-eight seat wine bar on Smith Street, Collingwood, Melbourne. Ships in the no-photo state and is finished that way.

Three pages ship in the folder: the front page in `index.html`, a sample second page at `page/index.html` (the room, for six or more), and `404.html` at the root for every address that is not a page. All three share one `styles.css`, one top bar and one footer. **## Second page** says what the band is, which sections a second page may use, how the nav marks the page you are on, and what to copy when a page is added.

Four sections, not eight: the menu, the wine, Dana, and the last word, with the address and the hours in the footer. There is no problem section, because a person choosing where to eat tonight does not need the problem explained, and no testimonial section, because a menu with prices on it is the proof.

If the business has no list of things with numbers beside them — no menu, no prices, no hours worth printing — this is the wrong design. The figure column is the page, and a column with nothing in it is a rule down an empty margin.

## Replace these

Every sample detail that has to be gone, as the literal words that ship, so that `node tools/check.mjs` can grep the finished site for each one and block while any of them survives. Nothing in this table is a label. **The lengths that go with these live under `## Type`**, where the checker does not read them, and the ordinary words a real wine bar might legitimately keep are in the paragraph below the table rather than in it.

| Sample | Where |
|---|---|
| Maude’s | `<title>`, Open Graph title, the wordmark, the copyright line, and the `aria-label` and `<title>` in `favicon.svg`. The checker searches the stylesheet, the SVGs and the attributes as well as the visible copy |
| Maude%E2%80%99s | the same name percent-encoded inside the closing `mailto:` subject. It is its own row because a grep for `Maude’s` cannot see it, which is how a filled site could otherwise ship the template’s business name in a live email subject and still print SITE READY |
| a wine bar in Collingwood, open from five | the rest of the `<title>` and of the Open Graph title |
| A twenty-eight seat wine bar on Smith Street, Collingwood. | meta description |
| ten wines open by the glass | meta description and Open Graph description |
| A short menu. A long wine list. | the `h1` |
| Everything on this page is on tonight. | the hero rubric, the line under the promise |
| The menu is rewritten on Wednesdays | the rest of the hero rubric |
| Smith Street, Collingwood | the masthead line beside the wordmark |
| Half the room is held back for walk-ins | the line beside the hero button |
| 03 0000 0004 | shown twice, in the hero line and the closing block, and again in the footer |
| tel:+61300000004 | the three links behind those |
| hello@maudes.example | twice, once carrying a `?subject=` |
| https://maudes.example/book | the primary action: top bar, hero button, closing button |
| instagram.com/maudeswinebar | footer, as the link and as the words |
| 112 Smith Street | the footer heading and the address |
| Collingwood VIC 3066 | the address |
| 112+Smith+Street+Collingwood+VIC | the query in the map link |
| Written on a Wednesday, cooked until it is gone. | the line under the menu rubric |
| Prices in dollars, GST included. | the foot of the menu |
| Mostly Victorian, mostly low-intervention | the wine paragraph |
| Barrow Lane, 2023 | a producer and vintage under a wine |
| Ninth Hill, 2024 | a producer and vintage under a wine |
| Ellis Road, 2025 | a producer and vintage under a wine |
| Trellis Farm, 2024 | a producer and vintage under a wine |
| Old Post Road, 2022 | a producer and vintage under a wine |
| Dana Kovac | the about heading and the about paragraph |
| tastes everything before it goes on the list | the about paragraph |
| which is why there is no Pinot Grigio | the about paragraph |
| an answer that lasts until your glass is empty | the about paragraph |
| The list runs to about sixty bottles | the about paragraph |
| Maude was her grandmother. | the about paragraph |
| Last orders in the kitchen half an hour before close. | the footer line |
| Licensed venue, no under 18s. | the copyright line |
| Six of you, or all twenty-eight. | the `h1` of the sample second page |
| The long table seats ten. | the lead under it |
| Email Dana about the room | the button on the second page, twice, and the `mailto:` behind it |
| Three ways to feed a room | the heading over the per-head rows |
| Snacks at the bar | the first of seven ruled rows on the second page; the other six go with it |
| One kitchen, one list, one night | the second page heading on the night band |
| Send Dana the date | the closing heading on the second page |
| Ten seated, and a chair at each end for whoever is carrying. | the caption under the long-table plan |
| That one came off the list. | the `h1` of `404.html` |
| The address you asked for is not a page here | the sentence under it, which carries the link home |
| The door opens at five, Wednesday to Sunday | the one ruled row on the 404 |
| The menu | the first of four nav items, which appear on every page |

Also swap these, though they are ordinary enough that the checker is not asked to grep for them and block a real page for serving an ordinary dish: the six plates, `Warm olives`, `Anchovy toast`, `Whipped cod roe`, `Duck rillettes`, `Pork sausage` and `Burnt cheesecake`, and their notes; the five wines, `Riesling, Clare Valley`, `Fiano, Heathcote`, `Pét-nat, King Valley`, `Gamay, Yarra Valley` and `Nebbiolo, Alpine Valleys`; `Take one away` and `Hire the room`; every heading, `Tonight, until it runs out`, `Ten open at a time`, `By the glass`, `Whole bottles, and the whole room`, `Dana Kovac, most nights`, `Two seats at the end of the bar` and `Five nights, and two dark`; the figures in the column, `Wed`, `8`, `12`, `14`, `16`, `26`, `15`, `19`, `55+`, `28–40`, `2023` and `5pm`; the days and times in the hours table; the two picture captions; and the year in the copyright line.

Claims that go or get replaced, never adapted: the twenty-eight seats, the fourteen held back for walk-ins, ten wines open at once, about sixty bottles on the list, every price, the lease since 2023, the eleven years on the floor, forty standing in the room, the half-hour before close, and `Licensed venue, no under 18s`. Each of those is a promise or a licensing statement somebody can be held to, and the last one is Victorian: check the wording for the owner’s state, or delete it.

Curly quotes and apostrophes are used throughout (`&#8217;` is typed as ’) and the en dash in `5–11pm` and `28–40` is a real en dash. Type them; do not go back to straight ones. What the display face does and does not draw is under **Type**, and it matters on a menu: read it before typing a fraction.

## Optional sections

One band is optional: the one about Dana, marked `about` with `data-optional` on it in the markup. No nav link goes with it, because the top bar carries one thing, the booking link (step 3 of `templates/README.md`). The other three bands and the footer are the menu, the list, the booking and the hours, and they stay.

Take the about band out and the page still holds. Nothing is positioned against the section above it, the rail is drawn on each band separately so it cannot leave a stub, and the ground order still alternates: the paper band lands against the plum closing band instead of against the night one, which is a bigger step, not a smaller one. Measured on the cut page rather than assumed: `node tools/check.mjs --design` says **SITE READY**, three sections, and the page is **3,529px at 390** and **3,474px at 320** (3,475 and 3,423 with a photograph in the one remaining slot). Both drawings live in bands that can be cut — the room plan is in the wine band, which stays — so re-run the checker after any cut. One warning is expected once the band is gone and is not a fault: six rows of the table below grep for sentences that were in it, so the checker reports them as rows that now match nothing. Delete those six rows along with the band, or leave them and read the warning for what it is.

The six plates and the five wines are lists, not a sequence, so nothing on this page is numbered.

## Photo slots

Two, both shipping empty (`is-empty`, no `<img>`); fill per step 5 of `templates/README.md`. Neither figure is ever `display: none`, and neither state changes the height of the box, so the page does not move when a photograph arrives.

| Slot | `data-photo` | Aspect | Where | Empty | Filled |
|---|---|---|---|---|---|
| The room | `room` | 16:9 at every width | under the wine list, the full width of the column, its right edge on the rail | the slot draws a plan of the room in one hairline weight: the bar down the left with twelve stools, the long table with ten, two tables at the window, and the door swinging in through the gap in the bottom wall. Fourteen seats are drawn solid, which is the half held back for walk-ins, and the line under it says so | `aspect-ratio: 16 / 9`, `overflow: hidden`, `object-fit: cover`, so a photograph of the wrong shape is cropped rather than squashed. The plan and its key are hidden; the caption stays |
| Behind the bar | `portrait` | 4:3 at 46em and up, 3:2 below | beside the about paragraphs at 62em and up, under them below that, right edge on the rail | the slot draws two shelves with five bottles on each, capsules in amber: ten, which is what open by the glass looks like from a stool | `aspect-ratio: 4 / 3`, `object-fit: cover`, and the same 1px frame in the same colour as the drawing it replaces, on both bands |
| The long table | `table` | 16:9 at every width | the second page, under the per-head rows, right edge on the rail | the slot draws the long table in plan: ten seats, five a side, ten plates coming down the middle, and a chair at each end for whoever is carrying. One hairline weight, the same as the room plan on the front page, and a different drawing | `aspect-ratio: 16 / 9`, `overflow: hidden`, `object-fit: cover`; the plan and its key hide, the caption stays |

The breakpoints are measured, not assumed: the portrait slot renders 4:3 at 1440, 992, 800 and 736, and 3:2 at 735, 390 and 320. Between 736 and 991 it is a single-column band, so that slot is up to 674px wide there and a group photograph would work; from 62em it drops into a 19rem column beside the prose, where one subject is the only thing that reads.

No type sits over either photograph, at any width, so neither needs a scrim, and the checker confirms it with a photograph in both slots. Keep it that way: if you move a heading or a caption onto a picture, put a scrim under it that holds 4.5:1 and re-run `node tools/check.mjs --design`, which measures the pixels actually painted behind the words rather than the colours in the CSS.

The empty states are `<svg>` drawings inside the figure, switched with the figure’s own `is-empty` class. There is no `:has()` anywhere in this stylesheet and no reflow between the two states, so nothing depends on how new the browser is. Both drawings are also the two facts that go when the owner does what step 5 asks — fourteen held seats and ten open bottles — so if the photographs do not say those things, keep saying them in the captions.

**Why a plan and not an ornament, and why this one stays even though `whistle` draws a room too.** The one question a stranger asks about a small bar before they leave the house is whether they will get in. The plan answers it with the only two numbers that matter: twenty-eight circles, fourteen of them solid, which is the half of the room that cannot be booked. Count them; they are the hero’s own claim, drawn. That is the test to apply if you replace the drawing: a plan that only shows the shape of the room is decoration and should go, a plan that answers the question the trade gets asked is not. `whistle` also draws its room, and the two were compared side by side: its plan shows one table and one bath because its argument is that only one dog is in the building at a time, and this one shows twenty-eight seats and fourteen held because the argument is the opposite — a small room that keeps half of itself free. Same technique, two different facts; if either ever stops carrying a fact, it is that one that should change.

## Images

What a picture has to be to sit in this design, and three words to hand to a photo search or an image tool. The mood words describe the picture, never the business.

| Slot | Ratio | Crop to | What the CSS does |
|---|---|---|---|
| `room` | 16:9 | 16:9, the room end to end from the door or from the far end of the bar, taken at about eye height from standing. Nothing important in the outer eighth: the frame is a 1px rule with no padding | the figure holds the ratio with `overflow: hidden` and the image is `object-fit: cover` at 100%, so the crop happens in the browser and nothing stretches |
| `table` | 16:9 | 16:9, the long table down its length with the room around it, taken standing at one end. A table laid and empty reads better here than a table with people at it, because the page is about how many fit | the same ratio, the same `object-fit: cover`, the same 1px rule |
| `portrait` | 4:3, and 3:2 below 46em | 4:3. Below 62em it runs the full width of the column, so a wider picture works; from 62em it sits in a 19rem column beside the prose, where one subject reads and a group does not | `aspect-ratio: 4 / 3`, `object-fit: cover`; below 46em the same file is re-cropped to `3 / 2` by the browser |

**Mood:** low light, open bottles, nobody posing.

A photograph of the real room with the lamps on beats anything else that can go here. Shoot it after the candles are lit and before the first table arrives; a phone held still on a bar, no flash. If there is none yet, ship empty: the plan of the room is drawn, and a plan tells a stranger the thing a small wine bar most wants known, which is that the room is small.

## Social card

The picture that appears when somebody sends the link, 1200 by 630, drawn by `node tools/social-card.mjs` from the tokens below and the words already on the page. It uses no photograph: type on this design's own colours.

- Ground: bg
- Device: bar

A lit dark, `#4e3563`, and nothing else behind it, which is the same rule the page keeps: this hue sits 17 ΔE from `warm-local`'s damson so the two hospitality pages never read as one page. The light gold `--accent` is the bar along the top edge, and on a ground this dark an accent has to be a light one to clear 4.5:1, which the tokens say and the card is where it shows most. The name and the promise set in Instrument Serif, and the foot carries the words on the page's button, "Book a table", in the gold. The paper band the menu is printed on stays on the page.

A real photograph of the room beats it: the bar from the doorway with the lights on, cropped to 1200 by 630. `build`'s image step says how to use one instead. The card is what ships until there is one.

`apple-touch-icon.png` is drawn in the same run, 180 by 180, from `favicon.svg`: the icon iOS puts on the home screen, where without it the phone saves a picture of the page instead. Redraw it whenever the favicon changes.

## Tokens you may change

At the top of `styles.css`. Floors are the contract’s: 4.5:1 for text, 3:1 for buttons and focus rings. Every ratio in brackets is computed from the shipped hex values and agrees with the checker, which reads the painted pixels; re-run `node tools/check.mjs` after any change.

| Token | Sample | Change | Floor |
|---|---|---|---|
| `--bg` | `#4e3563` | yes, but keep it a lit dark rather than a black, and keep it clear of the other hospitality design in the library: this hue sits 17 ΔE (CIELAB) from `warm-local`’s damson `#3a2138`, which is the distance that stops two food-and-drink pages reading as the same page | `--ink` 8.53, `--muted` 5.99, `--accent` 5.41 and `--rule` 2.74 all sit on it |
| `--deep` | `#12081a` | with `--bg`, and keep them a real step apart. It is the about band, the footer, the type on the paper band and the type on the button | `--ink` 15.97, `--muted` 11.21, `--accent` 10.13 on it; it reads 15.97 on paper |
| `--tint` | `#f2e7d6` | yes; it is the one light band, and it holds the same value as `--ink` on purpose, because the paper the menu is printed on and the ink the menu is set in are the same colour swapped over | `--deep` on it 15.97, `--deep-muted` 6.41 |
| `--ink` | `#f2e7d6` | with `--tint` | as above |
| `--muted` | `#d5bcdc` | only if you know why; the second voice on the dark bands, the dish notes, the picture keys and the shut row | 4.5:1 on `--bg` (5.99) and on `--deep` (11.21) |
| `--accent` | `#e8b160` | yes, but **only a light one**. On a ground this dark a colour needs relative luminance of at least **0.40** to clear 4.5:1, which in practice means a gold, amber, cream, peach or bright yellow no darker than about `#dda044`. There is no dark accent that works at any hue, because the arithmetic has no solution below the ground: an ordinary brand red (`#c0392b` 1.9), blue (`#1f6feb` 2.2), green (`#2e7d32` 2.0) or purple (`#6a1b9a` 1.1) all fail. If the logo colour is dark, keep the amber here and put the logo colour somewhere the CSS does not, or choose a different design | 4.5:1 on `--bg` (shipped 5.41, 0.91 of headroom) and on `--deep` (10.13), and `--accent-ink` on it 10.13 |
| `--accent-ink` | `#12081a` | with `--accent`; it is the type on the button | as above |
| `--rule` | `#9a76a6` | rarely; the drawn rail and every hairline on the dark bands, and it never carries type | none, but under about 2:1 against `--bg` the rail stops reading as a column edge (shipped 2.74 on plum, 5.13 on night) |
| `--deep-muted` | `#5f4a6b` | only with `--tint`; the second voice on the paper band | 4.5:1 on `--tint` (6.41) |
| `--deep-rule` | `#a89272` | rarely; the hairlines on the paper band, which are the ones the eye tracks along a wide row | none, but it was moved from `#cbb9a4` (1.56) to 2.45 precisely because at 1.56 a reader could not follow it across a 900px row |
| `--rail` | `4.25rem` to `6rem` | rarely, and never below `4.25rem`. It is the width of the figure column, and a `<td>` treats its width as a minimum, so a figure longer than the column silently pushes the column over the rail. Measured: at 1440 the column is 95px and `12pm–12am` sets 87.8px, `market price` 92.9px; at 320 the column is 68px and the same two set 61.0px and 64.5px. Twelve characters hold at both; thirteen do not | none |

Amber means **a number the visitor should leave with**: every price, every opening time, the day the menu is written, the year of the lease, the hour the door opens, and the button. It is not a decoration and it is not a mood: `shut`, the one row where nothing is open, is `--muted` rather than amber for exactly that reason. There is no amber anywhere on the paper band, because there is no candle on a printed page; the figures there are `--deep`. Give `--accent` to a heading as well and the column stops reading as a column of numbers.

Backgrounds go plum, paper, night, plum, night. The plum-to-paper join measures **8.53:1**, the paper-to-night join **15.97:1**, and the two plum-to-night joins **1.87:1**, which is the smallest step on the page and still a visible one. No two neighbours share a ground. If you flatten the paper band back to plum, four bands become one field and the page turns into the printing-banding this design was rebuilt to fix.

Leave the type and spacing scales alone. `--rail`, `--gap` and `--shell` are the page; changing one of them moves every figure on it.

## Type

Two families that disagree about everything.

**Display: Instrument Serif**, a high-contrast text-into-display serif by Rodrigo Fuenzalida and Jordan Egstad, under the SIL Open Font License 1.1 (`instrumentserif-OFL.txt` in this folder, which stays with the font wherever it goes; the copyright line carries no reserved font name). Self-hosted and subset: `instrumentserif-subset.woff2`, **14,116 bytes** against a 40 KB ceiling. **Why the file is here rather than a stack:** the page is a menu, and a menu wants a hairline serif at 150px that does not exist on either platform — Windows has no such face, and the nearest thing on a Mac, Didot, is on no Windows machine, so a system stack would have shipped two different pages.

**What the subset carries, and what the face itself does not draw.** 203 characters in 217 glyphs, probed against the upstream TTF rather than read off the subset command: all of A–Z, a–z, 0–9, the full ASCII punctuation, the Œ, Š and Ž pairs, the curly quotes and single quotes, both dashes, the ellipsis, the bullet, the per-mille sign, `€`, `©`, `®`, `™` and the minus sign. Everything the upstream face draws in those ranges is in the file; nothing was left out. But **Instrument Serif itself does not draw sixteen characters a menu can want**: `¤ ¦ ¬` and the soft hyphen, `± ² ³ µ ¹ ¼ ½ ¾`, `ƒ`, `†`, `‡` and `⁄`. Re-subsetting cannot add what the face has never had. So the stylesheet hands exactly those sixteen to a system serif inside the same family, by `unicode-range`, at `size-adjust: 105%` so their cap height matches: `½ dozen oysters †` renders at one size on one baseline instead of jumping mid-line. Nothing is fetched to do it — the patch face is `local()` only. Everything outside Latin-1 and that short extension (Greek, Cyrillic, Vietnamese, the Polish and Czech accents, `₹`, `→`) still falls back with no size match, which in a business name is visible in the wordmark and in every heading: re-subset from a face that has the character, or choose a different word.

**What happens when the file does not arrive.** Constantia, the first fallback, is 31 per cent wider than Instrument Serif on the headline string, which would set the `h1` on three lines and push the first dish off a 1440x900 screen — the exact thing the two-sentence `h1` was cut to avoid. So the stylesheet declares a second family, `Instrument Fallback`, which is the same local serifs at `size-adjust: 82%`, and the real face is `font-display: optional`, which means the browser either has it within 100ms or uses the fallback for that page view and never reflows afterwards. Rendered with the woff2 deleted: the headline still sets on **two lines**, the widest 851px in an 877px column at 1440, the page is 5,340px against 5,351px, and the first dish stays on screen at 792px. The fallback is visibly smaller than the real face, which is the price of the adjustment and is stated here rather than discovered.

**Body: Georgia**, with Iowan Old Style, Charter and Times New Roman behind it. It is on Windows, macOS and iOS by default, so the page is one page everywhere, which almost nothing else in this library can say. Probed on a canvas at 24px on a fixed string, the body stack renders **341.21px, which is Georgia** — Candara is 315.19, Corbel 311.75, Times New Roman 316.65, Constantia 326.27, Segoe UI 332.45, Trebuchet MS 334.04, Palatino Linotype 348.36, Verdana 377.13 and the default serif 356.27. On 13 September 2026 the other eight designs in the set ran Corbel, Palatino Linotype, Verdana, Trebuchet MS twice, Candara, Constantia and Segoe UI, and this is the only Georgia; that is a fact about one day, not a promise, so probe it rather than trusting it. It was chosen because a sturdy low-contrast screen serif with a big x-height, drawn for exactly this size on exactly this medium, is the one text face a hairline Didone cannot be confused with, and because at 14px on a dark ground it holds where a finer serif fills in. **Georgia sets old-style figures** — the phone number in the footer and `2023` in a sentence sit below the cap line. That is the face, not a bug, and it is why every figure in the rail column is set in the display face instead, where the numerals are lining and tabular and a column of prices aligns.

The scale is not one ratio at every width, and the difference is worth knowing before you change a size:

| | 1440 | 390 | 320 |
|---|---|---|---|
| `h1` | 149.8px | 40.6px | 36px |
| band `h1`, second page and 404 | 72px | 34px | 34px |
| `h2` section titles | 51.8px | 28px | 28px |
| `h2` menu rubric, `h3` | 26px | 19px | 19px |
| dish and wine names | 22px | 19px | 19px |
| the figures in the column | 21.6px | 15px | 15px |
| lead and the rubric | 18px | 16px | 15px |
| body | 16px | 16px | 15px |
| notes and captions | 14px | 14px | 13px |
| display over body | **9.36:1** | 2.54:1 | 2.40:1 |

Eight distinct rendered sizes at 1440 and six at both phone widths. The 9.36 is deliberate: the headline is the cover of the menu and everything under it is the menu, which is small type by trade.

**The phone scale is a decision, not what the clamps happened to produce.** Most customers of most of these businesses will only ever see the 390 column, so it was set second and then checked back against 1440 rather than the other way round. Six sizes, and each one has a job: 40.6px for the headline, which is the largest a two-line cover can be in a 282px column; 28px for the four section titles, **lifted rather than scaled**, because at the clamp's own value they came out at 22px and collapsed into the 19px dish names; 19px for the dish and wine names and for the rubric, so the menu still has a voice above the notes; 16px for the figures in the column, which is the size at which nine characters of opening time fit a 68px rail; 16px for the body; and 14px for the notes and captions. The display-to-body ratio falls to **2.54 at 390 and 2.40 at 320**, and that is the point: a cover set nine times the body on a phone is a poster, not a menu, so the hierarchy there runs on **face** — a hairline serif against a sturdy screen serif, three points apart — rather than on size. At 320 the body steps to 15px and the notes to 13px, which is what makes that page shorter than the 390 one instead of longer.

Section padding is one value at each width, straight from `--band`: 80px at 1440, 28px at 390, 20px at 320. There is no second rhythm hiding in a section.

### How long each thing can be

The contract the copy is written to. Counts are characters, spaces included, read from the rendered page rather than estimated; the page holds anything inside the range and starts to look different outside it. This table lives here, under Type, and not under **Replace these**, because the checker greps the first column of that table across a finished site.

| Slot | Ships as | Count | Works between |
|---|---|---|---|
| Business name | Maude’s | 7 | 4–18. It is the wordmark, at 26px, in the display face |
| Page title | Maude’s: a wine bar in Collingwood, open from five | 50 | 40–58 |
| Meta description | A twenty-eight seat wine bar on Smith Street… | 153 | 70–155, and the checker blocks over 155 |
| Open Graph description | Twenty-eight seats, ten wines open by the glass… | 130 | 70–150 |
| The promise, the `h1` | A short menu. A long wine list. | 31 | 24–38. Two short sentences, because at 150px it sets on two lines and a third line pushes the first dish off a laptop screen. The two-part declarative is decision 30’s house cadence and this design **holds** it on purpose, as bold-trade, tempo, field and ink do; if you want the page to break it, break it here and nowhere else, because every other line on the page is already a list entry rather than a sentence |
| The hero rubric | Everything on this page is on tonight… | 116 | 70–130. It is the line at the head of a printed list, not a specification: it says what the page is, and the address and the hours are where a menu puts them, on the masthead and at the foot |
| Masthead line | Smith Street, Collingwood | 25 | 10–32, beside the wordmark; it wraps to its own row below 30em |
| The button | Book a table | 12 | 8–20, twice, and the top-bar link matches it |
| The line beside the button | Two to six, Wednesday to Sunday. Half the room… | 121 | 80–140, and it carries the phone number |
| Menu rubric | Tonight, until it runs out | 26 | 12–30 |
| The line under it | Written on a Wednesday, cooked until it is gone. | 48 | 30–60 |
| Dish name | Burnt cheesecake | 11–16 | 6–26 at 320, where a longer one wraps under itself and the price stays where it is |
| Dish note | pickled walnuts, cornichons | 20–27 | 10–48, lower case, no full stop |
| The foot of the menu | Prices in dollars, GST included… | 84 | 40–110 |
| Section title | Two seats at the end of the bar | 18–31 | 14–34, three of them plus the footer heading |
| Sub-heading | Whole bottles, and the whole room | 12–33 | 8–36, two of them |
| Wine name | Nebbiolo, Alpine Valleys | 13–24 | 6–26 |
| Producer and vintage | Old Post Road, 2022 | 16–19 | 8–48 |
| Body paragraph | Mostly Victorian, mostly low-intervention… | 107–132 | 60–170, five of them |
| Figure in the column | 28–40 | 1–5 | 1–12 characters. `market price` at twelve is 92.9px of a 95px column at 1440 and 64.5px of 68px at 320; thirteen pushes the column over the rail |
| Picture key | Filled seats are the fourteen held for walk-ins. | 47–48 | 20–58, and it is only ever read in the empty state |
| Picture caption | Twenty-eight seats, and the bar is the best of them. | 46–52 | 20–58 |
| The closing line | Six or more, or the whole room? Dana will… | 85 | 50–120, and it carries the email link |
| Hours caption | Five nights, and two dark | 25 | 14–30 |
| Day | Monday and Tuesday | 6–18 | 4–20 |
| Footer line and copyright | Last orders in the kitchen half an hour… | 99 | 50–130 |

## The memorable thing

**The figure column, and the rail that shows it.** Every band is a two-column grid: the words, then a column exactly `--rail` wide holding one number. Twenty-two figures right-align on the same edge — 1216px at 1440, 370px at 390, 300px at 320 — so the price of a plate in the hero and Sunday’s closing time in the footer, two screens apart, land on one line. A 1px hairline is drawn along the column’s edge on every band, from the top of the wordmark to the bottom of the copyright, and because it is painted on the band rather than on the container it runs unbroken through the padding between sections.

**Which half is structural, measured rather than asserted.** Delete the drawn hairline (`.band::before`, `.top::before`) and nothing moves: the page is 5,351px at 1440 and 4,268px at 390 either way, and the figures stay on their single edge. Delete the **column** instead — take `var(--rail)` out of the grid — and the page grows to 5,738px at 1440 and 4,470px at 390, and the figures scatter across eight different right edges at 1440 and nine at 390. So the column is the structure and the hairline is what makes it legible as a column; the one does nothing without the other, and neither is decoration, but only one of them holds the layout up. That is a smaller claim than the first version of this file made, and it is the true one.

Figures hang in the column in four places, three of them below the fold:

1. **The hero**, above the fold: `Wed` beside the menu rubric, because the menu is written on a Wednesday, then the six plate prices.
2. **The wine list**, below the fold: five prices by the glass, then `55+` for a bottle to take away and `28–40` for the room.
3. **The closing block**: `5pm`, the hour the door opens, beside the line about booking the room.
4. **The footer**: the hours, as a real `<table>` whose figures column is the same `--rail` wide, so the times land on the same edge as the prices two screens above.

**On a page that is not the front page it appears twice, and one of them is the band.** The rail and its hairline run down every band of every page, unchanged, because they are painted on the band. What changes is how many figures hang in the column: the title band carries **one**, in a single ruled row under the button, where the front page hero carries seven. That is the device at the scale of a line rather than of a menu, and it is why a second page opens without a list. The 404 carries the same one row, and the figure in it is `5pm`, the hour the door opens, which is the number a person who mistyped an address still wants.

**The horizontal rule is the leader.** The previous version of this page used printed dot leaders between a dish and its price. They are gone for two reasons: the rebuilt `warm-local` in the kit now owns that device, and a run of dots collapses to two or three dots in a narrow column, which is how it fails at 320. Here the 1px rule across the top of each row does the leader’s job and cannot collapse, because it is the full width of the row at every width. On the paper band that rule is `--deep-rule`, which was moved from 1.56:1 to **2.45:1** for this reason alone: a leader the eye cannot follow across 900px is not a leader.

Keep it to one weight. Every rule on this page is 1px — the rail, the row rules, the picture frames, the table rules, the line above a caption — and so is every stroke inside the two drawings, held at 1 device pixel by `vector-effect: non-scaling-stroke`. The only heavy mark on the page is the amber button, which is why it reads as the one thing to press.

## Second page

Every page that is not the front page, the sample `page/index.html` and `404.html` included, is built from three parts of the front page and one thing of its own.

**The title band.** `<section id="title">` is the first thing inside `main`, where the front page has the hero, and it is the same plum ground with the same rail down the right of it. The `h1` in the display face, one lead, the button with its sentence beside it, and then one `.line--end` ruled row with a single figure standing in the rail. The `h1` is `--t-band`, 72px at 1440 and 34px at 390 and 320, between the front page 149.8 / 40.6 / 36 display size and its 51.8 / 28 section titles. Nothing else goes on the band: no list, no second figure, no photograph. It is plum, so the section under it must not be: open with the paper band or the night one.

**The sections a second page may use.** Section styles here are keyed on the kit section ids, so a second page reuses a style by reusing the id, once per page: `#services` on the paper band for ruled rows with figures, `.sub` headings between them and a framed plan under them; `#about` on the night band for prose and a framed drawing; `#cta` on plum for the last word, the button and the closing ruled row. Two to four of them, alternating plum, paper, night, plum as the front page does. `#hero` and the six-plate menu under it are the front page. The sample carries no `data-optional`: a second page is copied whole and edited, never cut down.

**The nav.** The top bar carries the same four items on every page, in the same order, and the one for the page you are on carries `aria-current="page"` and takes **the hairline**: a 1px rule over the label, which is what this page draws over every row, with the name itself moving into the display face. It does not go amber, because on this page amber means a figure and a nav item is not one. The front page has no item of its own. Deleting an optional section takes its nav item with it (`about` is "Dana"). Links are relative and resolved from the page own folder: the front page writes `#services` and `page/`; the second page writes `../#services`, `./` for itself, `../styles.css` and `../favicon.svg`. The 404 is the one exception: it writes root-relative links only (`/styles.css`, `/favicon.svg`, `/#services`, `/page/`, `/` for home), because a host serves `404.html` at whatever depth the missing address had, so a relative link on it would resolve against `/room/typo/` and land nowhere; the font is not named in the markup, so `styles.css` reaches it by its own relative `url()`.

**The 404.** `404.html` at the folder root, `<title>` "Page not found · Maude’s", `<meta name="robots" content="noindex">`, no meta refresh, and the same top bar and footer as every other page. The band with `title--lost`, which only adds air under it: the `h1`, one sentence carrying the link home inside it, the booking button with the same walk-ins sentence the hero uses, and one ruled row with `5pm` in the rail. Nothing else, and no photo slot, so both states are the same page.

**Adding a page.** Copy `page/index.html` to `site/<slug>/index.html` and rename nothing else: the links in it are already relative to a folder one level down. Then replace, in it, the `<title>`, the meta description, the Open Graph title and description, the `h1`, the lead, the ruled row and its figure, and every section; keep the head, the top bar and the footer byte for byte apart from the `href` of the page own nav item. Copy `404.html` to `site/404.html` once, whether or not there is a second page. On every page, the top bar gains the new item, and the checker compares the head, the top bar and the footer across pages and warns when they drift. `styles.css` needs nothing added: the band, the hairline over the current item and every section a second page may use are already in it.

## Motion

Two transition declarations, and nothing that moves on its own.

1. `.btn` — background and colour over 140ms, linear, so the button answers a pointer and nothing else does.
2. `.plain, .top__link` — the underline thickness from 1px to 3px over 140ms, linear, so a link answers without moving any type.
3. Under `prefers-reduced-motion: reduce`, both are switched off (`transition-duration: 0.01ms`), which the checker does not count as a third declaration because it is not a `transition:` of its own.

No fade-in, no scroll animation, no hover lift, no sticky anything. Anything that moves on its own replaces this note first and stays inside three declarations, because the checker counts them.

## Notes

- **No JavaScript at all**, no `:has()`, no container queries. The layout, both photo states and the two phone step-downs are plain CSS, so there is nothing here to break in a browser nobody has tested.
- **Nothing is fixed or sticky**, on purpose. The booking link is in the top bar at every width, the button is in the first screen at 390 (top edge 287px, 145 by 44px), the number is beside it, and both come round again in the closing block and the footer. A sticky bar over a menu hides the thing the visitor came for.
- **Forced colours.** In Windows high-contrast mode a `background` on a pseudo-element is dropped, which would take the rail with it, so the stylesheet repaints it as `CanvasText` and gives the button a `ButtonBorder`; checked with `forcedColors: "active"`. Everything else on the page is `color` and survives untouched.
- **The other two pages, measured.** No sideways scroll on either at 1440, 390 or 320. `page/index.html` is 4,433px at 1440, 3,653px at 390 and 3,754px at 320 empty, and 4,399 / 3,598 / 3,702 with a stand-in photograph in its slot; `404.html` is 1,341 / 1,465 / 1,485 and has no slot to fill. Read from the pixels actually painted, at 1440 and 390 alike: on the band the `h1`, the lead and the ruled row are paper on plum at **8.53:1**, the sentence beside the button is lilac on plum at 5.99:1, the button is night on amber at **10.13:1**, the one figure in the rail is amber on plum at 5.41:1, and the current nav item is paper on plum at 8.53:1 with the hairline over it.
- **Two warnings the checker prints, and the answers.** *Two `nowrap` rules*: `.plain--big`, which holds the phone number in the closing block, and `.hours td`, which holds `5pm–1am`. Both are figures that must not break mid-number, and the column is now sized for twelve characters at every width, so neither can grow into the words. *Page length on a phone*: **4,363px at 390 and 4,318px at 320**, inside the 4,500 ceiling and flagged for being within ten per cent; with a photograph in both slots it comes down to 4,253px and 4,247px. Those numbers were 4,297 and 4,282 before the top bar gained a nav, which a site with more than one page has to have. If the menu runs past six plates and five wines, cut the section before adding rows and re-run the checker.
- **320 is shorter than 390**, which is the two step-downs at 45.99em and 22.5em doing real work: the same scale with smaller steps in it, not the same page in a narrower column.
- **Line length, and the three measures.** Counted on the rendered line boxes, every paragraph sets between 44 and 67 characters a line at 1440 — the checker, which measures the same thing its own way, reports all ten of the paragraphs it inspects inside 45 to 75. Georgia is wide, so the caps are `--m1` 26rem (the line beside the button), `--m2` 28rem (notes, keys and captions) and `--m3` 31rem (leads, paragraphs and the closing line). Each of the wide ones is written `min(var(--m3), var(--col))`, because `--col` is the column that stops at the rail: without the `min()` a paragraph at 320 runs under the rail and out the other side. At 320 every paragraph is short of 45 characters, because no 200px column reaches 45 at a size anyone can read in a dark bar.
- **Tap targets.** Every link and button clears 24 by 24px at 390 except the two links inside sentences — the phone number in the hero line (88 by 18px) and `email her` in the closing line (66 by 21px) — which WCAG 2.2 exempts as inline text in a paragraph, and which the checker passes for that reason.
- **The rail is drawn on each band**, not on the container, with `right: calc(max(0px, (100% - var(--shell)) / 2) + var(--pad) + var(--rail) + var(--gap) / 2)`. That is why it runs unbroken through the padding between sections, and why deleting a section cannot leave a stub behind.
- **Where the two drawings sit.** The room plan is under the wine list because the row above it is `Hire the room`, and the shelf is beside the about paragraphs because those are the ones about the list and who chooses it. The about paragraph that used to open with the plan’s caption in prose was rewritten, so the page says each thing once.
- Section ids are the kit’s own (`hero`, `services`, `about`, `cta`, `contact`) so the top bar and the checks resolve, even though the headings say something else entirely.
- `LICENSE.md` in this folder points at the repository `LICENSE` and `NOTICE` and stays here; do not copy it into `site/`. `instrumentserif-OFL.txt` is the font’s licence and **does** travel with `instrumentserif-subset.woff2` into `site/`.
