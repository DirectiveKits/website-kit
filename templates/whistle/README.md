# whistle

Warm, rounded and calm, and still crisp: flat colour, no texture, no shadows, no cards. Built for dog groomers, dog walkers, vets, pet sitters, boarding kennels, catteries and trainers, where the owner is handing over something they love and the page has to feel kind without going soft. Sample business inside: **Mudlark Dog Grooming**, a one-groomer salon in North Hobart, Tasmania. Five sections. Ships in the no-photo state and is finished that way.

Three pages ship in the folder: the front page in `index.html`, a sample second page at `page/index.html` (a puppy's first groom), and `404.html` at the root for every address that is not a page. All three share one `styles.css`, one top bar and one footer. **## Second page** says what the band is, which sections a second page may use, how the nav marks the page you are on, and what to copy when a page is added.

One warm ground runs from the top of the page to the footer. There is no alternating tint band, which is the single most common thing in this library and the reason nineteen designs read as one. Here the shapes carry the rhythm: a filled pill, its hollow twin, a ruled price list with the figures astride the rules, a railed sequence, a filled pill again, then the ink footer.

## Replace these

**Every cell in the first column is a literal string that is in this design's files and must not be in the finished site.** Nothing in this table is a label, a description or a category: the review step greps `site/` for each one exactly as written, so a row that matches nothing polices nothing, and a row that an honest business would write anyway blocks an honest page. Both failures were in this README before 13 September and both are fixed.

| Sample | Where |
|---|---|
| Mudlark Dog Grooming | `<title>`, Open Graph title, top bar wordmark, copyright, `favicon.svg` title |
| Mudlark | the title, the Open Graph title and the copyright, wherever the name stands alone |
| Bec Talbot | about |
| Bec is on | hero, the line under the pill |
| mudlarkgrooming | the email, the booking URL and the Instagram URL |
| hello@mudlarkgrooming.example | footer, as text and inside the `mailto:` |
| mudlarkgrooming.example/book | the primary action: both buttons |
| instagram.com/mudlarkgrooming | footer |
| 03 0000 0010 | three places: top bar, under the hero pill, footer |
| tel:+61300000010 | the href on all three of them |
| Shop 2, 118 Elizabeth Street | footer address |
| Shop 2 on Elizabeth Street | the hollow band under the hero |
| query=118%20Elizabeth%20Street | the map link |
| Glenorchy | about |
| A one-groomer salon in North Hobart | meta description and Open Graph description |
| One dog in the salon at a time. | the h1 |
| one dog at a time | title, Open Graph title, meta description |
| The room is what ruins a groom. | hero, the turn |
| I take one booking at a time | hero lead |
| the room your dog walks into is empty | hero lead |
| turned away for being difficult, are half my week | hero, second paragraph |
| They are not difficult in here. | hero, second paragraph |
| The button opens my calendar | hero, the line under the pill |
| A table, a bath, and space for one. | the hollow band |
| two minutes up from the buses | the hollow band |
| Four grooms, and what they cost | services heading |
| Bath, blow dry, clip or scissor to the coat | services, first note |
| size and coat set the price | services, first note |
| Bath, blow dry, and a trim around the face | services, second note |
| Walk in on a Friday between 8am and 10am | services, third note |
| A short bath, a listen to the clippers | services, fourth note |
| A matted coat takes longer and costs more | services, the line under the list |
| You hear the new number while your dog is still on the lead | services, the line under the list |
| The two hours your dog is here | the two hours, heading |
| One dog is all the room holds | about heading |
| What settled it was a whippet | about, second paragraph |
| Ring or book online, and tell me the breed | the two hours, step 1 |
| Nervous dogs get a ten minute hello first | the two hours, step 2 |
| On the day, come at the time booked | the two hours, step 3 |
| no drop-off window, because there is no queue | the two hours, step 3 |
| I text you when we are done | the two hours, step 4 |
| a window the dogs watch the buses through | about, first paragraph |
| Nothing else fits, which is the point | about, first paragraph |
| The whole of it, from the door to the table. | the room plan caption |
| Pip had been turned away by two salons | about, first quote |
| Ruby brings Pip in on Thursdays. | about, first quote |
| stand up that long any more | about, second quote |
| Dave has had Otto since he was eight. | about, second quote |
| Weekdays fill about two weeks ahead | the closing pill |
| Saturdays go faster | the closing pill |
| The door, the phone, the hours | footer heading |
| The street map, if you are walking | footer, the map link text |
| The week, as it runs | footer, the hours table caption |
| The first one is mostly not a haircut. | the `h1` of the sample second page |
| Twenty to forty minutes, $45, and an empty room. | the line under the band on that page |
| Three short visits, not one long one | the heading over the three fees on it |
| The hello | the first of those three fees; the other two go with it |
| What twenty minutes actually looks like | the heading over the four steps on it |
| You both come in and the door shuts. | the first of those four steps |
| Nothing to be brave about yet. | the line in the hollow twin on that page |
| Book the first one. | the closing pill on that page |
| That page went out the door. | the `h1` of `404.html` |
| The address you asked for is not here any more. | the sentence under it, which carries the link home |
| Grooms | the first of four nav items, which appear on every page |

Every one of those strings was parsed out of this table with the checker's own `replaceThese`, grepped against `index.html`, `styles.css` and `favicon.svg` and found, and grepped against a filled scratch site written for a different Hobart groomer and not found.

**Not in the table, and why.** These are in the sample and have to be changed or confirmed, but a grep for them would block a real business that writes the same ordinary thing, which is the worse failure. Read them and change them by eye:

- **The prices.** `$95 to $140`, `$65`, `$20` and `$45`. `$65` also matches `$650`, and a groomer may genuinely charge it.
- **The service names.** Full groom, Wash and tidy, Nail trim, A puppy's first visit. Every groomer offers something under each of those names.
- **The hours.** Tuesday to Friday, Saturday, Closed, 8am to 4pm, 8am to 1pm, and the Friday 8am to 10am walk-in.
- **The durations and counts.** Two to three hours, about ninety minutes, Twenty to forty minutes, Under six months, six years, fourteen, two salons, since 2019, since 2013, 2022, and the copyright year.
- **The place.** Hobart, North Hobart, North Hobart TAS 7000. A grep for "Hobart" would block every groomer in this design's home market, which is exactly who it is for. The street and the shop number are in the table; the suburb is not.
- **The credentials.** Certificate III, Companion Animal Services; Low stress handling course; Grooming in Hobart since 2013. Another groomer may hold exactly these. Keep only what the owner can evidence.
- **The button label.** Book a groom. It is a good label and an owner may keep it; if they do it must fit on one line inside the pill (see **The memorable thing**).
- **Payment and pricing policy.** Card, cash or bank transfer.
- **The five labels in the room plan.** bath, table, dryer, window, door. They are inside `<svg><text>`, they are ordinary words, and they are only true if the room really holds those four things.
- **Bec**, on its own, and **Otto** and **Pip** on their own. Three and four letters: a grep for "Bec" matches "because". Search for them by hand last, whole word.

The two dates have to agree: the credentials say grooming in Hobart since 2013 and the about paragraph says this room has run one table only since 2019. Change one and change the other.

Trade words that only fit a groomer: coat, matted, clip, scissor, blow dry, nails, clippers, back end. Claims from the brief or gone: both quotes (recorded permission only), the certificate, the handling course, the years, and every price.

The page is written in the first person, because the sample is one person and one room. A business with staff rewrites `I` to `we`: the four steps, the line under the price list, the line under the hero pill and the about paragraph are where it lives.

Written to a count, so the page does not fall into one rhythm. h1 31 characters. Headings 31, 31, 30, 29, 17 and 30. Button labels 12 and 12. Service notes 119, 92, 66 and 105. Steps 69, 99, 92 and 108. Quotes 86 and 105, and their attributions 32 and 37, because a name and a comma is what six of the nine designs do. Paragraphs 107, 111, 120, 133, 142 and 156. Match the shape of that spread, not the average.

Four price rows, four steps, three credentials and two quotes as shipped. Prices take two to six; the list goes to two columns at 52em, so an even count sits square. Steps take three to five. Credentials go to three columns at 52em, so three or six. Quotes take one to four.

**One line is not in the house voice on purpose.** The second quote — *Otto's fourteen. He can't stand up that long any more. She does him in bits and lets him have a sit down.* — is written the way a customer actually types, with the contractions and the loose second sentence left in. Every other design in the library has its testimonials written by the same careful hand as its headings, which is exactly why they read as invented. Keep a real one rough when you fill this.


**Where this page deliberately breaks the house cadence, and where it keeps it.** Decision 30 asks for two-part declarative headlines, and a cross-review of all nine designs found five of them opening on the same two-clause chiasmus. **This h1 is not one**: *One dog in the salon at a time.* is a single clause, and the two-part move is spent on the turn underneath it instead. Seven more shared formulas were found across the nine and every instance of them on this page was rewritten on 13 September: the hero no longer opens on a count, a street and a list of days; the about paragraph no longer counts years somewhere else first; the price line no longer names a tool; the booking line no longer has the owner answering or ringing back; the turn no longer opens on "most" or "usually"; the hollow band no longer reads "one X, one Y, one Z"; the two attributions are sentences rather than a name and a qualifier; the about heading is no longer "Firstname, and the ___", which six of nine shared; and the hours caption is no longer "When the door is open", which four shared verbatim. If you rewrite this page, read those sentences as shapes to avoid rather than as sentences to copy.
## Optional sections

Two sections carry `data-optional` (step 3 of `templates/README.md`), and they can go singly or together. The top bar is a wordmark and a phone number with no section links, so nothing needs deleting there, and no section background depends on the one before it, so a deletion can never put two matching bands next to each other. That is the point of running one ground.

- `how`, the two hours, carries `data-optional`. Deleting it also removes the second photo slot, because the room plan lives in it, and the hero slot stays. To have two photographs without this section, move the figure with `data-photo="room"` one section further down the page and put it inside a `.run` wrapper there.
- `about`, Bec and the room, carries `data-optional`. Deleting it takes the credentials and both quotes with it.

All three cuts were rendered against this folder and re-checked rather than asserted. In each cut copy the matching line above was removed from this paragraph as well, because a README that still names a section the markup no longer has is itself a blocker:

| Cut | Sections | Verdict | Phone height, empty | With a photograph in every slot |
|---|---|---|---|---|
| how | 4 | SITE READY | 3,253px at 390, 3,526px at 320 | 3,234px and 3,455px |
| about | 4 | SITE READY | 3,323px at 390, 3,578px at 320 | 3,272px and 3,475px |
| both | 3 | SITE READY | 2,570px at 390, 2,765px at 320 | 2,551px and 2,693px |

The arithmetic closes: against the shipped 4,006px and 4,340px, the single cuts save 753 and 683 at 390 and 814 and 762 at 320, and the pair cut saves 1,436 and 1,575, which is both of them to the pixel at 390 and one pixel out at 320.

## Photo slots

Both ship empty (`is-empty`, no `<img>`); fill per step 5 of `templates/README.md`. Fill one, both or neither. **Neither slot is ever `display: none`.** While a slot is empty it holds something true, drawn in the page's own shapes; when the `<img>` goes in, `.shot:not(.is-empty)` hides the stand-in and the photograph takes the frame.

| Slot | `data-photo` | Aspect | Where | Empty | Filled |
|---|---|---|---|---|---|
| Hero | `hero` | 5:2, about 1500 x 600px | `#hero`, under the pill and the lines beside it | the hollow twin of the hero pill: the same shape in a 2px accent outline, holding what is in the room and where it is. 720 x 222px at 1440, 354 x 161px at 390, 284 x 185px at 320 | a letterbox band, `object-fit: cover`, rounded to `--r-shape` up to 64em and to a full stadium above it. 720 x 288px at 1440, 354 x 142px at 390, 284 x 114px at 320 |
| Room | `room` | 3:2, about 900 x 600px | `#how`, beside the four steps | a plan of the salon in inline SVG: the walls, the doorway with its swing, the window broken into the top wall, and the bath, the table and the dryer, each labelled. Every radius comes from the page's scale | `object-fit: cover`, rounded to `--r-shape` up to 64em and to 3.5rem above it. 382 x 254px at 1440, 354 x 236px at 390 |
| Puppy | `puppy` | 5:2, about 1500 x 600px | the second page, under the four steps, full width | the hollow twin again, this time holding when a first visit is booked and why. It is the only appearance of the twin on a page that is not the front one | the same letterbox band as the hero slot, `object-fit: cover`, the same radii |

Four things a photographer needs to know.

- **The hero band goes to a full stadium above 64em**, so its left and right 144px are inside the caps: keep the subject in the middle third, and choose something wide and still — the room, the table, the window — rather than a close-up of one dog, which fights the pill above it for attention.
- **The band is narrower than the pill on purpose.** It is capped at 45rem where the pill runs the full container, so the two shapes step down rather than stacking as twins, and so nothing inside the hollow state is left over. It is the widest the words in it need and no wider.
- **The room slot is never wider than about 382px** on any screen, so a busy photograph will not read. One clear subject only. The plan it replaces is more useful than a bad picture, and leaving it is a normal choice.
- **The stand-ins are hidden, not removed.** A filled hero still carries the address line in the markup and a filled room still carries the five plan labels and the caption, invisible. Every one of those strings is in the Replace these table or the list under it, which is what stops them shipping as somebody else's words.

No type sits over either photograph, so neither needs a scrim; the checker confirms that with a light-to-dark stand-in in both slots at 1440. The page is **shorter** with photographs in it than without at both phone widths: 3,954px against 4,006px at 390, and 4,237px against 4,340px at 320.

## Images

Mood, for anyone choosing or making a picture for this design: **warm, plain, unposed**.

| Slot | Size | Crop and treatment |
|---|---|---|
| Hero | 5:2, 1500x600 | `object-fit: cover`, rounded to `--r-shape` to 64em and to a full stadium above it, where the caps eat the outer 144px. The room, the table, the window: something wide and still |
| Puppy | 5:2, 1500x600 | the same letterbox treatment as the hero slot. A puppy on the table, wide and still, with the room around it: this slot sits on a page about what a first visit is like, so the room has to be in it |
| Room | 3:2, 900x600 | `object-fit: cover`, rounded to `--r-shape` to 64em and 3.5rem above it. Renders at 284 to 382px wide, so one clear subject only |

No starter images ship in this folder. The owner's own photographs always win, and both slots are designed to look finished with nothing in them, so leaving one empty is a decision and not a broken page. If a generated image is ever used here it may not be presented as the real business (decision 68).

## Social card

The picture that appears when somebody sends the link, 1200 by 630, drawn by `node tools/social-card.mjs` from the tokens below and the words already on the page. It uses no photograph: type on this design's own colours.

- Ground: bg
- Device: bar

Warm white, `#fdfbf7`, with the rust `#a85512` as the bar along the top edge. The rust is the one colour this design is meant to change, and on the page it is both pills, the four price figures, the hollow outline and every stroke in the room plan; on the card it is the bar and the line at the foot. The name and the promise set in Quicksand, the rounded face the pills are drawn in, and the foot carries the words on the button, "Book a groom", in the rust. The room plan stays on the page.

A real photograph of the room beats it: the chairs and the basin in daylight, cropped to 1200 by 630. `build`'s image step says how to use one instead. The card is what ships until there is one.

`apple-touch-icon.png` is drawn in the same run, 180 by 180, from `favicon.svg`: the icon iOS puts on the home screen, where without it the phone saves a picture of the page instead. Redraw it whenever the favicon changes.

## Tokens you may change

At the top of `styles.css`. **The five colours are declared on the contract's names** — `--bg`, `--tint`, `--rule`, `--accent`, `--ink`, plus `--accent-ink` — so step 4 of `templates/README.md`, "Set `--accent`", works here as it does in every other design. This design's own names are aliases of those: `--paper` is `--bg`, `--oat` is `--tint`, `--clay` is `--rule`, `--rust` is `--accent`. Change either name and the page changes.

Floors are the contract's: 4.5:1 text, 3:1 buttons and focus rings. Every ratio below was computed from the hex with a relative-luminance script and every one of them recomputes. The lowest text ratio anywhere on the page is 5.11, and the lowest ratio with a floor of any kind is 3.53, the ink focus ring on the accent pill.

| Token | Sample | Change | Floor |
|---|---|---|---|
| `--accent` (`--rust`) | `#a85512` burnt orange | yes, the one meant to change: both pills, the four price figures, the hollow outline, the button and link colour, the step rings, the quote names and every stroke in the room plan | **relative luminance between 0.119 and 0.175.** Below 0.1188 the ink focus ring loses 3:1 on the pill; above 0.1758 the paper type inside the pill, and the accent links on the paper, lose 4.5:1. Shipped `#a85512` is 0.1487, ring 3.53, paper 5.11, and sits near the middle of the window. It is also at least 15 ΔE2000 from every other accent in the library — see the note under the table |
| `--accent-ink` | `var(--bg)` | only with `--bg`, and only to another near-white | 4.5:1 on `--accent` (5.26) |
| `--bg` (`--paper`) | `#fdfbf7` warm white | with care; a warm white rather than a cream is what keeps this design apart from Warm Local | 4.5:1 against `--ink` (18.06) and `--muted` (7.49) both ways, and 4.5:1 against `--accent` (5.26) |
| `--ink` | `#191108` warm near-black | with care: body type, headings, footer ground, the button hover, the focus ring everywhere but the footer, and the five labels in the room plan | 4.5:1 on `--bg` (18.06) and `--tint` (15.17); 3:1 on `--accent` (3.43), which is what lets one ring colour work on the page and on the pill |
| `--tint` (`--oat`) | `#f2e6d6` warm oat | yes, and worth changing with the accent: a barely-tinted wash of it. It appears in exactly two places, the ground of the room plan and the gaps punched in its walls, so it carries no text except the ink labels | `--ink` 4.5:1 on it (15.17). Keep it light: relative luminance above about 0.55 |
| `--rule` (`--clay`) | `#c9ae8d` | yes, and keep it visible: it is every hairline — the four price rules, the step rail and the credentials | none, but it has to be seen. Shipped 2.05 against `--bg`, and the footer's table rules are 1.71 on the ink. Both are structure rather than type, and both are the quietest thing on the page by intention; if the design is ever printed or shown on a dim screen, `#bda07c` takes them to 2.50 and 2.04 without touching anything else |
| `--muted` | `#5b5147` warm grey | yes, no lighter than about `#66594e` | 4.5:1 on `--bg` (7.49), and on `--tint` (6.29) for the room caption |
| `--pale` | `#d6c5ae` | yes, footer address, hours and copyright only | 4.5:1 on `--ink` (11.07) |
| `--r-shape` | `clamp(1.625rem, 8vw, 3.5rem)`, then half the pill height above 64em | rarely, and never below about 1.25rem: the shape stops being a shape and becomes a card. **Changing it changes the page's left margin**, because `--in` is defined as the same number | |
| `--in` | `var(--r-shape)` | no. It is the alignment rule; see **The memorable thing** | |
| `--r-stadium` | `999px` | no. The buttons, the price figures, the step rings and the hero photograph are true stadiums | |
| `--ink-drop`, `--bearing`, `--bearing-b` | `0.027em`, `-0.038em`, `-0.068em` | only if the display face changes, and then re-measure rather than guess. See **Type** | |
| `--gap`, `--gap-in` | `clamp(1.75rem, 6vw, 5.5rem)`, `clamp(1rem, 4vw, 2.5rem)` | with care: they are the only two section rhythms on the page, and the phone page is 160px under its ceiling at 320 | |

**Five alternative accents, each measured rather than guessed, and each checked against the rest of the library as well as against this page.** Every one has its luminance, its ink focus ring on the pill, its paper type on the pill, and its distance to the nearest accent any other design in the library uses:

| Instead of `#a85512` | Luminance | Ink ring | Paper on it | Nearest other accent |
|---|---|---|---|---|
| Ochre `#8a6112` | 0.1400 | 3.38 | 5.35 | 24.1 ΔE from Groundwork |
| Forest `#28793d` | 0.1446 | 3.46 | 5.22 | 12.5 ΔE from Groundwork |
| Teal `#0e7490` | 0.1460 | 3.48 | 5.18 | 34.4 ΔE from Groundwork |
| Violet `#7346c9` | 0.1224 | 3.07 | 5.89 | 25.4 ΔE from Warm Local |
| Petrol `#0078ac` | 0.1641 | 3.81 | 4.74 | 42.8 ΔE from Groundwork |

Raspberry `#b0355a` was on this list and is **gone**: it passes every floor on this page and is only **5.7 ΔE2000 from Marquee’s pink**, so it would have swapped one library-level collision for another. A colour that is legal on one page can still be wrong in a library of nine, which is the whole lesson of the cross-review.

**Why the accent moved off `#b5461f`.** The cross-review of all nine designs measured whistle’s old rust at **6.6 ΔE2000 from Bold Trade’s red** `#c0271a`, hue 46 against 38 — two designs in the same library reading as the same colour, and one of them a design an owner meets first. `#a85512` is hue 58.9 and **15.2 ΔE2000** from it, and its nearest neighbour among all eight other accents is Late Table’s gold at 28.9 ΔE. It is still a warm earth colour, which the design needs: a grooming room has to feel kind. Everything it touches was re-measured rather than assumed, and the 126 pieces of text the checker reads off the painted pixels all still clear their floors.

The type and spacing scales hold the page together at every width, and the radius tokens are tuned against them.

## Type

Two families that disagree about what a letter is for.

**Display: Quicksand**, by Andrew Paglinawan, under the SIL Open Font License 1.1 (`quicksand-OFL.txt` in this folder, which stays with the font wherever it goes). Self-hosted and subset: `quicksand-subset.woff2`, **35,140 bytes** against the contract's 40 KB ceiling, with the **weight axis kept live from 500 to 700** out of one file — 600 for the hollow line, 700 for everything else.

**What the file actually covers**, probed codepoint by codepoint against a control rather than claimed: **ASCII 95 of 95, Latin-1 Supplement 96 of 96, Latin Extended-A 127 of 128** (only U+017F long s, which Quicksand does not draw), plus the curly quotes, the en and em dashes, the ellipsis, the bullet, the double prime, the single guillemets, `€`, `™`, `−` and `×`. So a French, German, Spanish, Italian, Nordic, Polish, Czech, Croatian, Turkish, Romanian, Latvian or Māori name holds, accents and all. **What falls back mid-word:** Vietnamese, which needs Latin Extended Additional, and Greek, Cyrillic and everything else outside Latin. U+2032 PRIME is not in Quicksand at any weight, so a feet-and-inches mark falls back; U+2033 double prime is there. If the owner's business or a customer's name needs a range this file does not carry, re-subset from the original rather than living with a letter in the wrong face.

**Why it is self-hosted, and why a fallback is not good enough.** This design is a circle: the pill, its hollow twin, the price figures, the step rings, the buttons and every fitting in the room plan are drawn with one radius. Quicksand's bowls are true circles with rounded terminals, so the promise and the shape holding it are drawn with the same compass. **Windows ships no rounded face at all** — Trebuchet is humanist, not rounded — and `ui-rounded` reaches SF Pro Rounded only on Apple devices, which is how the old Whistle ended up rendering its whole identity in Trebuchet MS on the machine most owners use. The stack falls back to Century Gothic, URW Gothic and Futura, and the honest note about that is that **Century Gothic ships with Microsoft Office rather than with Windows**: on a plain Windows install with no Office and no font file, the stack walks past all three and lands on Trebuchet MS, the very face the design self-hosts to escape. The page still works; what is lost is the roundness, which is the design.

**Body: Calibri**, `--body: Calibri, -apple-system, "SF Pro Text", system-ui, "Helvetica Neue", Arial, sans-serif`. Calibri on Windows, SF Pro Text on macOS and iOS, Roboto or the distribution's default elsewhere. Probed by canvas width, not assumed: the body renders **Calibri** here, and no other design in this set uses it (Bold Trade Corbel, Warm Local Palatino Linotype, Tempo Verdana, Field and Marquee Trebuchet MS, Groundwork Candara, Late Table Georgia, Ink Constantia). It is the right partner for two reasons: its stems have softly rounded corners, so it agrees with the display face without imitating it, and it is narrow and economical, so it disappears into the sentence while Quicksand does the talking. **It sets small for its nominal size**, which is why the body is 20px at 1440 rather than the 17px most of this library uses — a size an older dog owner can read without leaning in.

The scale, measured at three widths:

| Step | 1440 | 390 | 320 | Job |
|---|---|---|---|---|
| promise | 92px | 36px | 36px | the `h1` |
| band promise | 63px | 32px | 32px | the `h1` of the second page and the 404 |
| close | 48px | 28px | 28px | the closing promise |
| turn | 36px | 24px | 24px | the hero's second heading, the hollow line |
| head | 28px | 23px | 23px | section headings |
| name | 24px | 20px | 20px | the four service names |
| lead | 22.6px | 19px | 19px | the pill note, the quotes |
| body | 20px | 18px | 18px | everything read as a sentence |
| fig | 19px | 19px | 19px | the four price figures, the step numerals |
| small | 17px | 16px | 16px | credentials, captions, hours, footer small print |
| tag | 13px | 13px | 13px | the five labels in the room plan, drawn inside an SVG and rendered at about 16.5px at 1440 and 12.3px at 320 |

**Ten distinct rendered sizes at 1440**, and a step between every level: the section headings are 28px and the service names under them 24px, so an `h2` outranks the `h3`s in its own section at all three widths. The `h1`-to-body ratio is **4.60**, and the other eight designs in the relaunch library measure 5.88, 2.95, 3.00, 7.29, 2.82, 8.89, 9.36 and 3.74 — the nearest, Ink, is 1.23 times away, so nothing is within twenty per cent.

**The 390 scale is a decision, not what the clamps happened to produce.** Most of the visitors to a groomer’s page are on a phone, so the phone column above is the one that was set first and the 1440 column is the one that stretches. Three things were chosen for it and every one of them costs something:

- **The body holds at 18px and the small step at 16px**, where most of this library sets 15 to 17 on a phone. Calibri sets small for its nominal size and this audience is not all young. It costs page height, which is why 320px sits 160px under the ceiling rather than 500.
- **The `h1` stops falling at 36px**, so the ratio to the body is **2.00** rather than the 4.60 it reaches at 1440. That is deliberate: the pill is the display object on a phone and the words inside it only have to fit it. A 48px promise would push the shape to four lines and the stadium would stop being a stadium. The cost is that the ratio is ordinary at the width most people read — tempo and marquee land in the same place — and the identity is carried by the shape instead.
- **Seven of the ten steps hold or nearly hold from 1440 to 390**; only the promise, the closing promise and the turn fall far. The page shrinks by losing the top of the scale, not by shrinking everything, so the reading sizes are the same size on a phone as on a desk and the hierarchy inside a section survives at 23, 20, 19, 18 and 16px.

**Three measured numbers, not three guesses.** `--ink-drop: 0.027em` drops the promise so that the **ink** of its letters is centred in the pill, not its line boxes: at `line-height: 0.94` Quicksand leaves more air above the capitals than below the baselines, and the old Whistle's fault was the promise sitting in the top half of the shape. `--bearing: -0.038em` pulls the promise left by the side bearing of Quicksand's capital **O**, so the letter's ink — not its glyph box — lands on the page's vertical line; `--bearing-b: -0.068em` is the same measurement for the closing promise's **B**, a different letter with a different bearing. Two shapes carry their own value for a stated reason: the hero above 64em takes `0.002em`, because three lines ending in a descender sit deeper than the two-line case; the closing pill above 64em takes `-0.091em`, because it sets the promise and the lead time side by side and two things make a taller row than one.

Every one of those was measured by screenshotting the pill at twice scale with the button hidden and scanning the pixels for the topmost and bottommost ink inside it:

| Pill | Ink centre against the shape's centre | Ink left against the button's left edge |
|---|---|---|
| hero, 1440 | **0.25px** low on a 352px shape | **0.00px** |
| closing, 1440 | 0.33px high on 240px | 0.00px |
| hero, 390 | 0.67px low on 148px | 0.19px |
| closing, 390 | 0.92px high on 184px | 0.19px |
| hero, 320 | 0.46px low on 182px | 0.00px |

## The memorable thing

**A shape with something crossing its edge**, and one rule about where the crossing goes.

The rule: **whatever sits on a shape's bottom edge starts where that shape's curve ends.** Above 64em the hero pill is 22rem tall, so it is a true stadium, so its left cap is a half-circle of radius 11rem and its bottom edge starts running straight at x = 11rem. That is the pill's inside padding, the x the button hangs from, and the x every line underneath the pill starts on. `--in: var(--r-shape)` is that rule written once. Below 64em the shape is a rounded rectangle and the tangent is simply its corner radius, so the same declaration holds. The old Whistle set the button at a clamp that had nothing to do with the curve, which is why the audit said the composition "looks like three things that arrived separately"; there is now one vertical line in the hero and three things sitting on it, measured to 0.19px.

**On a page that is not the front page it appears twice**, and the rule is the same one: the title band is the pill at 17rem instead of 22, so its curve ends at 8.5rem, and the button hangs on that line and the sentence under it starts on it. The hollow twin comes back once, below the steps, holding something true while its slot is empty. The 404 is the band and the sentence and nothing else, which makes it the one page here where the pill stands alone, and that is right for a page whose whole job is to point somewhere else.

**Four appearances on the front page, three of them below the fold, all of them structural:**

1. **The hero pill.** The promise in the accent with the paper button hanging half over the bottom edge.
2. **The hollow twin**, directly under it: the same shape in a 2px outline instead of a fill, narrower, holding what is in the room. Full, then hollow — the page's whole grammar in the first screen.
3. **The price list.** Four hairline rules, and each groom's figure is a small filled pill sitting astride its own rule. **The figure belongs to the line under it**, not the one above: measured ink to ink at 390 each figure is 3.9px above its own service name and 40.1px below the note before it, and at 1440 in two columns 10.9px against 56.1px.
4. **The four steps.** One rounded rail with the numerals astride it in paper rings — the crossing at its smallest, and the only sequence on the page, which is why it is the only place with numerals.

The closing pill is appearance one repeated deliberately at the end, not a fifth idea.

A **second, related grammar** carries the shape further without repeating the device: the room plan is the same radius scale at room scale, with a stadium for the bath, a rounded rectangle for the table and a circle for the dryer. Nothing in it is filled, because a filled shape on this page means the business is promising something and the plan is only showing you something.

Four things protect all of it:

- **The `h1` stays short**: four to eight words, under about 36 characters, no word over eleven characters. A longer promise pushes the pill past 22rem, the stadium becomes a rounded box, and the hero turns into a flat orange panel. The full sentence goes in the paragraph beside it.
- **The button label fits on one line inside the pill**, about eighteen characters at 320px. The pill reserves room for a label that runs to two lines — 8.0px of clearance above the promise's lowest ink at 320 with a 28-character label, against 18.3px with the one shipped — but a two-line button stops reading as a button. If the label has to be long, raise `--pad-bot` on `.pill--big` and re-measure the clearance.
- **`.act--hang` must stay a child of its pill, and `.pill` must never get `overflow: hidden`.** The button is positioned against the pill and is meant to hang outside it. Clipping is what a card does, and this is not a card.
- **Nothing else is filled with the accent.** Two pills, two buttons, four price figures, the links, the step rings, the quote names and the strokes in the plan, and that is the whole colour budget. A filled page that adds accent panels or a coloured band has thrown the design away.

## Second page

Every page that is not the front page, the sample `page/index.html` and `404.html` included, is built from three parts of the front page and one thing of its own.

**The title band.** `<section id="title">` is the first thing inside `main`, where the front page has the hero. It is the same pill at a smaller height: 17rem above 64em instead of 22, so its curve ends at 8.5rem instead of 11, and the button hangs on that line and the one sentence under the pill starts on it. The rule the design is built on does not change; only the number does. The `h1` is `--t-band`, 63px at 1440 and 32px at 390 and 320, between the front page 92 / 36 promise and its 28 / 23 section heads, and it is set `text-wrap: pretty` rather than balanced, because a balanced pair of lines at this size stops 300px short of the shape it sits in. Nothing else goes on the band: no hollow twin, no photo slot, no second shape. The twin belongs below, in a slot, where it is doing a job.

**The sections a second page may use.** Section styles here are keyed on the kit section ids, so a second page reuses a style by reusing the id, once per page: `#services` for the `.fees` list with its figures astride the rules; `#how` for the railed `.steps` and a `.shot--wide` slot under them; `#about` for the two-column sidehead; `#cta` for the closing pill. Two to four of them. There are no bands to alternate, because there is one ground: what separates two sections is `--gap` and the shapes themselves. `#hero`, the 22rem pill and the hero slot are the front page. The sample carries no `data-optional`: a second page is copied whole and edited, never cut down.

**The nav.** The top bar carries the same four items on every page, in the same order, and the one for the page you are on carries `aria-current="page"` and is **a stadium**: the page's own shape at the size of a label, filled in rust with the paper knocked out of it, `border-radius: var(--r-stadium)`. It is the only thing in the bar with a fill, and the front page has no item of its own so nothing is filled there. Deleting an optional section takes its nav item with it (`how` is "The two hours", `about` is "Bec"). Links are relative and resolved from the page own folder: the front page writes `#services` and `page/`; the second page writes `../#services`, `./` for itself, `../styles.css` and `../favicon.svg`. The 404 is the one exception: it writes root-relative links only (`/styles.css`, `/favicon.svg`, `/#services`, `/page/`, `/` for home), because a host serves `404.html` at whatever depth the missing address had, so a relative link on it would resolve against `/puppies/typo/` and land nowhere; the font is not named in the markup, so `styles.css` reaches it by its own relative `url()`.

**The 404.** `404.html` at the folder root, `<title>` "Page not found · Mudlark Dog Grooming", `<meta name="robots" content="noindex">`, no meta refresh, and the same top bar and footer as every other page. The band, and under it one sentence carrying the link home and the number. Nothing else, and no photo slot, so both states are the same page.

**Adding a page.** Copy `page/index.html` to `site/<slug>/index.html` and rename nothing else: the links in it are already relative to a folder one level down. Then replace, in it, the `<title>`, the meta description, the Open Graph title and description, the `h1`, the line under the band and every section; keep the head, the top bar and the footer byte for byte apart from the `href` of the page own nav item. Copy `404.html` to `site/404.html` once, whether or not there is a second page. On every page, the top bar gains the new item, and the checker compares the head, the top bar and the footer across pages and warns when they drift. `styles.css` needs nothing added: the band, the filled current item and every section a second page may use are already in it.

## Motion

**Three transition or animation declarations in the stylesheet, and the checker counts them against this section.**

1. **The hero button settles.** On load it drops the last twelve pixels onto the edge it sits on, over 520ms. It never fades, so it is legible from the first painted frame, which matters because it is the primary action. It is a separate class, `.act--settle`, so the closing button hangs in the same place without repeating the drop.
2. **The buttons answer a pointer**, 140ms on background, colour and border.
3. **The links thicken**, 140ms on the underline of the phone links.

`prefers-reduced-motion: reduce` cuts all three to 1ms through `transition-duration` and `animation-duration`, which are not themselves motion declarations.

## Notes

- **No JavaScript.** The top bar is a wordmark, four nav items and a phone number, and it wraps rather than hiding anything behind a button: a site with more than one page has to be navigable from a phone, and the least discoverable pattern there is is a menu nobody opens. Four labels of four to thirteen characters take one line of their own at 320.
- **The other two pages, measured.** No sideways scroll on either at 1440, 390 or 320. `page/index.html` is 3,205px at 1440, 2,773px at 390 and 3,100px at 320 empty, and 3,445 / 2,730 / 3,005 with a stand-in photograph in its slot; `404.html` is 1,139 / 1,013 / 1,107 and has no slot to fill. Read from the pixels actually painted, at 1440 and 390 alike: on the band the promise is paper on rust at **5.11:1**, the button rust on paper at 5.11:1, the line under the pill 7.49:1, and the filled current nav item paper on rust at **5.11:1**. Adding the nav cost the front page 40px at 390 and 40px at 320, both still inside the ceiling.
- **One ground, on purpose.** Every section is the same warm paper and the footer is ink. This breaks the library's most common structural habit — pale tint, ground, pale tint, ground, dark footer — which the design audit found in eleven of nineteen designs including the old Whistle. The rhythm is carried by the shapes and by two spacing steps, `--gap` between sections and `--gap-in` inside them.
- **Every shape is sized to what is in it.** The three places where a shape at 1440 was mostly empty colour are closed: the closing pill sets the promise and the lead time in two columns and now has 22px of unused width inside it instead of 547px; `#about` puts its heading in a left column and its paragraphs in a right one, the grammar the hero sets two screens earlier, and leaves 50px instead of 512px; and the hollow band is capped at 45rem with its right inset cut to its own tangent, leaving 19px instead of 368px. The widest gap left on the page is 92px, under the room plan in `#how`.
- **The focus ring is `--ink` everywhere except inside the footer, where it is `--bg`.** One dark ring works on the paper and on the accent pill because `--ink` clears 3:1 against both, which is why `--accent` has a lower luminance bound as well as an upper one.
- **The four footer links are tap targets, not links in a sentence.** `.ways a` is `display: inline-block` with 4px of vertical padding, which takes them to 31px tall. A finger needs 24 by 24 and the checker exempts inline links inside a list item; a bare list of four links is not a sentence, so they are sized anyway.
- **Forced-colours mode was rendered and looked at**, not assumed. Every shape that is only a fill — both pills, the four price figures, the hollow band and the room plan — is given a `CanvasText` edge under `@media (forced-colors: active)`, so nothing that carries meaning disappears when the user's own palette replaces the page's.
- **The room plan's labels set `color` as well as `fill`.** An SVG text node paints with `fill` and inherits `color`, and a contrast checker reads `color`; setting only `fill` makes the tool measure a colour that is not on the screen. That cost one blocker before it was fixed, and it is worth knowing. The `<svg>` carries no `role="img"` and no `aria-label`, because its five `<text>` labels are the accessible content and a second copy of them in an attribute is two things to keep in step.
- **Numerals appear in one place**, the four steps, because that is the only real sequence. The prices are figures, not markers. Do not add numerals to the services or the quotes.
- The step numerals come from CSS `counter()`, so they renumber themselves when an `<li>` is added or removed.
- `.fees` and `.creds` carry the closing hairline as a `border-bottom` on the list itself and each row carries its own `border-top`, so the list closes cleanly at any number of rows and in one, two or three columns.
- **The hours are a real `<table>`** with a caption and `scope="row"`, the email carries a `?subject=`, all three phone numbers are `tel:` with a country code, there is no `sms:` link anywhere, and the address has a map link. Eighteen of the nineteen designs audited had no map link.
- `.ways a` carries `overflow-wrap: anywhere` because the footer email is one long token. Keep it.
- `favicon.svg` is the hero at 32px, drawn to the same rule: a 30 x 18 accent stadium of radius 9 with the paper button starting at x=10, the tangent. Replace both `#a85512` values with the new accent and `#fdfbf7` with the paper, and change the `<title>` and `aria-label` to the business name — a fill that forgets the favicon is caught by the first two rows of the Replace these table, which is how it was tested.
- **The two checker warnings, answered.** *One `white-space: nowrap`*: it is on `.fee__fig`, the price inside its pill, holding "$95 to $140", "$65", "$20" and "$45". A price is a short label that cannot grow much, and a wrapped price inside a stadium looks broken; if a currency makes a figure long, drop the rule rather than the shape. *Page length within ten per cent of the ceiling at 320px*: the page is 4,006px at 390 and 4,340px at 320 empty, 3,954px and 4,237px with photographs in both slots, against a 4,500px ceiling. It is 160px clear at its worst, and the only width that comes near is the four-inch phone, where the body is still 18px because this audience is not all young. Cutting the `how` section takes it to 3,526px if an owner wants more room.
- Shipped sizes: `index.html` 8.6 KB, `styles.css` 21.9 KB, `quicksand-subset.woff2` 34.3 KB, `quicksand-OFL.txt` 4.3 KB, `favicon.svg` 322 bytes. Seven files, of which the README and the licence never ship to a site. `node tools/check.mjs --design <this folder>` prints SITE READY, twice in a row with byte-identical output.
