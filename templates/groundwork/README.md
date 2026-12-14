# groundwork

The landscaper's page, for a business whose real skill is under the lawn, and the one page in this library that is not printed on paper. The ground is bedrock, because the whole idea is what is underneath: you start at the bottom of the hole and come up. The layers climb as you scroll, gravel, then the clay the terrace is cut into, then one band of daylight where two customers speak, and the page closes back into the ground under the footer. Sample business inside: **Redgum Landscapes**, a fictional retaining-wall and drainage crew on the sloping blocks around Ballarat. Ships in the no-photo state and is finished that way.

Three pages ship in the folder: the front page in `index.html`, a sample second page at `page/index.html` (retaining walls), and `404.html` at the root for every address that is not a page. All three share one `styles.css`, one top bar and one footer. **## Second page** says what the band is, which sections a second page may use, how the nav marks the page you are on, and what to copy when a page is added.

Six sections, in this order: the hero, the work, why walls fail, how a job runs, ten years in the clay, and the last word. There is no separate proof band; the two things customers said are two ruled rows inside the about section, each labelled with the place and the ground its job was dug in, which is the only thing that ties a testimonial to this page's idea.

## Replace these

Every sample detail on the page, with the length of the sample so a replacement lands in the same shape. Counts are characters, spaces included, extracted from the markup by script rather than estimated; the page holds anything inside the range and starts to look different outside it. After filling, search `site/` for each sample and expect no hits outside comments, except a value that is truly theirs (step 2 of `templates/README.md`).

| Slot | Sample | Count | Works between | Where |
|---|---|---|---|---|
| Business name | Redgum Landscapes | 17 | 8–26 | `<title>`, Open Graph, top bar, footer, copyright, `favicon.svg` |
| `<title>` | Redgum Landscapes: retaining walls, Ballarat | 44 | 38–58 | head |
| Meta description | Retaining walls, paving, drainage and planting… | 144 | 70–150 | head, and again as the Open Graph description |
| `h1`, the promise | Level ground on a block that never had any. | 43 | 28–46 | hero, at 123px at 1440 and 44px at 390. Past about 46 characters the headline takes a fourth line at 1440 and a sixth at 320: render 320 and re-run before shipping |
| Hero lead | A bench cut into the clay, drained, walled, and then planted. | 123 | 95–140 | hero |
| Call button | Call Tom, 0400 000 005 | 22 | 10–24 | hero and the last word, the same words both times |
| Note under the button | Ring from the block, if you can see the slope. | 46 | 26–56 | hero |
| Fact | Ten years in Ballarat / Crew of four / One job at a time | 12–21 | 8–26 | three, in mono, on the horizon. Delete any of them |
| Section heading | From the topsoil down to the rock | 26–38 | 20–42 | four `h2`: the work, how a job runs, about, footer |
| Statement heading | The wall is the easy part. What sits behind it isn’t. | 53 and 31 | 24–56 | two `h2` set large: why walls fail, and the last word |
| Section note | Four things, in the order the ground meets them. | 48 | 30–58 | one, in mono, under the work heading |
| Service name | Planting and lawn / Drainage | 8–20 | 6–55 | four `h3`. A name wraps at about 55 characters in the 864px column at 1440, inside its own grid track, never under the colour cell |
| Service note | Beds, mulch, turf, irrigation. Last, once the ground under it drains. | 69, 78, 104, 106 | 44–112 | four, deliberately four different lengths |
| Layer name | Topsoil / Base / Heavy clay / Rock | 4–10 | 3–12 | four, in mono, right of each service |
| Layer depth | 0 to 300mm / from about 1.2m | 10, 12, 13, 15 | 6–16 | four, in mono. These are the sample's ground, not anyone's: measure the real block or delete the column. The longest is the string the checker's `nowrap` warning names |
| Stage label | Day one / Inside a week of the visit | 7–26 | 5–28 | four, in mono, hard right of each tread |
| Step sentence | You ring, or send a photo of the slope and what it does when it rains. | 61, 70, 81, 83 | 55–95 | four |
| Aside | The visit, the levels and the test hole are part of quoting the job… | 108 and 128 | 80–135 | two, one in why walls fail and one under the terrace |
| Why-walls-fail lead | A bowed wall on this side of Ballarat is a drainage story. | 125 | 95–140 | one |
| About paragraph | The ground here is heavy clay under a thin skin of topsoil… | 164 and 176 | 130–200 | two |
| Closing lead | Send a photo of the slope, and say where the water goes after a downpour. | 117 | 90–140 | one, in the last word, beside the closing statement |
| Ground label | Mount Pleasant. Wall, clay at 400mm. | 36 and 36 | 20–44 | two, in mono, above each testimonial. The place lives here so the attribution can be a sentence |
| What a customer said | They worked out why the old wall was bowing before they quoted. | 86 and 107 | 60–120 | two, recorded permission only. Different lengths on purpose |
| Who said it | Anna had the old wall out in March | 28 and 34 | 18–44 | two. A clause with a verb in it, not a name and a qualifier |
| Drawn label, the hole | topsoil, 0 to 300mm | 12–19 | 6–22 | five, inside the first figure. They are also the figure's accessible name, so edit both or the checker flags the drift |
| Drawn label, the wall | ag line to the outlet | 4–21 | 4–24 | five, inside the second figure, same rule |
| Figure caption | Mount Pleasant, before the wall was quoted. | 34 and 43 | 20–52 | two, under the frames, and they stay when the drawing is deleted |
| Nav label | The work / Walls / How it runs / The number | 5–11 | 4–12 | four, on every page, at every width. Four labels of this length sit on one line at 320; longer ones wrap, which costs the front page about 26px of a 4,500 budget |
| Reach label | Ballarat, and forty minutes out | 12–31 | 10–34 | four links in the footer |
| Hours row | Monday to Friday, 7am to 5pm | 6–16 day, 6–21 value | day to 18, value to 24 | three rows |
| Service area | Redgum Landscapes. On site around Ballarat, Buninyong and Creswick. | 67 | 40–86 | footer |
| Hours caption | When the phone is answered | 26 | 16–34 | footer table |
| Page `<title>` | Retaining walls | 36 | 30–58 | the second page head, with the business name after a pipe |
| Page meta description | Sleeper, block and rock retaining walls around Ballarat | 147 | 70–150 | the second page head |
| Band `h1` | A wall is a drain with a face on it. | 36 | 24–48 | the second page title band, at 56px at 1440 and 30px at 390. Past about 48 characters it takes a fourth line over the drawing |
| Band lead | Sleeper, block or rock, from a garden edge | 158 | 90–170 | the second page band, one sentence |
| Band note | Send a photo of the wall and say what it does after a downpour. | 62 | 30–80 | under the band button |
| Band fact | Drainage priced in | 18–23 | 8–26 | three on the second page band, on the same hairlines as the hero facts |
| Second-page heading | Four walls, by what has to hold them up | 39 | 18–44 | the second page `services` |
| Second-page note | Read top down. The taller it stands, the more of it is underground. | 67 | 30–75 | under it, in mono. Over 75 characters a line the checker blocks |
| Wall name | Garden edging | 13–24 | 6–55 | four `h3` on the second page |
| Wall note | Sleepers on stakes, holding a bed | 105–146 | 60–150 | four |
| Wall depth | Low / to about 400mm | 3–16 | 2–18 | four, name over quantity, hard against the right |
| Second-page statement | Every bowed wall we pull out had nowhere for the water to go. | 60 | 34–66 | the second page `problem`, on the daylight band |
| Second-page lead | The blocks are rarely the fault. | 148 | 90–170 | the same |
| Second-page aside | So the quote prices the gravel, the ag line and the outlet | 159 | 90–170 | the same |
| Second-page closing | Send a photo of the wall. | 25 | 16–36 | the second page `cta` |
| 404 `<title>` | Page not found · Redgum Landscapes | 34 | 20–48 | `404.html` only |
| 404 `h1` | Nothing is holding that address up. | 35 | 24–48 | the 404 band |
| 404 sentence | The page you asked for has been moved or was never dug. | 202 | 110–230 | the 404, carrying the link home inside it |

Sample values to swap, in full: `Redgum Landscapes`; `Tom Brennan`, `Tom`; `Anna`, `Kate`; `0400 000 005` shown four times and `tel:+61400000005` linked four times; `tom@redgumlandscapes.example` (once, carrying a `?subject=`); `instagram.com/redgumlandscapes`; the Google Maps link, which searches `Ballarat VIC 3350`; `Ballarat`, `Buninyong`, `Creswick`, `Mount Pleasant`, `Brown Hill`, `Victoria`; the four layer depths and the five depths drawn inside the first figure; `1.4m` drawn inside the second; `eight years`, `six weeks`, `7am to 5pm`, `2026`.

Claims that go or get replaced, never adapted: both testimonials, the ten years, the eight years of civil work, the fixed written quote, the itemised drainage, the start date in writing, every depth in the service list, and every depth drawn inside the two figures. Each of those is a promise somebody can be held to, and the depths are the one thing a customer will check against their own block.

Curly apostrophes are used throughout (`&#8217;`) and the font subset carries them, along with all of Latin-1 and all of Latin Extended-A, curly double quotes, en and em dashes, the ellipsis, `€`, `°`, `©`, `×` and the prime marks.

## Optional sections

`problem` and `how` both carry `data-optional` in the markup, and the `how` nav link goes with its section (step 3 of `templates/README.md`). `hero`, `services`, `about` and `cta` stay, and so does the footer: they are the promise, the work, the people and the number.

The page paints four grounds and they climb: **bedrock** for the hero and the work, **gravel** behind the argument about drainage and again under the last word, the **clay** the terrace is cut into, and one band of **daylight** where the two customers speak. The grounds around the optional pair are chosen so that deleting either or both never leaves two of the same colour side by side. The one repeated join is deliberate: the hero and the work are both bedrock, because the hero drawing's lowest layer is that colour and the seam between them is the point of the page.

Proved rather than asserted, by cutting the sections and re-running `node tools/check.mjs --design` on the result. The empty and filled numbers are identical because the drawn empty state holds the same aspect as the photograph that replaces it:

| Cut | Sections | 390px | 320px | Verdict |
|---|---|---|---|---|
| nothing | 6 | 4,265px | 4,423px | SITE READY |
| `problem` | 5 | 3,695px | 3,805px | SITE READY |
| `how` | 5 | 3,688px | 3,823px | SITE READY |
| both | 4 | 3,118px | 3,205px | SITE READY |

Nothing floats when a section goes: no rule is drawn against the section above it, and the figure that leaves with `problem` takes its whole frame with it, so the page never ends up with a keyline round nothing. Cutting `problem` leaves one photo slot, which is worth saying out loud before you cut it.

The four steps in `how` are the only numbered thing on the page, because they are the only sequence. No numerals anywhere else.

## Photo slots

Two, both shipping empty (`is-empty`, no `<img>`); fill per step 5 of `templates/README.md`.

| Slot | `data-photo` | Aspect | Frame at 1440 | Empty | Filled |
|---|---|---|---|---|---|
| The hole | `dig` | 3:2 | 389px, holding a 365px drawing or image | **a test hole in profile**: the four layers cut through, the hole tapering down past the clay into rock, and five depths labelled against it | `aspect-ratio: 3 / 2`, `object-fit: cover`, 10px of matting inside a 2px keyline |
| The wall | `wall` | 16:9 | 389px | **the wall in section**: six courses of sleepers on a footing, gravel backfill hatched behind them, the ag line at the toe and the outlet running away down the fall, with the 1.4m drawn as a dimension off the front grade | `aspect-ratio: 16 / 9`, `object-fit: cover`, the same matting |
| Three walls | `walls` | 3:2 | 389px | **three walls on one ground line**: a garden edge, a sleeper wall and one tall enough to want a permit, each with its gravel backfill, and the permit height as a dashed line across all three | `aspect-ratio: 3 / 2`, `object-fit: cover`, the same matting |

**The empty state is the device, not a component.** Both slots used to be the same thing, a caption over three or four rows of a name against a right-aligned value, and the 2026-09-13 cross-review found that exact component in six slots across four designs and twice on this page. They are now two different sections cut through the job, which is the page's own idea doing work below the fold rather than a table standing in for a picture. Neither drawing is a decoration: every depth in them is a number a customer checks against their own block.

**Delete the drawing when you put a photograph in.** `.shot:not(.is-empty) .cut` hides the `<svg>`, it does not remove it, and step 2 of `templates/README.md` greps `site/` for every sample string: an owner who fills a slot and leaves the drawing in place ships hidden markup carrying depths that are not theirs. So when you fill a slot, **delete the `<svg class="cut">` inside that figure and keep the `<figcaption>`**. The CSS rule stays, because it keeps the page right while the owner is still looking at it.

**Nothing on this page is `display: none` on a figure, at any width.** What it costs, stated plainly: the two frames are 388px of the phone page, and they cost exactly the same whether they hold a drawing or a photograph, because the drawing carries the slot's aspect. The page is 4,265px at 390 in both states.

**The frame is a hole in the ground.** The inside of a figure is always bedrock, whatever band the figure sits in, with a 2px keyline in that band's own hairline colour: on the gravel band you see the keyline, on the daylight band you see the dark mat itself. Rendered against a near-black photograph at 1440 and 390 to check that the frame survives, not reasoned about.

No type sits over either photograph at any width, so neither needs a scrim. If you move a heading onto one, put a scrim under it that holds 4.5:1 and re-run the checker, which measures the pixels actually painted behind the words.

## Images

What a picture has to be to sit in this design, and three words to hand to a photo search or an image tool. The mood words describe the picture, never the business.

| Slot | Ratio | Crop to | What the CSS does |
|---|---|---|---|
| `dig` | 3:2 | 3:2, landscape, the open hole with the cut face filling the middle third, taken standing over it so the layers read as bands. The image is **365px wide at 1440** and full width on a phone, so it is composed for the phone | the `<img>` holds `aspect-ratio: 3 / 2` with `object-fit: cover`, so a photo of the wrong shape is cropped rather than squashed. The 10px of matting is padding on the figure, so the crop is not affected by it |
| `wall` | 16:9 | 16:9, a finished wall along its length, from square on rather than down the line, with enough of the ground above and below it to show what it is holding back. The image is **365 by 205px at 1440** | `aspect-ratio: 16 / 9` with `object-fit: cover`. Wide at every width, because a standing crop leaves a hole beside the text at 1440 |

**Mood:** excavated, overcast, mid-job.

A photograph of the actual hole, with the clay and the topsoil visible as two different colours, is worth more here than a finished wall: it is the one picture that says what the page says. If there is none yet, ship empty; both frames already hold a drawing of the same thing.

## Social card

The picture that appears when somebody sends the link, 1200 by 630, drawn by `node tools/social-card.mjs` from the tokens below and the words already on the page. It uses no photograph: type on this design's own colours.

- Ground: bg
- Device: bar

A lit dark, `#1b2124`, the same value as the page, the hero, the work section and the bedrock inside the hero drawing, so the card is the page with the drawing taken out rather than a second surface. The moss `--accent`, the one colour here that is not in the ground and that means *tap this*, is the bar along the top edge, which is also the only thing on a card this dark that carries at message size. The name and the promise set in Saira, and the foot carries the first thing the page asks a visitor to do, "Call Tom, 0400 000 005", in the moss.

A real photograph of the work beats it. The open hole with its cut face in the middle third, cropped to 1200 by 630, is a better thing to arrive in somebody's messages than any card, and `build`'s image step says how to use one instead. The card is what ships until there is one.

`apple-touch-icon.png` is drawn in the same run, 180 by 180, from `favicon.svg`: the icon iOS puts on the home screen, where without it the phone saves a picture of the page instead. Redraw it whenever the favicon changes.

## Tokens you may change

At the top of `styles.css`. Floors are the contract's: 4.5:1 text, 3:1 buttons, focus rings and any non-text mark. Shipped ratios in brackets, all of them calculated from the hex values and then confirmed by `node tools/check.mjs`, which reads the colour actually painted behind every line at two widths.

**This page is inverted, and that is the decision to understand before changing anything.** Eight of the nine designs in the relaunch are printed on warm paper. Groundwork is not, because its whole idea is what is under the ground: the page ground is bedrock and the bands climb out of it. The first version shipped `#e4e0d7`, CIE76 2.09 from `bold-trade`'s, which is under the just-noticeable threshold; the second moved to a cool stone at 4.08; this one leaves the family.

| Token | Sample | Change | Floor |
|---|---|---|---|
| `--bg` | `#1b2124` | rarely. It is the page, the hero, the work section, the footer **and** the bedrock layer inside the hero drawing, and the seam between the drawing and the section under it only exists because those are one value | `--ink` 12.53, `--muted` 7.26, `--accent` 6.87 on it |
| `--ink` | `#dfe3dc` | yes, with `--bg`. On a dark page this is the light | as above |
| `--muted` | `#a7afab` | only if you know why; second voice on bedrock and on gravel | `--bg` 7.26, `--tint` 5.34 |
| `--accent` | `#8fb45f` | yes, from the logo or the brief. It is the only colour on the page that is not in the ground, and it means one thing: *tap this*. It is the **same moss hue** as the light-ground version, 125 degrees, lifted from L\* 35 to L\* 69 because the page inverted | 3:1 as a button on `--bg` (6.87) and on `--tint` (5.35); `--accent-ink` on it 7.11 |
| `--accent-ink` | `#16200c` | with `--accent`; it is the type sitting on the button | as above |
| `--tint` | `#2f383c` | yes; gravel, the drainage band and the last word. Keep a real step from `--bg`: this is ΔE2000 **7.25** from it | `--ink` 9.22, `--muted` 5.34, `--accent` 5.06 |
| `--paper` | `#dcdfd6` | yes, but sparingly. It is one band, where the two customers speak, and it is the only daylight on the page. Spend it twice and the inversion stops meaning anything | `--on-paper` 11.07, `--on-paper-muted` 5.79, `--accent-paper` 5.71 |
| `--on-paper` / `--on-paper-muted` / `--accent-paper` | `#22282b` / `#4b5452` / `#425a29` | with `--paper`. `--accent-paper` is the original dark moss, the same hue as `--accent` | as above |
| `--clay` | `#c1ab83` | yes, but it is doing two jobs: the third layer of every drawing and the ground the terrace is cut into | `--ink` there is `--on-paper` at 6.70, `--on-clay-muted` 4.64. **The light moss is only 1.9 on clay**, which is why the clay band re-points `--muted` and `--accent` at `--on-clay-muted` |
| `--on-clay-muted` | `#3a423f` | with `--clay` | 4.64 on `--clay` |
| `--well` / `--on-well` / `--on-well-muted` | `#1b2124` / `#dfe3dc` / `#a7afab` | leave them. They are the inside of a figure frame, which is bedrock in every band, because a frame on this page is a hole in the ground | 12.53 and 7.26 on `--well` |
| `--soil` `--ochre` `--clay` `--gravel` `--stone` | `#3f3527` `#a87f2e` `#c1ab83` `#6b7377` `#8b9295` | yes, together, if the local ground is a different colour. They are the fills in three drawings and the blocks beside the services; **no text is ever set on any of them** | none, they never carry words. As blocks on bedrock they measure 4.45, 7.30 and 3.37 |
| `--soil-cell` | `#4e412f` | with `--soil` | **1.64 on `--bg`**, and that is a deliberate loss. Topsoil is dark by definition, and lifting the block to 3:1 against bedrock makes it the ochre block below it, which is the worse failure. The answer is the edge: every `.core__layer` carries a 1px `--rule-deep` border at 3.09, so the first cell is bounded even where its fill is not |
| `--rule` / `--rule-tint` / `--rule-clay` / `--rule-paper` / `--rule-deep` | `#767f7b` / `#7e8883` / `#67583b` / `#6d7268` / `#646e6b` | rarely; hairlines and cell edges only. Five of them because a hairline has to clear 3:1 on bedrock, on gravel, on clay and on paper, and one value cannot | 3.95, 3.27, 3.10, 3.66 and 3.09 on their own grounds |

Backgrounds run bedrock, bedrock, gravel, clay, daylight, gravel, bedrock. Only one pair repeats and it is the seam under the hero. If you flatten the clay band into gravel, the terrace and the section above it merge and the climb stops being a climb.

Leave the type and the spacing scales. `--t-display` is the page.

## Type

Two families that disagree, and a third voice that only ever says a number.

**Display: Saira**, by Héctor Gatti at Omnibus-Type, under the SIL Open Font License 1.1 (`saira-OFL.txt` in this folder, which stays with the font wherever it goes). Self-hosted and subset: `saira-subset.woff2`, **35,036 bytes** and 379 glyphs (the checker prints 34 KB, counting kibibytes), the width axis instanced to a semi-expanded 110 and the **weight axis kept live from 500 to 800**. The page uses two of those weights, 800 for the wordmark, the headline and the section heads and 700 for the service names; the axis is live rather than pinned so an owner can reach the others without a second file. Subset to Latin basic, **all of Latin-1 and all of Latin Extended-A**, curly quotes, en and em dashes, the ellipsis, `€`, `°`, `©`, `×` and the prime marks, verified character by character against the `cmap`. It is a square-shouldered industrial grotesque, flat-sided and level, which is what the drawing is; it is here because "level" is the word the business sells. It is in this folder, so the page fetches nothing from anybody else's server. The stack falls back to Saira Semi Expanded, Arial Black and Segoe UI, so a browser that refuses the file still gets something heavy and wide.

**Body: Candara on Windows, Optima on a Mac, Gill Sans on an iPhone.** That is the honest way to say it: **Candara does not ship on macOS or iOS at all**, so the fallbacks are not fallbacks for most visitors, they are the face. All three are humanist sans with flared stems and a calligraphic axis, drawn by a hand where Saira is drawn by a machine, which is the disagreement the page is built on, and all three keep it. Probed by canvas width on this Windows machine the body renders **Candara at 535.21** against Segoe UI 570.33, Arial 575.92, Corbel 526.62, Verdana 653.44 and Trebuchet 573.73, so it really is Candara here, and no other design in the relaunch set uses it.

One consequence worth knowing before you change a cap: `ch` is the width of the zero in whatever face actually renders, so the 52ch caps below resolve to about 71 characters in Candara and to some other number in Optima and in Gill Sans. Every measure figure in this README is a Windows measure. Nobody has yet rendered this page on a Mac; when somebody does, count the longest line and write the number in here.

**Numbers: a mono stack**, Consolas first and Menlo for a Mac. Every measured quantity on the page is in it and nothing else is: the depths, the hours, the stage labels, the three facts, the labels inside both drawings, the place and ground over each testimonial, and the phone number in the top bar. That rule is what makes the page feel surveyed rather than styled.

### Two scales, both chosen

Most designs in this library set a desktop scale and let the phone be whatever the clamps produce. The 2026-09-13 cross-review measured that across the set: at 390, six of nine ratios land between 2.00 and 2.53, which nobody decided. Both ends of this one are decided, and they are different decisions.

| | 1440 | 390 | 320 |
|---|---|---|---|
| `h1` | 123px | 44px | 38px |
| band `h1`, second page and 404 | 56px | 30px | 30px |
| `h2` statement | 44px | 28px | 28px |
| `h2` section head | 36px | 20px | 20px |
| `h3` service name | 30px | 18px | 18px |
| quote | 22px | 16px | 16px |
| lead, and most prose | 19px | 16px | 16px |
| body | 17px | 16.2px | 16px |
| small | 15px | 15px | 15px |
| mono | 13px | 13px | 13px |
| **display over the lead** | **6.47:1** | **2.76:1** | **2.38:1** |

**1440, 6.47:1.** The first version of this page ran 151px and 7.96:1, which is 9.2 per cent from `field`'s 7.29 where the contract asks for twenty. It moved, not field, because 151px was also the headline that ran to four lines at 43 characters. The twenty-per-cent rule cannot actually be met here: the gap between `bold-trade`'s 5.88 and `field`'s 7.29 is 24 per cent wide, so nothing placed inside it clears twenty on both sides. 6.47 is the geometric middle of that gap, **10.0 per cent above bold-trade and 11.2 per cent below field**, which is the best available, and it is measured against the 19px lead because that is the size carrying most of the prose on this page. Nine distinct rendered sizes at 1440.

**390, 2.76:1, and that one is deliberately outside the cluster.** Six of nine designs land between 2.00 and 2.53 on a phone. This page floors the headline at 44px rather than at the 38px the desktop clamp would give it, which puts it at 2.76 and costs about 30px of scroll, because on a phone the headline is the only thing above the drawing and the drawing is 96px: a smaller step there leaves the first screen with nothing in it. At 320 the floor takes over at 38px and the ratio is 2.38, inside the cluster, and that is the width where the height ceiling decides and the type does not get to.

## The memorable thing

**The ground in cross-section.** It appears four times, which is the cap, and every one of them is information.

1. **The hero**, above the fold: five layers of topsoil, ochre subsoil, clay, gravel and bedrock, drawn as inline SVG at up to 380px, with the promise sitting above it. The drawing's bottom layer is the page's own colour and so is the section under it, so there is no findable join: the page opens inside the ground rather than on top of a picture. This seam is the reason the page is dark.
2. **The work**, below the fold and structural: the same section stood upright and set to page scale. Four services, read top down in the order the ground meets them, each with the layer it works in as a solid colour block down the left and its depth in mono hard against the right. The blocks sit flush with a 1px negative margin, so the column they make is a continuous core sample and not four chips, and each carries a 1px `--rule-deep` edge so the topsoil block is bounded even though its fill is nearly the page's.

   **What deleting the column actually does**, because the first version of this README asserted it rather than running it: strip the four cells and reset the grid and the section is still a ruled ledger, with the depths hard right and a hairline between the rows. It loses its identity, not its layout. That is the truer claim. Under Windows high contrast the cells would have gone the same way, because a CSS background on an empty element is repainted Canvas, which is why they carry `forced-color-adjust: none` — rendered with forced colors active and checked, at `pair3-shots/groundwork-forcedcolors-services-1440.png`.
3. **The test hole**, inside the first figure frame: the four layers again, cut through by a tapered hole that stops in the rock, with five depths labelled off it. It is the picture the section beside it is describing.
4. **The wall in section**, inside the second figure frame: six courses of sleepers on a footing, gravel backfill hatched behind them, the ag line at the toe, the outlet running away down the fall, and the 1.4m drawn as a dimension off the front grade.

The last two replaced a component the cross-review found in six slots across four designs, and twice on this page: a caption over three or four rows of a name against a right-aligned value. Two copies of one table on one page is not an empty state, it is a gap filled twice. A thin reprise of the drawing above the footer went at the same time: on a page that is already the ground, the page never leaves it, and a fifth appearance is where a device becomes an eyebrow rule.

**On a page that is not the front page it appears twice, and the first one is the band.** The title band paints the same five layers under the promise, at half the hero height: `clamp(64px, 14vw, 200px)` against the hero `clamp(96px, 26vw, 380px)`, without the stones, because the pebbles in the gravel are the hero. It ends in bedrock, and the section under it is bedrock, so a second page opens with the same seam the front page opens with, at a smaller scale. The second appearance is the section the page is about: on the sample second page that is the core sample again, four walls read top down by what holds them up, and a third drawing inside the figure frame showing three walls on one ground line. The 404 is the band and nothing else, which is why it is the one page here where the drawing is the last thing on it before the footer.

Two further grammars carry the idea without drawing it again, and both are information rather than ornament:

- **The ruled row with a measurement.** A name, a hairline, and a number in mono against the right edge. It is the service depths, the stage on each tread of the terrace, the footer hours and the place-and-ground label over each testimonial. Labelling a testimonial with the ground its job was dug in, rather than with a star rating, is the only thing that makes a quote belong to this page. The cross-review counted six of nine designs using some version of this shape, which is fair; here it is the secondary grammar and not the device.
- **The terrace**, in "The block, from first cut to last load": four steps, each one a course lower and a course further in than the one above, with the riser hairline of the cut down its left side. It is cut and fill as a layout, and it is the appearance whose deletion test passes outright: take the indents and the risers away at 62em and the section really is four paragraphs. Each tread ends in its stage, right-aligned in its own grid column exactly as a service depth is, so the rules stop at something rather than running on past the last word. **Below 62em there are no indents**, because a 280px column has nothing to give away: a phone gets four ruled steps with mono stage labels and not the stair. That is the one place where a phone sees less of this page's idea than a desktop does.

## Second page

Every page that is not the front page, the sample `page/index.html` and `404.html` included, is built from three parts of the front page and one thing of its own.

**The title band.** `<section id="title">` is the first thing inside `main`, where the front page has the hero. It is the same ground in section at half the depth: the words on the gravel band, the `h1`, one lead, the call button and its note, three facts on hairlines in the column beside them from 46em, and then the strata drawing, five layers ending in bedrock so the bedrock section under it is the ground the drawing stops in. That seam is what the front page makes between the hero and the core sample; the band makes it again, smaller, and without the stones. The `h1` is `--t-band`, 56px at 1440 and 30px at 390 and 320, between the front page 123 / 44 / 38 promise and its 36 / 20 section heads. Nothing else goes on the band: no figure frame, no core sample, no stones.

**The sections a second page may use.** Section styles here are keyed on the kit section ids, so a second page reuses a style by reusing the id, once per page: `#services` on bedrock for the core sample, four rows with a layer cell and a measured depth; `#problem` for words and a framed drawing side by side, on the gravel band or the daylight one; `#how` on the clay band for the terrace, **and exactly four steps**, because the stair is built on four; `#about` for the about grid and the two ruled testimonials; `#cta` for the last word on gravel. Two to four of them, in an order that keeps two neighbours off the same ground: the sample page runs gravel, bedrock, daylight, gravel. `#hero`, its 380px drawing and the pebbles in it are the front page. The sample carries no `data-optional`: a second page is copied whole and edited, never cut down.

**The nav.** The top bar carries the same four items on every page, in the same order, and **it is now visible at every width**. It used to be hidden below 46em, which was right for one page and wrong the moment there were three: a phone could not reach the second page at all. It wraps instead, and four labels of five to eleven characters sit on one line at 320. The item for the page you are on carries `aria-current="page"` and takes the moss rule the hover state draws, plus the moss itself on the label: the only mark this bar has ever made, made permanent. The front page has no item of its own. Deleting an optional section takes its nav item with it (`how` is "How it runs"). Links are relative and resolved from the page own folder: the front page writes `#services` and `page/`; the second page writes `../#services`, `./` for itself, `../styles.css` and `../favicon.svg`, and `../#contact` for the footer, so every page sends a visitor to the same one. The 404 is the one exception: it writes root-relative links only (`/styles.css`, `/favicon.svg`, `/#services`, `/page/`, `/` for home), because a host serves `404.html` at whatever depth the missing address had, so a relative link on it would resolve against `/walls/typo/` and land nowhere; the font is not named in the markup, so `styles.css` reaches it by its own relative `url()`.

**The 404.** `404.html` at the folder root, `<title>` "Page not found · Redgum Landscapes", `<meta name="robots" content="noindex">`, no meta refresh, and the same top bar and footer as every other page. The band with `title--lost`, which only adds air over the drawing: the `h1`, one sentence carrying the link home inside it, the call button, the note and the three facts, then the strata. Nothing else, and no photo slot, so both states are the same page.

**Adding a page.** Copy `page/index.html` to `site/<slug>/index.html` and rename nothing else: the links in it are already relative to a folder one level down. Then replace, in it, the `<title>`, the meta description, the Open Graph title and description, the `h1`, the lead, the facts and every section; keep the head, the top bar, the strata drawing and the footer byte for byte apart from the `href` of the page own nav item. If the page carries a figure, **delete the `<svg class="cut">` when a photograph goes in**, exactly as on the front page. Copy `404.html` to `site/404.html` once, whether or not there is a second page. On every page, the top bar gains the new item, and the checker compares the head, the top bar and the footer across pages and warns when they drift. `styles.css` needs nothing added: the band, the current item and every section a second page may use are already in it.

## Motion

Two transition declarations and one keyframe animation, which the checker counts as two `transition`/`animation` statements in the stylesheet.

1. `.strata--hero` — `settle`, a 14px rise over 900ms on a single ease, once, on load, on the hero drawing only. It is the ground settling into place under the promise. The two reprises do not carry it, so nothing on the page moves twice.
2. `.btn` — background-colour and border-colour over 120ms linear, so the two call buttons answer a pointer.
3. Under `prefers-reduced-motion: reduce`, every duration on the page is cut to 0.01ms, which switches both of the above off.

No fade-in, no scroll animation, no hover lift, nothing sticky, and nothing that moves below the fold. Anything you add replaces one of these first: the checker counts the declarations and blocks a fourth.

## Notes

- **No JavaScript at all.** The navigation, the empty photo state and the layout are CSS. Nothing here can break in a browser nobody has tested.
- **No sticky call bar.** The number is reachable in four places that cannot cover anything: the top bar at every width, the button in the first screen, the button at the end, and the footer. Every link and button on the page clears 24 by 24px on a phone, which the checker tests; the top bar number gets there on vertical padding rather than on type size.
- **The other two pages, measured.** No sideways scroll on either at 1440, 390 or 320, and both are the same height empty or filled, because the drawing in the frame carries the slot aspect. `page/index.html` is 2,871px at 1440, 2,952px at 390 and 3,074px at 320; `404.html` is 1,360 / 1,135 / 1,179 and has no slot at all. Read from the pixels actually painted, at 1440 and 390 alike: on the band the `h1`, the lead and the three facts are **9.22:1** on the gravel, the note 5.34:1, the call button 7.11:1 against its moss fill, and the current nav item is moss on bedrock at **6.87:1** with the moss rule under it.
- **Line length, and the two caps.** Eighteen paragraphs, and the longest line on the page counted **glyph by glyph with a Range, not divided by an average, is 71 characters** at 1440; the shortest is 51. There are exactly **two prose caps: 42ch on the two testimonials and 52ch on everything else**. Candara is narrow, so 52ch sets about 71 real characters. At 320 the columns run 34 to 46 characters, because no 280px column reaches 45 at a size anyone can read outdoors; that is the honest position and it is the same one every design in this library is in.
- **Two warnings the checker prints, and the answers.** *"2 nowrap rules"* are the top bar phone number and the depth range beside each service, two short labels of exactly the kind the checker's own note calls safe; the longest is "from about 1.2m" at 15 characters, rendered at 320 and it holds. *"Page length on a phone: 4,314px at 390, 4,471px at 320"* is inside the 4,500 ceiling at both widths and flagged for being within ten per cent of it. Those two numbers were 4,265 and 4,423 before the top bar gained a nav, which a site with more than one page has to have; 49px at 390 and 48px at 320 is what four items on one line cost, and it is why the labels in the table above stop at twelve characters. **The filled state is the same page height to the pixel**, because the drawing in each frame carries the slot's aspect ratio, so a photograph replaces it without moving anything below.
- **What the checker cannot see, and what was measured instead.** The page was rendered at 1440 and 390 in both photo states; the shots are in `redesign-2026-09-12/pair3-shots/`, with the two drawings shot on their own as `groundwork-cut-hole-1440.png` and `groundwork-cut-wall-1440.png`.

  **Vertically**, from the bottom of the last line of text to the bottom of the frame beside it: the about pair finishes 21px apart empty, the why-walls-fail pair 27px. **Horizontally**, from the rightmost painted glyph in the text column to the left edge of the frame: **146px** in about and **148px** in why walls fail. An earlier version measured 301px and 226px there, and `#how` was worse still at **456px** of empty ground to the right of every step under a rule that ran the full width. All three were invisible to the checker, which measures the container and finds a rule touching it. `#how` was fixed by giving the right-hand space a job: the stage label now sits in its own grid column hard against the right, exactly as a service depth does.
- **The counter, and why there is no middle dot.** The stage labels are numbered with `content: counter(step) ". "`. They were `counter(step) " \00B7 "` and every step rendered "1 .Day one", because a CSS hex escape is terminated by one whitespace character and consumes it. A numeral joined to a label by a middle dot is also on the contract's anti-pattern list, so the dot did not come back.
- **Two rules were deleted rather than kept for tidiness**, and a third was un-scoped. `.band--deep :focus-visible` could never fire; `.band--deep` itself became a no-op once bedrock was the page, and went. `.section-note` used to be scoped to one band because its colour only worked there: every band now declares its own `--muted`, so the class carries its constraint and the selector does not have to.
- **Where this page sits in the set, and what it is deliberately not.** The 2026-09-13 cross-review measured nine designs together: eight of nine grounds between L\* 88 and 99 with chroma under ten, six of nine accents in two hue families, and one empty-state component used six times. This page answers three of those. Its ground is bedrock, so the set is no longer eight sheets of paper and one purple one. Its two empty slots are drawings that only this business could use. Its accent keeps the moss hue nobody else holds and inverts its lightness with the page. What it still shares with the set: the top bar is a wordmark left and a number right like everyone's, the hero is text-left like seven of nine, and the ruled-row-with-a-figure grammar in its services and testimonials is a shape six of nine use somewhere. Those are stated rather than claimed away.
- Section ids are the kit's own (`hero`, `services`, `problem`, `how`, `about`, `cta`, `contact`) so the top bar links and the build step resolve, even though every heading says something else entirely.
