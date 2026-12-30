# paperbark

Calm and plain-spoken, on a pale lilac ground: the page is built as the peg row every long day care centre has by the door. A rail across the page, a hook, and a card hanging from it. Built for long day care and early learning — a centre, a family day care, a kindergarten or a preschool room — and for anyone whose business is a whole day with somebody else's child. Sample business inside: **Paperbark Early Learning**, an invented centre in Preston, Victoria. Five sections. Ships in the no-photo state and is finished that way.

Three pages ship in the folder: the front page in `index.html`, a sample second page at `page/index.html` (fees, and what comes off them), and `404.html` at the root for every address that is not a page. All three share one `styles.css`, one top bar and one footer. **## Second page** says what the band is, which sections a second page may use, how the nav marks the page you are on, and what to copy when a page is added.

It is the only design in the kit on a lilac ground, and the only one whose device is an object a child hangs their bag on. Nothing is rounded except the two hooks, nothing is shadowed, and nothing moves.

## Replace these

**Every cell in the first column is a literal string that is in this design's files and must not be in the finished site.** The review step greps `site/` for each one exactly as written.

| Sample | Where |
|---|---|
| Paperbark Early Learning | `<title>` of all three pages, Open Graph titles, the wordmark, the copyright, the 404 description, `favicon.svg` title and label |
| paperbarkearly | the email and the tour address |
| hello@paperbarkearly.example | footer, as text and inside the `mailto:` |
| paperbarkearly.example/tour | the primary action: every Book a tour button, three of them across the pages |
| 03 0000 0031 | top bar, hero, closing band and footer, and the same on the other two pages |
| tel:+61300000031 | the href on every one of those |
| 8 Paperbark Way | footer address |
| query=8%20Paperbark%20Way%20Preston | the map link |
| Preston VIC 3072 | the footer address line |
| A long day, with someone who knows your child. | the `h1` |
| Open 7:30 to 6, for children from six months to school | the front page meta description and Open Graph description |
| What the day is made of | the `how` heading |
| Who is here each day | the `about` heading |
| Eleven educators, four of them here more than five years | the about lead |
| Four rooms, and what a day costs | the services heading |
| Banksia | a room name, four times on the front page and once on the second |
| Wattle | a room name |
| Kurrajong | a room name |
| Waratah | a room name |
| $142 a day | the Banksia fee |
| $136 a day | the Wattle fee |
| $130 a day | the Kurrajong fee |
| $126 a day | the Waratah fee |
| Three educators, one always in the sleep room. Nappies and bottles included. | services, first room note |
| The mud kitchen outside its door, and the toilet training that goes with it. | services, second room note |
| Long stretches outdoors, and a garden bed the group plants and eats from. | services, third room note |
| The kindergarten program, run by a teacher who has done it here nine years. | services, fourth room note |
| Someone who knows your child takes them at the door, and you hear about yesterday before you ask. | the sequence, arriving |
| Three meals a day are cooked here, and every allergy is written up in the kitchen. | the sequence, eating |
| The youngest sleep when they need to. Nobody is made to lie down. | the sequence, resting |
| The yard stays open until the last child goes home, and the day is on the board by the gate. | the sequence, going home |
| Come and look at it on a weekday morning. | the closing band heading |
| A tour takes half an hour, and you will see the rooms in use rather than tidied for you. Bring your child if you like. | the closing band lead |
| Where we are, and when the door is open | footer heading, on every page |
| What a day costs, and what is already in it. | the `h1` of the sample second page |
| What a day costs in each of the four rooms at Paperbark Early Learning in Preston | its meta description |
| The four rooms, and the fee for each | its services heading |
| Nappies, formula and bottles are in the fee. Three educators, one of them in the sleep room. | its first room note |
| Nappies are in the fee until they are out of them, and the spare clothes live in the bag on the peg. | its second room note |
| Hats and sunscreen are here, and the garden bed is ours to plant. | its third room note |
| The kindergarten program is in the fee, and so are the excursions within walking distance. | its fourth room note |
| What comes off the fee before you are billed | its sequence heading |
| The subsidy | its sequence, first entry |
| The invoice | its sequence, second entry |
| A day off | its sequence, third entry |
| Holidays | its sequence, fourth entry |
| Ask us to work it out for your child. | its closing band heading |
| A place is held from the day you book it. | the line under its photo slot |
| The Banksia room at rest time, with the blinds half down. | the front page room slot's empty state |
| One photo, taken by us, of a room with nobody in it. | the note under it |
| The educators in Waratah, at the table they eat lunch at. | the about slot's empty state |
| A photo of the adults, never of the children. | the note under it |
| The peg row at the door of the Banksia room. | the second page slot's empty state |
| A photograph of the pegs and the bags, with no child in it. | the note under it |
| There is no peg with that name on it. | the `h1` of `404.html` |
| The address you asked for is not one of ours. | the sentence under it, which carries the link home |
| Go to the front page | its button label |

**Not in the table, and why.** These are in the sample and have to be changed or confirmed, but a grep would block a real centre that writes the same ordinary thing. Read them and change them by eye:

- **The ratios and the numbers.** "One educator to three children", "eleven educators", "four of them here more than five years", "nine years", "half an hour". A real centre has its own, and in Australia the ratio is set by law for each age group, so an owner must use the number their service is actually licensed and staffed for. Do not carry the sample's numbers across.
- **The hours.** 7:30 to 6, Monday to Friday, closed at weekends. Most long day care is open something like these hours and only the owner knows theirs.
- **The subsidy and the invoice.** The Child Care Subsidy, a fortnightly invoice, direct debit on a Wednesday. The subsidy is a Commonwealth scheme whose rules change; the invoice rhythm is the centre's own.
- **The fee policy.** A booked day charged whether the child comes, tell us by 8am, four weeks a year at half. Every service has its own, and a family will hold the centre to what the page says.
- **The room names.** Banksia, Wattle, Kurrajong, Waratah. A centre names its rooms after its own street, trees or colours.
- **The button label.** Book a tour. It is a good label and an owner may keep it.
- **The 404's other sentences**, which are written to be true of any centre.

**What this design deliberately does not have.** No photographs of children, anywhere, in any state — not as a placeholder, not as a stock stand-in, not blurred. No parent testimonials: a childcare page quoting a parent about their child is a privacy problem before it is a marketing one, and the sample has none. No star ratings, no "booked out until 2028", no countdown, and no claim about how a child will turn out. What it says instead is who is in the room, what the day is made of, and what it costs.

**Shapes this copy avoids.** The `h1` is one clause, not a two-part chiasmus. No heading opens on "Most" or "Usually". Nothing reads "one X, one Y, one Z". No sentence opens on a count. The about heading is not "Firstname, and the ___". The hours heading is not "When the door is open" — the footer's is "Where we are, and when the door is open", which is the one place the phrase belongs.

## Optional sections

Two sections carry `data-optional` (step 3 of `templates/README.md`), and they can go singly or together.

- `how`, what the day is made of, carries `data-optional`. It has no nav item, so deleting it needs no other edit.
- `about`, who is here each day, carries `data-optional`. Its nav item, **Educators**, must go with it, on all three pages.

`services` stays: the fees are what most parents open the page for. `hero` and `cta` stay always.

Both cuts were made in copies of this folder and run through the checker, not asserted. Each came back with no blockers and the same single warning the whole design carries (one `nowrap` on the phone number).

| Cut | Sections | Verdict | 390 empty | 390 with photographs | 320 with photographs |
|---|---|---|---|---|---|
| none | 5 | SITE READY | 4,086px | 4,105px | 4,375px |
| how | 4 | SITE READY | 3,499px | 3,518px | 3,734px |
| about | 4 | SITE READY | 3,401px | 3,395px | 3,638px |

## Photo slots

Both ship empty (`is-empty`, no `<img>`); fill per step 5 of `templates/README.md`. **No slot is ever `display: none`.** Empty, a slot is a card on the tint with the design's own peg drawn inside it: the rail, the hook, the name card and the bag, in the same shapes as the hero. Filled, the peg is hidden with the card's words and the photograph takes the frame.

| Slot | `data-photo` | Aspect | Where | Empty | Filled |
|---|---|---|---|---|---|
| Room | `room` | 3:2, about 1200 x 800px | `#services`, under the four rooms | the card and its peg, as tall as its words on a phone | `object-fit: cover`, square corners; capped at 6rem high on a phone, 11rem at 1440 |
| Educators | `people` | 4:5, about 960 x 1200px | `#about`, beside the words above 40em | the card and its peg, stretched to the height of the words beside it | `object-fit: cover`, capped at 8rem on a phone |
| Peg row | `entry` | 3:2, about 1200 x 800px | the second page, under its sequence | the same card and peg | as the room slot |

- **An empty slot is never a blank frame.** It carries the peg drawing, one true sentence and a note saying what the photograph should be. Every one of those sentences is in the Replace these table.
- **No type sits over any photograph**, so none needs a scrim.
- **The stand-ins are hidden, not removed**: a filled slot keeps its card in the markup, invisible.
- **On a phone a photograph is capped in height** so a 4:5 portrait cannot become a screen of one room; it crops rather than pushing the page past the phone ceiling, which it did before the cap was added.

## Images

Mood, for anyone choosing or making a picture for this design: **daylit, unposed, nobody in it**.

| Slot | Size | Crop and treatment |
|---|---|---|
| Room | 3:2, 1200x800 | `object-fit: cover`. A room between sessions: the low chairs, the sleep mats stacked, the window. No child, no adult, no arrangement made for the camera |
| Educators | 4:5, 960x1200 | `object-fit: cover`. Two or three of the team at the table they eat at, from the chest up, in the room they work in. Not a studio portrait, and never with a child in the frame |
| Peg row | 3:2, 1200x800 | as the room slot. The pegs by the door with bags on them, the name cards turned away from the lens |

No starter images ship in this folder. A generated or stock image is never presented as this centre's room or this centre's educators: a childcare page is advertising, and a picture that is not the place is a misleading one.

## Social card

The picture that appears when somebody sends the link, 1200 by 630, drawn by `node tools/social-card.mjs` from the tokens below, the face below them and the words already on the page. No photograph, and nothing that could be read as a picture of a child.

- Ground: bg
- Device: leader

The promise at the largest size that sets inside the card, the name above it, and the leader: a hairline running the width of the card with the way to act written at its end, the way a peg row runs across a wall. It is the same rail the page is built on, at the size of a card.

`apple-touch-icon.png` is drawn in the same run, 180 by 180, from `favicon.svg`: the rail, the hook and the bag, in lilac and green. Redraw it whenever the favicon changes.

## Tokens you may change

At the top of `styles.css`. Every ratio below was computed from the hex, and the checker re-measures the text it can read off the painted pixels.

| Token | Sample | Change | Floor |
|---|---|---|---|
| `--accent` | `#2c5f3f` bottle green | yes, the one meant to change: links, the buttons, the fees, the bag, the current nav item | **4.5:1 on both grounds.** Shipped: 6.01 on the lilac, 5.07 on the tint |
| `--accent-ink` | `#f4eff7` | only with `--accent` | 4.5:1 on `--accent` (6.58) |
| `--bg` | `#ece4f1` pale lilac, L* 91.5 | with care, and keep it lilac: it is the only ground in the kit that is, and eight of the other ten are cream, mist or near-white | `--ink` 13.54, `--muted` 6.58, `--accent` 6.01. The `theme-color` in all three heads carries it, so change both |
| `--ink` | `#221a2b` | with care: type, the rail, the hooks, the focus ring | 13.54 on `--bg`, 11.41 on `--tint` |
| `--muted` | `#584a63` | yes, no lighter | 6.58 on `--bg` |
| `--tint` | `#ded0e6` | yes, light: the empty slots | `--ink` 11.41, `--accent` 5.07 |
| `--rule` | `#b3a3bd` | yes, and keep it visible | 1.90 against `--bg`, 1.61 against `--tint`; it is structure, and nothing is read against it |
| `--deep` | `#243b2c` | with `--accent`, a step darker: the closing band | `--deep-ink` 10.76 on it, `--bg` 9.75 |
| `--deep-ink`, `--deep-muted` | `#eef3ee`, `#c3d2c6` | only lighter | 10.76 and 7.9 on `--deep` |
| `--deep-rule` | `#6d8873` | yes | none; 2.4 on `--deep` |
| `--hook`, `--gap`, `--edge`, `--wrap` | 1.25rem, a clamp, a clamp, 68rem | rarely. `--hook` is the length of the hook above each room's rail | |
| `--t-h1` and the rest of the scale | see **Type** | only by re-measuring | |

**Against the other ten, measured.** The nearest ground is Ink's `#f3eced` at **6.4 ΔE2000**; the floor the set asks for is 4. The nearest accent is Daybook's teal at **24.1 ΔE2000**; nothing else comes within 20. No other design in the kit uses a lilac ground or a bottle-green accent.

Alternative accents that keep every floor on this page: `#24523a` (deeper, 7.0 on the lilac), `#356b4a` (lighter, 5.2 on the lilac, 4.4 on the tint — that one is for the band only). Change `--deep` with it, keeping it a step darker, and the hex in `favicon.svg`.

## Type

**One self-hosted face and a system stack for the body**, on the terms of the type rule in `templates/README.md`.

**Display: Bitter**, by Sol Matas (the Bitter Project Authors), under the SIL Open Font License 1.1 (`bitter-OFL.txt`). Instanced static at weight 600 and subset to **13,528 bytes**, 202 characters: Basic Latin, Latin-1, curly quotes, both dashes, the ellipsis, the middle dot and the copyright sign. **One weight only**: the `@font-face` declares `font-weight: 600`, every heading asks for 600, and no italic exists. A slab serif with a warm, even colour: it reads as a sign written for a building rather than a poster, which is what a centre's front door is.

**Text: a named system stack**, `"Segoe UI", "Avenir Next", Roboto, "Helvetica Neue", Arial, sans-serif`. Chosen on purpose: a childcare page is read in a hurry on a phone, by a parent holding a child, and a platform's own interface face is the one they already read everything else in. It also keeps the folder to one font file. Windows resolves it to Segoe UI, macOS to Avenir Next and iOS to San Francisco (through the system's own substitution), Android to Roboto, and anything without those to Arial or its metric clone. Every one is a humanist sans with open counters, so the page does not change character between them. No second subset, and nothing fetched.

**The display fallback is metric-matched, not just listed.** Georgia (or Gelasio, which carries Georgia's metrics) is declared with `size-adjust`, `ascent-override`, `descent-override` and `line-gap-override`, computed from the subset against the local face, so a file that fails to load keeps the line lengths and the promise still sets in the same block of type:

| Family | Windows | macOS and iOS | Other | Overrides |
|---|---|---|---|---|
| Bitter Fallback | Georgia | Georgia | Gelasio, where installed | size 105.9%, ascent 88.3%, descent 25.0% |

How the numbers were reached: the average advance of a letter-frequency-weighted English sample was measured in each face with fontTools — Bitter 600 at 0.4694 em, Georgia (via Gelasio) at 0.4432 — and `size-adjust` is the ratio, 105.9%. The overrides are the subset's ascent (935 per 1000) and descent (265) divided by that ratio.

The scale, measured:

| Step | 1440 | 390 | 320 | Job |
|---|---|---|---|---|
| promise | 56px | 34px | 34px | the `h1` |
| head | 32px | 24px | 24px | section headings, and the closing heading |
| name | 22px | 19px | 19px | room names, the sequence's turns |
| lead | 19px | 17px | 17px | the hero lead, the band lead |
| figure | 19px | 17px | 17px | the fee on each room's row |
| body | 17px | 17px | 17px | everything read as a sentence |
| small | 15px | 15px | 15px | nav, the room's age range, the slip notes, copyright |

The `h1`-to-body ratio is 3.3 at 1440 and 2.0 at 390. Nothing is letterspaced except the wordmark, and nothing is set in capitals.

## The memorable thing

**The peg row.** A rail runs across the page, a hook drops from it, and a card hangs under the hook: the thing every long day care centre has by its door, with a child's name on it and their bag underneath.

It is one grammar, carried through the whole site:

1. **The hero.** One peg drawn large, at the size of a person's hand: the rail, the hook, the name card and the bag. It is the page's only picture in the no-photo state, and it is not a photograph of anybody.
2. **The rooms.** Four rooms hang off one rail in `services`, each with its hook and its card, and the rail is a single unbroken 2px line across both columns. The room's name, its ages, its fee and one sentence sit under the hook.
3. **The empty photo slots.** The same drawing at a smaller size, inside the card, so a slot with no photograph is still a peg with a bag on it.
4. **The second page and the 404** carry the same peg beside the words, at a smaller scale.
5. **The social card.** The leader: a hairline across the card with the way to act at its end.

What protects it:

- **The rail means "this belongs here".** It appears only where a set of things hangs together: the rooms, the hero, the slots. Never between paragraphs.
- **The hook is short.** 1.25rem, the same everywhere; a longer hook reads as a bracket.
- **Nothing is rounded except the hook's curve.** The cards, the buttons and the slots are square. A centre's peg row is a length of timber.
- **The bag is the only filled green shape on the page.** It is the one place the accent is a solid area, so the eye lands on it before it reads anything.

## Second page

Every page that is not the front page, `page/index.html` and `404.html` included, is built from the front page's parts and one thing of its own.

**The title band.** `#title` is the first thing inside `main` on the sample page: the `h1` at the promise's size, one lead, the primary action, and the peg at a smaller scale beside them from 64em. No photo slot on the band.

**The sections a second page may use**, keyed on the kit's ids and used at most once a page: `#services` for the rooms with their fees, `#how` for a sequence of four turns, `#about` for the people, `#cta` for the closing band. Two to four of them; the sample page uses `services`, `how` and `cta`. `#hero` is the front page's.

**The nav.** Four items on every page, in the same order: Rooms, Fees, Educators, Hours. The item for the page you are on carries `aria-current="page"` and is marked in the design's own way: the accent colour with a 2px accent rule under the label, like a name card on a peg. The front page has no item of its own. The Fees item carries `data-sample-page` on all three pages.

**The 404.** `404.html` at the root: `<title>` "Page not found · Paperbark Early Learning", `<meta name="robots" content="noindex">`, no refresh, the same top bar and footer. Its `h1` is "There is no peg with that name on it.", then one sentence and the button home. All its links are root-relative, because a host serves it at whatever depth the missing address had.

**Adding a page.** Copy `page/index.html` to `site/<slug>/index.html`. Replace the `<title>`, the descriptions, the `h1`, the lead and every section; keep the head, the top bar and the footer byte for byte apart from the `href` and `aria-current` of the page's own nav item, and drop `data-sample-page` when the item is renamed. `styles.css` needs nothing added.

## Motion

None. There are no transition or animation declarations in the stylesheet, and the checker counts them. A hover is a change of colour, at once. A page that a parent opens at 6:40 in the morning, with a child on one arm, is a page that should hold still. `prefers-reduced-motion` is respected anyway, for the day an owner adds something.

## Notes

- **Where it sits in the set**, measured with `node tools/check-set.mjs` rather than claimed. Its section order (hero, how, about, services, cta) is not another design's; its empty-slot shape, `figure(svg, p, p)`, is its own; its ground is the only lilac and its accent is 24 ΔE from the nearest. Its display face, Bitter, is used by no other design.
- **No JavaScript.** The top bar is a wordmark, four nav items and a phone number, and it wraps to two rows on a phone rather than hiding anything behind a menu.
- **Measured heights.** Front page: 3,619px at 1440, 4,086px at 390, 4,378px at 320 empty; 4,105px at 390 and 4,375px at 320 with a photograph in every slot, against the 4,500px ceiling. Second page: 3,293px at 390. 404: 1,143px. No sideways scroll on any page at 1440, 390 or 320.
- **The 320px figure is the tightest number in the folder**, 122px under the ceiling: add words to the front page and expect that warning first. Cutting `how` takes it to 3,734px and cutting `about` to 3,638px, both measured.
- **A phone caps a photograph's height** (6rem for a 3:2 slot, 8rem for the 4:5 one) and drops the slot's own ratio, so a photograph crops rather than growing the page. At 1440 the slots keep their ratio and the photographs are 408 x 272px and 385 x 481px.
- **The peg is drawn, not an icon font.** It is inline SVG in the hero, the 404, the second page's band and every empty slot, so it prints, scales and survives with no network at all. Its parts are `line`, `path`, `rect` and two `path`s for the handle and the seam.
- **The fee is on the same row as the room's name**, and the rail runs above both, so a parent reads "Waratah · 4 to school · $126 a day" as one line of a sign.
- **Accessible structure.** The rooms and the day's turns are lists (`ul`, `ol`), the hours are a `<dl>` with a `<dt>` per day, each phone number is a `tel:` link with the country code, the email carries `?subject=`, and the address has a map link. The skip link comes first in the body. Every `svg` that is decoration is `aria-hidden`, and the favicon carries the business name.
- **The focus ring is `--ink`**, 2px, offset 3px, which sits on the lilac at 13.54; inside the closing band it is `--deep-ink` at 10.76.
- **Forced-colours mode.** The rail, the hooks and the slot cards are drawn in `CanvasText`, the empty slots get a border, and the current nav item gets a real bottom border instead of an inset shadow.
- Shipped sizes: `index.html` 8.1 KB, `page/index.html` 6.9 KB, `404.html` 3.4 KB, `styles.css` 11.9 KB, `bitter-600-subset.woff2` 13.2 KB, `favicon.svg` 516 bytes, `apple-touch-icon.png` 1.7 KB. `node tools/check.mjs --design templates/paperbark` prints SITE READY with one warning, the phone number's `nowrap`.
