# bold-trade

**Northside Plumbing** is a fictional plumber on Sydney's north shore. A caller can reach the number as soon as the page opens, see which jobs the crew can handle today and understand how the team quotes. Original illustrations carry the design even if the owner has no photos.

Use `index.html` for the front page, `page/index.html` as the pattern for a service page and `404.html` for a missing address.

## Replace these

Every sample detail on the page, as the literal words that ship, so that `node tools/check.mjs` can grep the finished site for each one and block while any of them survives. Nothing in this table is a label: every cell in the first column is a string that has to be gone. **The lengths that go with these live under `## Type`**, where the checker does not read them, because a column of words like `Quote` or `Button` greps a real page and blocks it for saying an ordinary thing.

| Sample | Where |
|---|---|
| Northside Plumbing | `<title>`, Open Graph title, top bar, footer name, copyright, the `aria-label` in `favicon.svg`, and the first comment line of `styles.css`, on all three pages. Change the comment too, since the file is public, though the checker skips comments |
| Same-day plumber, north Sydney | the rest of the `<title>` and of the Open Graph title |
| answers the phone and turns up the same day | meta description |
| We answer, and then we turn up. | the `h1`, and the Open Graph description opens with it |
| Burst pipe, blocked drain or no hot water | hero lead |
| The number you hear on the doorstep is the number on the invoice. | hero lead |
| 0400 000 001 | shown four times on the front page: top bar, hero button, last word, footer. Three times on the second page and three on the 404 |
| tel:+61400000001 | the links behind every one of those |
| dave@northsideplumbing.example | twice on the front page, once carrying a `?subject=`; twice on the second page; once on the 404 |
| Dave Kowalski | about paragraph. The bare first name is in the list below, not here, in case the real owner is a Dave |
| facebook.com/northsideplumbingsyd | every footer |
| 7am to 7pm, seven days. Emergencies any hour. | hero, under the button, and again in the last word, and in the last word of the second page |
| to come out and look | fact plate |
| price, agreed at your door | fact plate |
| years on the north shore | fact plate |
| Burst, blocked, or no hot water | the jobs `h2` |
| The van is loaded for these five. | jobs note |
| if you ring before about three | the Today line of the key |
| and we agree a day on the phone | the Booked in line of the key |
| Burst pipes, leaks, a drain backing up into the yard. | service line |
| Gas or electric, repaired the same day or replaced. | service line |
| A camera goes down the line before anything else does. | service line |
| Anything from one new tap to a full renovation rough-in. | service line |
| Licensed gas work, appliances connected, leaks found. | service line |
| From your call to a clean floor | the steps `h2` |
| Four things happen, in this order, every time. | steps note |
| Someone with dry hands picks up | step one |
| If we are both under a floor, you get a ring back inside fifteen minutes. | step one |
| If the job before yours turns into a dig, you hear that while your window is still open. | step two |
| One number for the whole job, written on the docket | step three |
| The job finished, the floor mopped, the old unit taken away | step four |
| Dave, and the people who ring him back | the about `h2` |
| has been on the tools since 2002 and running Northside since 2012 | about paragraph |
| It is him and two apprentices, one van each | about paragraph |
| Dave turned up within the hour on a Sunday | first quote |
| had our hot water back by lunch. Fair price, no drama. | first quote |
| Karen M rang on a Sunday, from Lindfield. | first quote |
| Third time we have used Northside. On time, tidy | second quote |
| Tom and Priya R, in Wahroonga, rang again in May. | second quote |
| Turn the mains off, then ring | the last-word `h2` |
| the mains tap is at the meter by your front fence | last word |
| Turn it clockwise until it stops, then call us. | last word |
| Sydney North Shore and Hornsby Shire, from Chatswood to Berowra. | every footer |
| Hornsby+NSW | the query in the Google Maps link, every footer |
| Northside on Facebook | footer link, every footer |
| When the phone is answered | the hours table caption, every footer |
| Hot water, repaired or replaced | `page/index.html`: the `<title>` and the Open Graph title of the sample second page |
| No hot water, Chatswood to Hornsby? | the second page's meta description opens with it |
| No hot water? Back on today. | the second page's `h1`, on the title band |
| Gas or electric, storage or continuous flow: repaired today if it can be, replaced tomorrow if it cannot. | the title band lead, and the second page's Open Graph description |
| Chatswood to Hornsby. Ring before three and the van comes today. | under the title band button |
| What we fix, and what we fit | the second page's jobs `h2` |
| The van carries the parts for the common units | the second page's jobs note, and its step two |
| and the new unit arrives with us | the Booked in line of the second page's key |
| Element, thermostat or valve, found and swapped on the spot. | second page, service line |
| We check the thermostat and test the water temperature at the tap. | second page, service line |
| A valve if it is the valve. A new unit if the tank has gone. | second page, service line |
| Gas or electric, 125 to 315 litres, fitted and the old one taken. | second page, service line |
| An instant gas unit on an outside wall, sized to your bathrooms. | second page, service line |
| Ring with the sticker in front of you | the second page's steps `h2` |
| Three things, and the hot water is back. | second page, steps note |
| The make, the litres and whether it is gas or electric | second page, step one |
| we bring the one that matches your fittings | second page, step two |
| One price for each, written on the docket before anything is touched | second page, step three |
| No hot water tonight? | the second page's last-word `h2` |
| Tell us your suburb and when the water went cold. | second page, last word |
| A call after seven costs the same as a call at nine in the morning. | second page, last word |
| That page is not here. The number still is. | `404.html`, the `h1` |
| turn the mains off at the meter by your front fence, then ring | `404.html`, the sentence under it |
| which has the jobs, the prices and the hours | `404.html`, the line under the button |
| That address is not a page on the Northside Plumbing site | `404.html`, the meta description and the Open Graph description |

Also swap, though they are ordinary enough words that the checker is not asked to grep for them and block a real page that happens to use them: the bare `Dave`; the five service names, `Emergency repairs`, `Hot water`, `Blocked drains`, `Bathrooms and kitchens` and `Gas fitting`; the four step names, `You ring`, `You get a two-hour window`, `You hear the price first` and `We leave it clean`; the `Today` and `Booked in` labels; the top-bar links `Jobs`, `What happens` and `Dave`, on every page, and `Hot water`, which is the sample second page's own item and leaves the front page and the 404 with it when the design is filled (step 1 of `templates/README.md`); `Sydney`; the hours rows, `Monday to Friday`, `Saturday and Sunday`, `Any other hour`, `7am to 7pm` and `Emergencies`; `$0`, `1` and `14` on the plate; and the year in the copyright line. On the second page: the five unit names, `No hot water at all`, `Water keeps going cold`, `Tank leaking or dripping`, `New storage unit` and `Continuous flow`; the three step names, `Read us the plate`, `We come loaded` and `You pick: repair or replace`; and the `?subject=Hot%20water` on the email link. On the 404: `back to the front page`, which is a link and stays a link.

Claims that go or get replaced, never adapted: both quotes, the fourteen years, the free call-out, the one fixed price agreed at the door, the two-hour window, the fifteen-minute call-back, same-day work at all, `Licensed plumber and gas fitter, NSW licence held` and `Member, Master Plumbers Association`. Each of those is a promise somebody can be held to, and the last two are a licence number away from being a legal claim. On the second page the same rule takes the litre range, the one-visit repair, the same-day labels and the after-seven price: a hot water page is a page of promises, and every one of them is the owner's to make.

Curly quotes and apostrophes are used throughout (`&#8217;`, `&#8220;`, `&#8221;`) and the font subset carries them. Type them, do not go back to straight ones.

## Optional sections

The front page keeps `hero`, `services`, `cta` and the footer. Both `how` and `about` carry `data-optional`. Remove either if the brief omits it, together with its links in every nav. Remove a process step by deleting its whole list item. The numbers and the supply line adjust automatically.

If the owner has no reviews, remove the entire `.voices` container. Without reviews or a team photo, omit the about section or set its content in a single column. Keep only facts the owner can substantiate. A price, a call-out policy or a service area can replace any of the three figures below the opening illustration. If there are fewer than three, adjust the column count or remove the plate.

## Photo slots

Each slot ships as an empty `figure` with `is-empty`. Omit the photo if the owner has none. The van, shower, phone and broken pipe are original inline SVGs and remain with or without photos. To add a photo, insert an `img` with its real width, height and useful alt text. Remove the `is-empty` class.

| Slot | Page | Empty | Filled |
|---|---|---|---|
| `job` | Home | Availability key sits at the foot of the left column | Photo under the key |
| `team` | Home | Customer accounts sit beside the story on wide screens | Team beside the story and customer accounts below |
| `unit` | Service | The same layout as the empty job slot | Photo of the unit under the key |

The 404 has no photo slot. Type always sits on a solid colour.

## Images

| Slot | Ratio | Crop to | Rendering |
|---|---|---|---|
| `job` | 3:2 | Hands and tools through the centre | Centre crop with `object-fit: cover` |
| `team` | 4:3 | Faces at a similar height, in the middle third | Centre crop with `object-fit: cover` |
| `unit` | 3:2 | The unit and the person working on it | Centre crop with `object-fit: cover` |

Below 54em, the same files crop to 3:1 strips. Check faces at 320px before accepting the crop. If a portrait needs more height, adjust its object position or use a different photograph. Check the phone page length again.

**Mood** — daylight, mid-job, unposed.

## Social card

- Ground: bg
- Device: run

Run `node tools/social-card.mjs` after setting the business name, promise, call text, colours and favicon. It draws the headline and business name in Bevan on the same warm paper as the hero. A signal line leads to the call text, echoing the line joining the steps on the page. It also draws the home-screen icon. Keep the font and its licence beside the CSS.

## Tokens you may change

Choose `--accent` and `--ink` together. The accent fills the call button, van stripe, sun, numbered stops and final phone band. It also colours the header phone number and three figures on `--bg`. Ink draws the type and illustrations and fills the work list and footer. Studio supplies the following pairs.

| Palette | Accent | Ink |
|---|---|---|
| Signal | `#c0271a` | `#16302c` |
| Marine | `#145891` | `#12334b` |
| Berry | `#932350` | `#371532` |

For a custom pair check 4.5:1 text contrast and 3:1 controls and focus. Check `--accent-ink` against the new accent, `--bg` against both and `--pale` against ink. Keep the other tokens. If changing the paper, match the `theme-color` value in every page head. Redraw the favicon and touch icon to match the owner's branding.

## Type

Vernon Adams designed **Bevan**, the display slab on the van-sign style headings. Its local Latin subset weighs about 7 KB. The SIL Open Font License 1.1 travels with it in `bevan-OFL.txt`. The fallback order is Rockwell, Roboto Slab and Georgia. Check any accented business name in the actual browser because characters missing from the subset use the fallback.

**Segoe UI** on Windows and **Avenir Next** or **Avenir** on Mac and iPhone keep street names and numbers legible against the heavy slab. Other devices use the system sans. The body starts at 16px and moves to 17px at 54em. The headline uses a fluid scale capped at 86px on a wide screen. Phone numbers use lining figures.

| Field | Editing target |
|---|---|
| Business name | 32 characters at most in Studio |
| Home headline | A short promise, up to 52 characters in Studio |
| Lead | Area and problem, up to 190 characters in Studio |
| Figures | A short number or price and a short explanation each |
| Work list | One concrete job per item and one sentence on what happens |
| Process | Three or four steps in the order a caller experiences them |

Let the name, headings and phone links wrap naturally. Avoid forced line breaks. Check the caller can still reach the main action on the first screen when the final copy is in place.

## The memorable thing

A service van turns the hero into a sign painter’s print. It has ladder rungs, a halftone sun, a painted trade emblem and a pair of chrome hubcaps. The work list reads like a dispatch sheet. A telephone and a continuous accent line lead through the actual order of work to the final call band.

Keep the drawing appropriate to the owner. For another trade, redraw the emblem inside the van and replace the drop in `.mark::before` with the owner's mark. Change the service-page illustration to match what the owner offers. Use `currentColor` and the existing colour tokens so every palette still works. Never put words, prices or implied credentials into the illustration. All four drawings are decorative and hidden from assistive technology.

## Second page

Use `page/index.html` as the starting point for a service. The home page owns `hero`, the fact plate and the optional team story. On a service page, open with `title` instead, a smaller print beside the specific promise, the scope and the same call number. Keep the availability list, the preparation steps and the final call band. On the sample the caller learns which information to find on the unit and how the repair decision works.

Copy the header and footer across the site. Mark the current nav link only with `aria-current="page"`. Keep the service's `./` link local and use `../` for home and shared assets one folder up. When building only the home page, remove the one `data-sample-page` link in the home page and 404. When adding the real service, update its slug and label everywhere.

The 404 uses a broken pipe in the same title band and a direct way home. Keep all its links root-relative, including assets, because a missing address may be several folders deep.

## Motion

One transition changes link text and background colours over 150ms when the visitor has no reduced motion preference. Keyboard focus is immediate. Illustrations and layout are static.

## Notes

Run `node tools/check.mjs --design templates/bold-trade` for the sample and `node tools/check.mjs` for the owner's version. Check all three pages at 320, 390 and 1440px, both with and without photos. On a phone the phone number comes before any artwork. The availability key stays next to the jobs, and no important information depends on the desktop-only handset.

Before launch, confirm all timing, safety and call-out wording with the owner and the appropriate professional. Ask what a customer should do in an emergency in the area actually served. The sample business, contact details, testimonials, credentials and prices are fictional.
