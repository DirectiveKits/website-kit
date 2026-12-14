# marquee

The poster page. Built for a business that is booked on a promise rather than inspected first — a band, a DJ, a caterer, an act — where the job of the page is to make one sentence unmissable and then answer the four things a person asks before they send a deposit. Sample business inside: **The Bellhops**, a fictional five-piece wedding and party band in Brisbane. Ships in the no-photo state and is finished that way.

Three pages ship in the folder: the front page in `index.html`, a sample second page at `page/index.html` (what we play), and `404.html` at the root for every address that is not a page. All three share one `styles.css`, one top trim and one footer, and `measure-drawn.mjs` measures the drawn lines on all three. **## Second page** says what the band is, which sections a second page may use, how the nav marks the page you are on, and what to copy when a page is added.

Six sections: the promise, the doubt and the answer to it, what you can book, how a booking runs, the five people, and the last word. The doubt section carries the two things people said afterwards, because the doubt is *"I have never seen you play"* and a quote answers it in the same breath. There is no separate proof band.

## Replace these

Every sample detail on the page, with the length of the sample so a replacement lands in the same shape. Counts are characters, spaces included, taken out of the markup by script; the page holds anything inside the range and starts to look different outside it. After filling, search `site/` for each sample and expect no hits outside comments, except a value that is truly theirs (step 2 of `templates/README.md`).

| Slot | Sample | Count | Works between | Where |
|---|---|---|---|---|
| Business name | The Bellhops | 12 | 6-22 | `<title>`, Open Graph, top bar, footer copyright, `favicon.svg` |
| `<title>` | The Bellhops: wedding and party band, Brisbane | 46 | 38-58 | head |
| Meta description | A five-piece soul and Motown band for weddings | 129 | 70-150 | head. The head still carries the spec sentence the page itself refuses to open with; that is what a search result is for |
| Open Graph description | Five players, three 45-minute sets | 130 | 70-150 | head |
| `h1`, the promise, drawn in four lines | DANCE FLOOR. | 34 assembled | 24-40 | hero. The four `aria-label`s assemble to "Five pieces, one full dance floor." **Change a word and run `measure-drawn.mjs`** |
| Hero lead | There is a moment twenty minutes into the second set | 141 | 100-160 | hero. It says nothing a spec sheet would say, because the pink strip under it carries the specs |
| Button label | Email us your date | 18 | 10-22 | hero and last word, the same words both times. All three `mailto:` carry `?subject=Our%20date` |
| Plain link under it | or ring the diary on 0400 000 015 | 33 | 20-40 | hero and last word |
| Bill strip fact | Soul, Motown and pop | 20, 20, 21, 21 | 14-26 | four, under the hero. Even lengths on purpose: it is a strip of labels, not a list of sentences |
| The doubt, `h2` | You are booking a band you have never seen play. | 48 | 34-56 | the blue field, two lines across 26 characters on a wide screen |
| The answer | A thirty-second clip on somebody | 165 | 120-200 | the blue field, under the statement |
| Bridge line | The five of us are further down. | 60 | 40-80 | the blue field, small |
| Quote | Nobody sat down after the first song. | 102 and 86 | 60-120 | two, recorded permission only. Different lengths and two different sizes on purpose |
| Quote attribution | Steph wrote that on the Monday after her wedding. | 49 and 46 | 30-60 | two, and each one is a sentence rather than a name and a qualifier |
| Running-order time | 10:30 | 4-5 | 3-5 | three, in the dance-floor frame while it is empty |
| Running-order label | Set three | 7-9 | 5-12 | three |
| Running-order music | Motown and Stax | 15, 14, 15 | 8-18 | three |
| Section heading | The whole night, or half of it | 30, 18, 27, 22 | 16-38 | four `h2`. None of them may be a template heading, and none of them repeats another design's shape; see Notes |
| Service name | The full wedding | 16, 21, 20 | 8-24 | three `h3` |
| Service tag | Ceremony to last drinks | 23, 18, 21 | 12-26 | three, one line each, in pink |
| Service note | Guitar and vocal while you walk in | 101, 86, 91 | 70-115 | three. Above about 115 the widest one passes 75 characters a line at 1440 |
| Step name | Run sheet, four weeks out | 13, 22, 25, 18 | 10-28 | four `h3`, the only numbered thing on the page |
| Step sentence | With the venue and rough numbers. | 88, 81, 81, 73 | 65-110 | four |
| Player name | Callum Ford | 11, 13, 11, 11, 10 | 7-16 | five, each drawn to the same measure. **Over 16 characters they set small**; and `measure-drawn.mjs` after any change |
| Player part | vocals | 6, 4, 6, 4, 5 | 3-10 | five, one word each so the name keeps the column |
| About lead | The five names above are the five who play your night. | 133 | 100-170 | the five of us |
| About note | Nina takes the second vocal. | 128 | 90-160 | the five of us |
| Kit table row | two tops, two subs | 2-10 / 5-25 | 2-12 / 4-28 | four rows, in the band frame while it is empty, under the caption `In the van` (10) |
| Frame caption | A Saturday night, in order | 26 and 40 | 18-46 | two, one per photo slot, and each has to describe the photograph as well as the stand-in |
| Closing promise, drawn in three lines | THE DATE | 20 assembled | 14-28 | last word. The three `aria-label`s assemble to "Send the date first." |
| Closing lead | Tell us the day and the venue. | 95 | 70-130 | last word |
| Closing note | Saturdays go about eight months out. Fridays rarely do. | 55 | 30-70 | last word, small. It is also what stops the closing band leaving a hole beside the drawn line |
| Footer heading | Callum keeps the diary | 22 | 14-30 | footer |
| Hours row | Monday to Friday | 6-16 / 10-31 | 4-18 / 6-34 | three rows under the caption `When we are not on stage` (24) |
| Service area | and play South East Queensland | 125 | 80-160 | footer, with the map link on the town name |
| Nav item | The night | 5–10 | 4–12 | four on every page, in the same order. Short enough to sit on one line at 390 |
| Page `<title>` | What we play | 28 | 30–58 | the second page head, with the business name after a pipe |
| Page meta description | What a five-piece soul and Motown band plays | 145 | 70–150 | the second page head |
| Band `h1`, drawn in two lines | THREE SETS | 16 assembled | 12–28 | the second page title band. The two `aria-label`s assemble to "Three sets of it." **Change a word and run `measure-drawn.mjs`** |
| Band strapline | Forty-five minutes each: Motown and Stax | 124 | 80–150 | the second page band, one sentence |
| Second-page heading | Three sets, in the order they go out | 36 | 18–44 | the second page `services` |
| Set name | Set one, from eight | 19–31 | 8–34 | three `h3` |
| Set tag | Motown and Stax | 15–24 | 8–28 | three, in the second ink under each name |
| Set note | Sixties soul, horns in the arrangement | 112–166 | 80–170 | three |
| Requests `h2` | Two requests are free. The third one costs a rehearsal. | 54 | 34–60 | the second page `problem`, on the blue field |
| Requests answer | Send the first dance and one more | 177 | 110–200 | the same |
| Requests note | There is also a list of songs we will not play | 121 | 60–140 | the same, the quiet third voice |
| Second-page closing, drawn in three lines | TELL US | 22 assembled | 16–32 | the second page `cta`. Assembles to "Tell us the one you need." |
| 404 `<title>` | Page not found · The Bellhops | 29 | 20–48 | `404.html` only |
| 404 `h1`, drawn in two lines | NOT ON | 15 assembled | 12–28 | the 404 band. Assembles to "Not on the bill." |
| 404 sentence | That address is not a page here | 172 | 110–220 | the 404, carrying the link home inside it |

Sample values to swap, in full: `The Bellhops`; `Callum Ford` and `Callum`; `Nina Whitlock` and `Nina`; `Tomas Reyes`; `Reuben Cole`; `Jess Nardi`; `Steph and Ollie, married in March`; `Meg and Dan, November`; `0400 000 015` shown four times and `tel:+61400000015` linked four times; `callum@thebellhops.example` (three times, twice with a `?subject=` on it); `instagram.com/thebellhopsbne`; `Brisbane`, `Byron Bay`, `South East Queensland`, `northern New South Wales`; the Google Maps link, which searches `Brisbane+QLD`; `2019`; `2026`.

Claims that go or get replaced, never adapted: both quotes; `Most Saturdays from October go before winter`; `the same five since 2019`; `about forty weddings a year`; `No deps and no rotating singers`; `three 45-minute sets` and the whole running order; `Twenty per cent holds it`; `one price for the night`; the four rows of the kit table; the three rows of hours; `Travel inside 100km is in the price`. Each of those is a promise somebody can be held to.

Curly apostrophes are used throughout (`&rsquo;`) and the font subset carries them. Type them, do not go back to straight ones.

## Optional sections

`how` and `about` both carry `data-optional`, and nothing is positioned against the section above or below it, so either or both can go (step 3 of `templates/README.md`). Delete them and the grounds still alternate: paper, blue, paper, pale pink, near-black.

This was not asserted, it was run. Both deleted: **four sections**, 2,985px at 390 and 3,164px at 320 (2,932 and 3,082 with both photographs in), nothing floating, no rule left stranded and no frame left hanging. One thing the cut page does report, and it is right to: *"The README names real sections: 4 claims the markup does not bear out"*. Prune this file when you prune the markup, or the checker will keep telling you the page has six sections when it has four. Everything else on the cut page passes.

**One thing to know before you cut `about`.** The line-up goes with it, and the line-up is the device's only structural appearance. A page without it still passes the checker, but it has two drawn blocks left and both of them are decoration at the top and the bottom. If `about` goes, move the five drawn names into `services` above the listings, or above the closing band, and keep the grid: `.lineup` has to stay one grid for the five names to share a measure.

`hero`, `problem`, `services` and `cta` stay, and so does the footer: they are the promise, the reason to believe it, the thing being sold and the way to ask.

The four steps in `how` are the only numbered thing on the page, because they are the only sequence. No numbered anything anywhere else.

## Photo slots

Two, both shipping empty (`is-empty`, no `<img>`); fill per step 5 of `templates/README.md`. Both take the same frame: a 4px rule in whatever ink the field is printed in (`currentColor`, so it is paper on the blue field and blue on the paper one) with a solid pink caption strip along the bottom.

| Slot | `data-photo` | Aspect | Where | Empty | Filled |
|---|---|---|---|---|---|
| The dance floor | `dancefloor` | 12:5, and 3:1 from 68em | under the two quotes on the blue field, full width | the frame holds **the running order of a night**: three times at display size, each with its set and what that set is made of. It is what the photograph shows, said in words | `object-fit: cover` on a declared `aspect-ratio`, so a photo of the wrong shape is cropped and never stretched. A wide screen re-crops the same file to 3:1 |
| The band | `band` | 16:9 | beside the line-up, under the about copy | the frame holds **the kit table**: PA, lights, mics, desk, the four things that come out of the van. Again, what the photograph shows | `aspect-ratio: 16 / 9`, `object-fit: cover` |
| Your two songs | `setlist` | 12:5, and 3:1 from 68em | the second page, under the requests copy on the blue field | the frame holds **what happens to your two songs**: three times, load-in to last song, in the same running-order grammar as the front page's | the same `object-fit: cover` on the same declared ratios |

`404.html` carries no photo slot at all, which is why it looks finished once rather than twice: there is no filled state to test.

**No type sits over either photograph at any width**, so neither needs a scrim, and that is the reason the caption is a strip under the picture rather than an overlay. Keep it that way: if you move a heading onto a photograph, put a scrim under it that holds 4.5:1 and re-run the checker, which measures the pixels actually painted behind the words.

**Adding a photograph deletes the stand-in.** `.print:not(.is-empty) .print__stand { display: none }`, so the running order and the kit table are gone the moment the owner does what the kit asks. Those are two of the most useful blocks on the page for somebody deciding whether to book, so decide before you fill: either move the running order into `services` and the kit list into the about copy first, or leave the slot empty. Nothing in the page stops you doing both — put the `<img>` in and move the stand's markup out of the figure to sit under it — but then the frame is a photograph with a table under it rather than a photograph, and the caption has to say so.

The other honest limit: the empty frame is **content height**, not the photograph's height, so the page moves when a picture lands. Measured: 4,419px empty and 4,704px filled at 1440, and 4,152px empty against 4,110px filled at 390, where the two frames come out slightly smaller with pictures in them. The alternative was to lock the empty frame to the photograph's aspect, which was tried and rejected: at 1440 a 12:5 box with three times in it is 433px of mostly empty colour, which is the flaw the audit found in another design in this library. A page that grows once, when the owner adds a photograph, is the smaller problem.

## Images

What a picture has to be to sit in this design, and three words to hand to a photo search or an image tool. The mood words describe the picture, never the business.

| Slot | Ratio | Crop to | What the CSS does |
|---|---|---|---|
| `dancefloor` | 12:5 on a phone, 3:1 from 68em | a wide band of the floor with people in it, heads in the middle third, nothing important in the outer eighth at either end | the figure sets `aspect-ratio` and the image is `object-fit: cover`, so the browser crops the same file to 12:5 or 3:1 depending on the width. Shoot wider than you need |
| `band` | 16:9 | the five of them across the frame, instruments visible, taken from the floor rather than from the side of the stage | `aspect-ratio: 16 / 9`, `object-fit: cover`, no clipping of the caption strip |
| `setlist` | 12:5 on a phone, 3:1 from 68em | a wide band of the band actually playing rather than of a written set list: this slot sits on a page about the songs, and a photograph of a piece of paper is not a photograph | the same `aspect-ratio` and `object-fit: cover`, re-cropped by width |

**Mood:** lit, mid-song, crowded.

One real photograph of the actual band mid-set beats anything else you can put here, and a phone photo taken from the dance floor beats a posed one. If there is none yet, ship empty: the frames were drawn for it and they hold real information while they wait.

## Social card

The picture that appears when somebody sends the link, 1200 by 630, drawn by `node tools/social-card.mjs` from the tokens below and the words already on the page. It uses no photograph: type on this design's own colours.

- Ground: bg
- Device: bar

Paper, `#f7f2e7`, with the pink `#cc0064` as the bar along the top edge. Here the accent is a second ink rather than a field, saturated and dark enough to carry paper-coloured type, which is what the page does with the strip under the hero. The name and the promise set in Archivo Black, the poster face, and the foot carries the ticket's own words, "Email us your date", in the pink. The running order of a night does not come with it: a card is a card, and the dance floor is on the page.

A real photograph of the band beats it: the two of them mid-set, cropped to 1200 by 630. `build`'s image step says how to use one instead. The card is what ships until there is one.

`apple-touch-icon.png` is drawn in the same run, 180 by 180, from `favicon.svg`: the icon iOS puts on the home screen, where without it the phone saves a picture of the page instead. Redraw it whenever the favicon changes.

## Tokens you may change

At the top of `styles.css`. Floors are the contract's: 4.5:1 text, 3:1 buttons and focus rings. Shipped ratios in brackets, measured rather than guessed; re-run `node tools/check.mjs` after any change, because it reads the colour actually painted behind every line.

| Token | Sample | Change | Floor |
|---|---|---|---|
| `--accent` | `#cc0064` | yes, from the logo or the brief, but keep it a second **ink**: saturated, and dark enough to carry paper-coloured type | 4.5:1 against `--bg` (5.01) and `--tint` (4.70), and `--bg` on it (5.01) |
| `--accent-ink` | `#f7f2e7` | with `--accent`; it is the type sitting on the pink fields | as above |
| `--ink` | `#16235e` | yes, if the brand's dark is different; it is the type, the rules and the blue field | `--bg` on it (13.10), `--pale` on it (8.15) |
| `--bg` | `#f7f2e7` | carefully; it is paper, and a cold white takes the print feeling out of the page | `--ink` 13.10, `--muted` 7.17, `--accent` 5.01 |
| `--muted` | `#4a4f6b` | only if you know why; second voice on paper | 4.5:1 on `--bg` (7.17) and `--tint` (6.73) |
| `--pale` | `#d9b9c6` | only if you know why; second voice on the two dark fields | on `--ink` (8.15) and `--overprint` (11.12) |
| `--tint` | `#f8e7ed` | yes; the closing field, and the second voice printed on pink | `--ink` 12.29, `--muted` 6.73, and itself on `--accent` (4.70) |
| `--overprint` | `#120025` | with the two inks; it is meant to be what they make when they print over each other, and it is the footer | `--bg` on it (17.87) |
| `--rule` | `var(--ink)` | it follows the ink, so changing the brand dark changes the rules with it. Give it its own hex only if you want hairlines in a different colour | none, it never carries words |
| `--column` | `46rem` | rarely; it is the measure **the hero** locks to: the drawn promise, the lead and the right edge of the button all stop at 736px at 1440 | none |
| `--gap` | `clamp(1rem, 2.2vw, 1.5rem)` | rarely; the gap between blocks inside a section, 16px on a phone and 24px on a desktop, which is what keeps the phone page under the ceiling | none |

**`--column` does not govern the closing band.** At 1440 the drawn promise is 736px wide and the closing line is 537px, because the last section is a two-column grid and the drawn block takes the wider column while the ask sits beside it. That is deliberate — the closing line is the reprise, not the headline, and it is set smaller on purpose — but it is not the same measure, and an earlier version of this file claimed it was. If you want them identical, make `.last` one column and give `.say` the full sheet; the page then reads hero-shaped twice.

**The one rule that is not negotiable: pink and blue never carry each other.** Pink type on the blue field measures 2.61:1 and blue type on pink measures the same. On a pink field everything is paper (`--accent-ink`, 5.01) or `--tint` (4.70). On the blue field everything is paper (13.10) or `--pale` (8.15). This is the single mistake that will break the page, and the checker will catch it.

Backgrounds go paper, blue, paper, **pink**, paper, pale pink, near-black. No two neighbours share a ground. The solid pink field under the four steps is the page's one loud block after the hero and it is deliberate: a two-colour poster has to print the second ink somewhere big or it is a one-colour poster with a highlighter.

Leave the type and spacing scales. `--field` is what keeps the page under the phone ceiling.

## Type

**Two self-hosted subsets, and a mono stack for labels.** Decision 75, as amended on 13 September 2026, allows a design one display subset and one text subset on the same terms: under 40 KB each, an open licence, the licence file in the folder, and no external request. This design uses both, and the reason is in the second paragraph below.

**Display: Archivo Black**, a poster grotesque by Omnibus-Type, under the SIL Open Font License 1.1 (`archivoblack-OFL.txt`). Subset to **11,388 bytes**, kerning kept, 335 characters: Latin basic, the whole Latin-1 Supplement, Latin Extended-A, curly quotes, both dashes, the ellipsis, the bullet, the dagger pair, guillemets, `copyright`, `registered`, `trademark`, sterling, euro and the maths signs. It replaces `Arial Black`, which does not exist on iOS, so every iPhone that opened the first version of this page drew the justified block in a face its three numbers per line were never measured against. The `@font-face` declares `font-weight: 400 900`, one static weight answering the whole range, so a browser uses the real file at 900 rather than synthesising a bold. The stack falls back to Arial Black then Helvetica Neue, so a browser that refuses the file still gets something heavy.

**Text: Newsreader**, by Production Type, under the SIL Open Font License 1.1 (`newsreader-OFL.txt`). Instanced at weight 400 and optical size 16 and subset to **25,888 bytes**, 331 characters, the same coverage as the display face. **Why a second file rather than a system face:** the first version set the body in Trebuchet MS, and the cross-review of the nine designs found `field` using it too, with nothing left to move to — Verdana, Georgia, Palatino, Calibri, Constantia, Candara and Corbel are each already the body of another design in the set, and Tahoma is absent from iOS, where it would fall to Verdana and collide with `tempo` instead. **Why this face and not another grotesque:** the same review said both of this page's text voices were sans, and it was right. A newspaper text serif is the register a band's name actually appeared in before it appeared on a poster — the gig listings — and beside a black grotesque it reads as a different species rather than a lighter weight of the same one. It is also a warmer thing to read 800 characters of on hot pink and midnight blue than any grotesque would be.

Its fallback stack, named for each platform because nobody has rendered this page on Apple hardware: **Cambria** on Windows, **Charter** on macOS and iOS, **Times New Roman** on anything else, then the generic `serif`. None of those three is the body face of another design in the nine. A page that cannot load the file gets a text serif of roughly the same width, so line lengths hold; the drawn headline is unaffected, because it is measured against the display face and holds its own measure by `textLength`.

**Labels: a monospace stack** (`ui-monospace`, Cascadia Mono, Segoe UI Mono, Menlo, Consolas), for the bill strips, the captions, the parts in the line-up and the plain links. Small labels only, never a sentence, so the difference between Cascadia and Menlo costs nothing.

The scale, as rendered:

| | 1440 | 390 | 320 |
|---|---|---|---|
| drawn headline, cap height | **216px** | 105px | 85px |
| drawn band line, second page and 404 | 61px | 45px | 36px |
| drawn line-up name, cap height | 36px | 27px | 21px |
| running-order time | 63px | 22px | 22px |
| the doubt `h2` | 48px | 24px | 24px |
| section `h2` | 40px | 22px | 22px |
| step name, `h3` | 32px | 19px | 19px |
| first quote / second quote | 32 / 24px | 19 / 17px | 19 / 17px |
| service name, `h3` | 28px | 19px | 19px |
| lead | 20px | 17px | 17px |
| body, notes | 17px / 15px | 17px / 15px | 17px / 15px |
| labels | 13px | 13px | 13px |

Every `h2` outranks the `h3`s inside its own section at every width, which is what the two separate steps `--t-h` and `--t-h3` exist for.

**The 390 scale is a decision, not a leftover.** Most of this library documents its 1440 scale and lets the clamps decide what happens on a phone, which is the wrong way round: a tradesman's customers read these pages on a phone. Three things were set for 390 first and then allowed to grow.

1. **The drawn headline keeps the whole column.** At 390 its cap height is 105px against 17px of body, a ratio of **6.2:1**, and at 320 it is 85px, **5.0:1**. That is deliberately lower than the 12.7:1 it reaches at 1440, because the ratio is a consequence of letter count against column width and a phone column is narrow; what matters is that four stacked lines still fill the screen above the fold, which they do, and that the block stays flush, which it does.
2. **Everything between the headline and the body collapses to three sizes: 24, 22 and 19.** The doubt statement at 24, the section headings at 22, the `h3`s and the first quote at 19. A phone cannot carry the eleven sizes this page shows at 1440 without the middle of the scale turning to mush, so the middle of the scale was deliberately flattened and the *face* is left to separate a heading from a paragraph: black grotesque against a text serif, which is a bigger difference at 19px than any two sizes would be.
3. **The body does not shrink.** 17px and 15px at all three widths. The clamps on everything else are written to floor above the body rather than to scale with the viewport, which is why no heading on this page is ever less than 12 per cent larger than the paragraph under it.

The consequence, stated plainly: the drawn block is a desktop and large-phone effect before it is anything else, and at 320 the page reads as a well-set serif page with one very large poster line at the top, not as a poster. If that is the wrong trade for a business whose customers are all on phones, the change is to write a shorter first line, not to alter the clamps.

## The memorable thing

**Drawn justified type.** Each line is one inline `<svg>` holding one `<text>`, and the `<svg>` is sized to the column, so every line comes out flush on both edges and each finds its own height: a locked-up block, the way a poster locks a forme. It appears three times.

1. **The hero**, above the fold: the promise in four lines, alternating blue and pink.
2. **The line-up**, below the fold and structural: the five players drawn to one measure, their instrument in the margin. Delete the drawing and the section has no layout — that is the test the audit set, and this is the appearance that passes it. It also says something the copy does not have to: five names at exactly the same width, because nobody in this band is the support act. **That only holds because `.lineup` is one grid and each `li` is `grid-template-columns: subgrid`**, so the instrument column is sized once for all five rows. An earlier version gave every row its own grid and the five names came out 393.9 / 409.1 / 393.9 / 409.1 / 401.5px: a 15px rag on the one device that exists to justify type. Measured now: 391.6px five times at 1440, 294.8 at 390, 226.0 at 320. `.lineup__part` also carries `min-width: 3rem` so a browser without subgrid keeps the column.
3. **The last word**: the ask, in three lines, on the pale field.

Three, and no more. A fourth is where a device becomes an eyebrow rule.

**On a page that is not the front page it appears twice**, and both times smaller, because the measure is what sets the size. The title band locks two drawn lines to `--column-band`, 34rem against the hero's 46, so the same justified block comes out at 61px of ink at 1440, 45 at 390 and 36 at 320 — under the front page's 216 / 105 / 85 and over every heading on the page — without a `font-size` anywhere. The closing section keeps its three lines at the full measure. The 404 is the band and nothing else: two lines, *"NOT ON / THE BILL."*, the same alternating blue and pink, with the bill strip under them carrying the four facts a lost visitor still needs.

**How the three numbers per line work.** Each `<text>` is drawn at `font-size: 1000px` with `letter-spacing: -0.035em` and its baseline at `y="774"` in a box 830 units tall, and carries three numbers of its own in `index.html`:

- the `viewBox` is `<ink start> 0 <ink width> 830`, measured off Archivo Black, so the ink begins exactly at the left edge of the box and ends exactly at the right;
- `textLength` is the natural advance of that string in that face;
- `lengthAdjust="spacingAndGlyphs"` holds the line to that advance.

With the font loaded, `textLength` equals the real advance and nothing is distorted at all. Its job is the other case: a browser that does not get the file draws a different face and is squeezed or stretched to the same measure, so the block stays justified instead of ending somewhere random. There is no JavaScript and nothing re-measures on resize.

### To change a drawn line

Type the new words into the `<text>`, in capitals, then run the tool that ships beside this file:

```
node measure-drawn.mjs            rewrite the numbers and the labels
node measure-drawn.mjs --check    report drift and change nothing (exits 1)
```

**This is the only correct way to edit these lines, and it is not optional.** Change the words and leave the numbers alone and the page still looks finished: the block still justifies, no height moves, nothing clips, no contrast changes and `node tools/check.mjs` says SITE READY — while the glyphs are crushed to about forty per cent of their natural width and a screen reader announces the sentence you replaced. That was demonstrated on this page, not imagined. `measure-drawn.mjs` rewrites the `viewBox`, the `textLength` **and** the `aria-label` in one pass, prints the sentence a screen reader will be read for every stack, and stops with the character named if a word needs a glyph the subset does not hold.

It needs Node and nothing else: Archivo Black's advances, ink bounds and 391 kerning pairs are in the file, taken out of the subset and checked against Chrome's own measurement of all twelve shipped lines, exactly, to the unit. Run it on the unchanged page and it rewrites nothing, which is the proof it agrees with what is already here.

Two things it decides for you, and one it does not. It title-cases a name in the line-up and sentence-cases the first line of a stack, leaving later lines lower case, so the four hero labels read as one sentence. Where that is wrong — a proper noun in the middle of a promise — put `data-label="What it should say"` on the `<text>` and the tool uses it verbatim. What it cannot decide is whether the sentence is right: read the `a screen reader is read:` line it prints.

The console recipe is still the fallback where Node is not to hand: `const c=document.createElement("canvas").getContext("2d"); c.font='900 1000px "Archivo Black Subset"'; c.letterSpacing="-35px"; const m=c.measureText("YOUR LINE");` then `viewBox="${-m.actualBoundingBoxLeft} 0 ${m.actualBoundingBoxLeft+m.actualBoundingBoxRight} 830"`, `textLength="${Math.round(m.width)}"`, **and the `aria-label` by hand in the same edit**. `ctx.letterSpacing` is not in every browser and fails silently where it is missing, which is the other reason the tool exists.

**Two secondary systems, both of which carry facts.** The solid pink bill strip runs twice — under the hero with what is on, in the footer with how to reach the band. The 3px rules run over each listing. Nothing on this page is a shape for its own sake: the two overlapping printed circles the old version had in its proof section are gone, and so is the proof section.

## Second page

Every page that is not the front page, the sample `page/index.html` and `404.html` included, is built from three parts of the front page and one thing of its own.

**The title band.** `<section id="title">` is the first thing inside `main`, where the front page has the hero. It is the same forme locked to a narrower measure: two drawn lines on `--column-band`, 34rem against the hero 46, flush on both edges and alternating blue and pink, then the strapline and the ticket. On the pale ink, so the paper section under it is a change of ground. **Because the measure sets the size, there is no font-size to set**: the block comes out at 61px of ink at 1440, 45 at 390 and 36 at 320, under the front page 216 / 105 / 85 and over every heading on the page. From 68em the band takes the same two-column shape as the closing section, the drawn block on the left and the sentence and ticket on the right, so a band with no photograph in it still holds the whole sheet. Nothing else goes on the band: no photo slot, no running order, no third column. **Every drawn line on every page is measured by `measure-drawn.mjs`**, which now walks `index.html`, `404.html` and every `<folder>/index.html` beside it; `node measure-drawn.mjs --check` is the gate.

**The sections a second page may use.** Section styles here are keyed on the kit section ids, so a second page reuses a style by reusing the id, once per page: `#services` for the ruled `.listing` rows on paper; `#problem` for a statement, an answer and a framed slot on the blue field; `#how` for the four numbered steps on the pink; `#about` for the line-up grid; `#cta` for the last word with its own drawn stack at the full measure. Two to four of them, in an order that keeps two neighbours off the same ground: the sample page runs pale, paper, blue, pale. `#hero`, the four drawn hero lines and the bill strip under them are the front page, and the bill strip returns on the 404 because a lost visitor needs the four facts more than anybody. The sample carries no `data-optional`: a second page is copied whole and edited, never cut down.

**The nav.** The top trim carries the same four items on every page, in the same order, set in the mono like the number beside them, and the one for the page you are on carries `aria-current="page"` and is **printed in the second ink**: a solid pink block with the paper knocked out of it, uppercase, inside a 2px overprint keyline, which is the bill strip at the size of a label. The keyline is not decoration: a pink field on pale paper is 3.9:1, and the keyline is how the ticket holds its own edge too. The front page has no item of its own, so nothing is printed there. Deleting an optional section takes its nav item with it (`how` is "Booking", `about` is "The band"). Links are relative and resolved from the page own folder: the front page writes `#services` and `page/`; the second page writes `../#services`, `./` for itself, `../styles.css` and `../favicon.svg`. The 404 is the one exception: it writes root-relative links only (`/styles.css`, `/favicon.svg`, `/#services`, `/page/`, `/` for home), because a host serves `404.html` at whatever depth the missing address had, so a relative link on it would resolve against `/songs/typo/` and land nowhere; neither font is named in the markup, so `styles.css` reaches both by its own relative `url()`.

**The 404.** `404.html` at the folder root, `<title>` "Page not found · The Bellhops", `<meta name="robots" content="noindex">`, no meta refresh, and the same top trim and footer as every other page. The band, two drawn lines, *"NOT ON / THE BILL."*, one sentence carrying the link home inside it, the ticket, and the bill strip under it with the four facts. Nothing else, and no photo slot, so both states are the same page.

**Adding a page.** Copy `page/index.html` to `site/<slug>/index.html` and rename nothing else: the links in it are already relative to a folder one level down. Then replace, in it, the `<title>`, the meta description, the Open Graph title and description, the drawn lines and every section, **and run `node measure-drawn.mjs` before you look at it**, because a drawn line with the old numbers still renders, still passes every check, and is crushed to the old measure. Copy `404.html` to `site/404.html` once, whether or not there is a second page. On every page, the top trim gains the new item, and the checker compares the head, the trim and the footer across pages and warns when they drift. `styles.css` needs nothing added: the band, the printed current item and every section a second page may use are already in it.

## Motion

Two transition declarations, and nothing that moves on its own.

1. `.top__tel, .plain, .topnav a` — underline thickness and colour over 120ms, linear, so a text link answers a pointer. The three selectors are in one rule on purpose: they make the identical change on hover, and an earlier version animated one and snapped the other.
2. `.ticket` — background, border and colour over 120ms, linear, on the two buttons.

Under `prefers-reduced-motion: reduce` both are switched off, along with any animation, by a single block at the foot of the stylesheet.

No fade-in, no scroll animation, no hover lift, no sticky bar. Anything that moves on its own replaces this note first and stays inside three declarations, because the checker counts them.

## Notes

- **No JavaScript at all.** The drawn type, the empty photo state and the whole layout are markup and CSS. There is nothing here to break in a browser nobody has tested.
- **The `h1` says the promise once.** It used to say it twice: the drawn lines plus a visually hidden copy of the same sentence, which is what the audit saw and what a screen reader heard as a duplicate. Now each `<svg>` is `role="img"` with an `aria-label` in sentence case, and the `<text>` inside it is `aria-hidden`, because the contents of a `role="img"` graphic are presentational by definition. The accessible name of the `h1` is still the whole sentence, assembled from the four labels.
- **Why the `<text>` elements are marked `aria-hidden` matters for the checker too, and what it costs.** A `<text>` drawn at 1000px and scaled down reports a layout box about 60% taller than its ink, so a machine reading rectangles sees the lines overlapping each other and measures each line's colour against itself. Those two findings are artefacts and the shots show the lines clear of each other. The third consequence is not an artefact: **the biggest type on the page is the only text no contrast gate ever measures**, in any mode, and that is how the forced-colours failure below got as far as shipping. If you change `--ink`, `--accent` or anything about how the drawn lines are painted, the checker will tell you about every line on the page except the ones that matter. Look at them yourself.
- **`measure-drawn.mjs` travels with the page.** When this design is filled into `site/`, copy the script across with `index.html`, because the headline cannot be edited correctly without it and the first edit is usually the h1. It reads every page beside it, `index.html`, `404.html` and each `<folder>/index.html`, and needs nothing installed, so a site that has grown a second page is still one command to re-measure.
- **No sticky bar, and no fixed anything.** The number is reachable in four places that cannot cover a word: the top bar at every width, the button in the first screen, the button at the end, and the footer strip. All four clear 24 by 24px, which the checker tests. Every link and button on the page clears it **except the map link**, which is 57 by 17px because it is a word inside a sentence; WCAG exempts an inline target in running text and the checker implements that exemption. If you pull the map out of the sentence, give it padding.
- **Contact.** Four `tel:` links with the country code, three `mailto:` (two carrying a `?subject=`), a map link on the town name, and the hours as a real `<table>` with a caption and `scope="row"` — including the honest Saturday row, because a band that plays Saturdays does not answer the phone on one.
- **Forced colours.** Forced-colours mode overrides `color` and not `fill`, so a page that paints its biggest type with `fill` — this is the only one in the library that does — keeps that colour on a black ground. Shipped, the drawn lines went navy on black at **1.44:1**. There is now a `@media (forced-colors: active)` block that hands the drawn text `CanvasText` and its alternate lines `LinkText`, so the two-ink alternation survives as white and yellow on black at 21:1 and 19.6:1. Rendered, not reasoned. **No contrast checker can see this**, because the drawn `<text>` is `aria-hidden` and the checker's contrast walk skips `[aria-hidden="true"]`, so if you change how the drawn lines are coloured, look at the page in forced colours yourself.
- **Three warnings the checker prints, and the answers.** *"1 nowrap rule"* is `.top__tel`, which holds the phone number in the always-visible top bar; without it the number breaks after `000` at 320. *"Page length on a phone: 4,152px at 390, 4,403px at 320; with a photograph in every slot, 4,110px and 4,252px"* is inside the 4,500 ceiling in all four measurements and flagged for being within ten per cent of it: six sections, three services, four steps, five players, two framed blocks, two quotes and two tables, with no furniture hiding any of it. *"the widest is `.listing__note` at about 73 characters"* is one character of room at 1440 and the reason the service-note row in the table above stops at 115 characters rather than 120; the text serif fits more per line than the sans it replaced, which is why `.listing__note` is 29em and not 36em. If you add a section, take one out.
- **The other two pages, measured.** No sideways scroll on either at 1440, 390 or 320, empty or with a stand-in photograph in the slot. `page/index.html` is 2,649px at 1440, 2,652px at 390 and 2,778px at 320 empty, and 2,836 / 2,598 / 2,679 filled; `404.html` is 1,005 / 1,068 / 1,158 and has no slot to fill. Read from the pixels actually painted, at 1440 and 390 alike: on the band the blue drawn line is **12.29:1** on the pale field and the pink one **4.70:1**, both far above the 3:1 a line of type that size is held to; the strapline is 12.29:1, the ticket 5.01:1, the plain link 6.73:1; and the printed current nav item is paper on the second ink at **5.01:1**, with its keyline against the paper. Adding the nav cost the front page 63px at 320, which leaves it at 4,466px empty, inside the 4,500 ceiling.
- **Line length.** All sixteen paragraphs measure between 45 and 75 characters a line at 1440, the widest 73. Every `max-width` on the page was re-measured when the text face changed, because Newsreader sets about ten per cent more characters in the same width than Trebuchet did: the service note went 36em to 29em, the notes 34em to 30em, the answer 33em to 28em. The widths are in `em` rather than `ch` on purpose, because `ch` on a wide face is a much narrower column than it looks.
- **Which house formulas this page holds, and which it breaks.** It holds decision 30's two-part declarative cadence in the drawn promise ("Five pieces, one full dance floor.") and nowhere else. It deliberately breaks five shapes the cross-review found running across the library: the hero lead is not "[count] on [street], [suburb], [services], [days]" but a sentence about the second set, because the pink strip under it carries the specs; the about lead carries no "N years elsewhere" and no year-and-count; the closing note does not open with "Most" or "usually"; the two quote attributions are sentences rather than "Firstname, [qualifier]"; and the four section headings avoid "From your ___ to ___", the three-item comma list, "___, and when ___" and "When the ___ is ___". If you rewrite this page, those five are the ones to keep clear of: every one of them was a sentence six other designs had also written.
- **The running order is three columns across, and one row per set below 25em.** Three narrow columns at 320 put "Seventies soul" in a 75px track and `overflow-wrap: break-word` split it as "Seventie / s soul", inside the frame that is this design's whole answer to an empty photo slot. Below 25em each set is now a row: the time on the left, the set and its music beside it. A running order reads top to bottom just as well as left to right.
- **Section ids are the kit's own** (`hero`, `problem`, `services`, `how`, `about`, `cta`, `contact`) so the kit's skills and links resolve, even though not one heading on the page uses the words those ids suggest. The six banned headings do not appear and nothing is within two words of them: the sections are called *Ceremony, canapés, or all night*, *From your date to our load-in*, *The five of us, and the van* and *Getting hold of Callum*.
- **The blue.** `#16235e` was on the audit's collision list with three other library blues. It stays because it is a midnight press blue rather than a mid blue, because it is half of a two-ink system rather than a brand colour, and because the three it collided with are all being rebuilt or retired. If a fourth design ever arrives in this family, this is the one with the pink and it should not be the one that moves.
