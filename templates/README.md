# Templates

Finished one-page designs. Every page this kit builds starts from one of them, and the build skill has three ways in: fill one with the owner's brief, take one as inspiration and move the look to them, or rebuild the site they already have inside one. Filling is the default and the fastest: the owner picks, you fill, then tune the accent and delete what the brief skips. Whichever way in, everything below this line still applies to the page that ships.

The eleven designs included with the kit:

| Folder | Feel | Built for | Sample business inside |
|---|---|---|---|
| `bold-trade/` | sign-painted service van, oversized slab type and a direct line to the phone | trades, mechanics, removals, emergency call-outs | Northside Plumbing |
| `warm-local/` | warm, textured, neighbourly | cafés, bakeries, florists, salons, bookshops | The Corner Grind |
| `tempo/` | a timetable on an electric yellow field, day and time | gyms, martial arts, run clubs, dance and swim schools | Southpaw Boxing |
| `field/` | the growing year as the page grid | florists, farm gates, markets, growers, nurseries | Hollow Creek Flower Farm |
| `marquee/` | poster type, locked flush on both edges | bands, DJs, event hire, mobile bars, food trucks | The Bellhops |
| `groundwork/` | the ground drawn in cross-section | landscapers, builders, renovators, paving, fencing | Redgum Landscapes |
| `late-table/` | a column of figures on one rail | wine bars, small restaurants, bistros, pubs | Maude's |
| `ink/` | the shop name set vertically in the margin | barbers, tattoo studios, record shops, bike shops | Cutthroat Barbers |
| `whistle/` | a shape with something crossing its edge | dog groomers, vets, pet sitters, kennels, trainers | Mudlark Dog Grooming |
| `daybook/` | the ruled line of an appointment book, the time in the gutter | physios, osteos, chiros, podiatrists, psychologists, counsellors, dentists, dietitians, bookkeepers | Linton Street Physiotherapy |
| `paperbark/` | the peg row by the door: a rail, a hook, a name card and a bag | long day care, early learning, kindergartens, family day care | Paperbark Early Learning |

Each folder holds `index.html`, `styles.css`, `favicon.svg`, `404.html`, a sample second page at `page/index.html`, one or two font files with an OFL text beside each, and a `README.md` with the same eleven headings: Replace these, Optional sections, Photo slots, Images, Social card, Tokens you may change, Type, The memorable thing, Second page, Motion, Notes. Every design ships `apple-touch-icon.png`, and step 6 draws that icon when the page is filled. Read it in full before filling. **Images** is the one the build skill quotes outside this folder: a row per photo slot with its ratio, what to crop to and what the CSS does to it, then three mood words for an image tool or a photo search. **Social card** is the one `tools/social-card.mjs` reads, and it is two keys and a paragraph. **Second page** is the one the pages skill reads when the site grows.

## Another design

All eleven ship in this folder. An extra design is a folder of the same shape, placed in `templates/` beside them, and from then on it is filled exactly like them. A design may carry its own `LICENSE.md`: leave that file in the design folder and do not copy it into `site/`. The font's OFL text is a different file, and it travels with the font.

## What a template is

A complete site for a fictional business: **four to six sections**, starting with a hero that carries the primary action and ending with a footer that carries the contact details, in whatever order that business needs. A design is not required to have a problem section, a proof section or an about section; the ones it keeps use the kit's own `id`s, so the top bar links and the build step resolve: `hero`, `problem`, `services`, `how`, `proof`, `about`, `cta`, `contact`. Sections the brief may skip carry `data-optional`.

Six is the ceiling, and `node tools/check.mjs` blocks a seventh unless the design's README gives the reason on a line beginning `Sections:`. What going past six costs: a phone page longer than anyone scrolls, and a design that looks like every other design, which is what eight sections in one fixed order produced across nineteen of them.

It ships in the **no-photo state**, the common case on day one, and looks finished that way: a designed visual for the hero and one other place, in CSS or inline SVG, carries the eye where a photo would. Photo slots are `<figure data-photo="…" data-aspect="…">` elements, in the markup with the class `is-empty` and no `<img>`. With a photo, the assistant drops an `<img>` in and removes `is-empty`; the CSS handles both states, and each template was tested both ways before shipping.

## Filling a template

1. Copy the folder's `index.html`, `styles.css`, `favicon.svg` and `404.html` into `site/`, and `apple-touch-icon.png` when the folder has one, and any font file beside them, with its OFL text. The `@font-face` rule points at the file by name, so a font left behind is a page that silently falls back. If the folder has an `images/` folder of starter images, copy it to `site/images/` too: they are placeholders until the owner's own photos replace them, and `IMAGES.md` beside them says what they are. `404.html` is copied always, second page or not, because without it a host serves the front page at every mistyped address. `page/` is never copied wholesale: it is the sample the pages skill copies to `site/<slug>/index.html` and renames when a page is added, one page at a time. Because it stays behind, **its nav item goes with it**: in the copied `index.html` and in the copied `404.html`, delete the one anchor carrying `data-sample-page`. It is the only item in the bar pointing at a page `site/` does not have, so left in it is two broken links at the first check, on a site whose every other link resolves. The item comes back, at a real slug, the day the pages skill adds a real page.
2. Replace every piece of sample content with the brief's. The README's "Replace these" table lists every name, number, address, email and URL in the sample; when review greps `site/` for them, nothing may remain, bar a value the owner has confirmed is already theirs in `content/these-are-ours.local.md`. `404.html` is filled like any other page and never skipped: its `<title>`, its meta description, its `h1` and the sentence under it are written for this business, in this design's voice, and the table carries those strings too, so a 404 left as it shipped blocks the review along with everything else.
3. Delete any `data-optional` section the brief skips, and any nav link to it. Remove the attribute from the ones that stay. `data-sample-page` is not one of these and is never a section: the item carrying it went in step 1, anchor and all.
4. Set `--accent` (and `--accent-ink` if the README says so) from the logo or the brief. Do not change other tokens unless the README marks them safe. Keep the contrast floors: 4.5:1 for text, 3:1 for buttons.
5. Photos: for each `data-photo` slot the brief can fill, resize the photo per `images.md`, add the `<img>` with width, height and real alt text, remove `is-empty`. Leave the rest empty. Never a placeholder.
6. Generate `favicon.svg` from the logo or the initial, in the accent colour, replacing the template's. Then `node tools/social-card.mjs`, which reads the filled page and redraws two things from it: `site/images/social-card.png`, the picture a shared link shows, and `site/apple-touch-icon.png`, the icon an iPhone puts on the home screen. Both are drawn from the design's own colours and the business's own words, so both are wrong until the page is filled and the accent is set, which is why they come last.
7. Run the review skill. Its design bar applies to the filled page, not only to the template.

## Rules every template obeys

- One `index.html` per page, one `styles.css` shared by every page, inline SVG only, no external requests of any kind. JavaScript at most twenty lines, for a nav toggle or a sticky call bar, and the page must work without it.
- **Type: at most two self-hosted faces, one for display and one for text, or a system stack for the body.** The body is either a system stack, chosen on purpose and named in the README for Windows, Mac and iPhone with the reason and what each falls back to, or a second subset face on the same terms as the display face (added 2026-09-13, so two designs are never forced onto the same system face). A design may carry a display face of its own, on two conditions: it is subset to what the page needs and **under 40 KB**, and it sits in the design's folder, so the page still asks the internet for nothing. Open licences only (SIL OFL or similar); the licence file ships beside the font and the README names the face, the designer and the licence. What it costs: a file the build step has to carry with the page, a fallback stack that has to look deliberate when the file does not load, and a character outside the subset falling back mid-word. What checks it: `node tools/check.mjs` prints every font file with its size, blocks anything fetched from another server, and measures the contrast of what actually renders.
- `<html lang="en-AU">`, semantic landmarks, one `h1` (the promise), headings in order, visible focus on everything interactive, `prefers-reduced-motion` respected, mobile-first, no horizontal scroll at 320px, `<title>`, meta description, Open Graph title and description, relative links, `tel:` and `mailto:` on contact details.
- Colours as custom properties at the top of `styles.css`: `--bg`, `--ink`, `--muted`, `--accent`, `--accent-ink`, `--tint`, `--rule`. A type scale as custom properties. A spacing scale.
- **A card for a shared link, and an icon for a home screen.** A design is drawn to look finished with no photographs, which is right for the page and wrong for the link: with no `og:image` a site shares to WhatsApp, Facebook and LinkedIn as a grey box, and sending the link to somebody is the first thing an owner does the day it goes live. So every design says under `## Social card` in its README what its card is, as two keys and a paragraph: `Ground:` one of the colour tokens above, and `Device:` one of `bar`, `run` or `leader`. `node tools/social-card.mjs` draws it 1200 by 630 from the rendered page, so the colours, the faces and the words are the design's and the owner's, never a photograph and never anything that could be mistaken for one. The same run draws `apple-touch-icon.png`, 180 by 180, from `favicon.svg`; the design ships that file and links it in every head, with a `theme-color` meta carrying the colour painted at the top of the page.
- `styles.css` under 25 KB, `index.html` under 20 KB. No build tools. Untouched, it still works in ten years.

## Second page and 404

A site starts as one page and grows, so every design ships the two pages that growth needs, built and tested to the same bar as the front page: a sample second page at `page/index.html` and a `404.html` at the folder root. Each design's README carries a **Second page** section that says, for that design, what the title band is, which section styles a second page may use, how the nav shows the current page, what the 404 is, and which files to copy and what to rename when a page is added. The contract those sections meet:

- **A title band in place of the hero.** `<section id="title">` is the first thing inside `main` on every page that is not the front page. It is a designed band, not a bare heading: the `h1`, a one-sentence lead, the design's primary action, on a ground of its own from the tokens, and it carries the design's memorable thing at a smaller scale, so a visitor arriving on a second page still knows whose site this is. The `h1` sits between the front page's `h1` and its `h2` at every width; the front page keeps the biggest words on the site. Nothing else goes on the band: no photo slot, no second column, no second hero.
- **Then two to four sections in the design's own section styles**, keyed on the kit's ids as the front page's are (`services`, `how`, `proof`, `about`, `cta`), each used at most once per page, in an order that keeps two neighbours off the same ground, with photo slots in both states as the front page has them. The README says which sections are the front page's only; `hero` always is. A sample second page carries no `data-optional`: it is copied whole and edited, never cut down.
- **The same header and footer as the front page**, structurally identical across every page of the design, so the checker can compare them with the per-page parts masked. A skip link to `main` on every page. Unique `<title>` and meta description, Open Graph title and description, `lang`, one `h1`.
- **The nav on every page carries the same items in the same order**, the front page's sections and each page, and each page's own item carries `aria-current="page"` and a designed current-page style, keyed on that attribute, not a browser default. The front page has no item of its own. Five items is the target and the bar wraps rather than overflows at 320. The item for the design's own sample page carries `data-sample-page` on all three pages. It is there so the folder is whole while it sits in `templates/` — every page in it reachable, the three bars one shape, both of which the checker asks for — and so that the one item a filled site must not keep is named in the markup instead of left to be spotted: step 1 of "Filling a template" deletes it from the front page and the 404, and the pages skill drops the marker when it renames the item for a real page.
- **Links are relative, resolved from each page's own folder.** The front page writes `styles.css`, `#services`, `page/`; a page one folder down writes `../styles.css`, `../favicon.svg`, `../images/…`, `../#services`, `../` for home and `./` for itself. The 404 is the one exception: it writes root-relative links only (`/styles.css`, `/favicon.svg`, `/images/…`, `/#services`, `/` for home, and any font file the same way if the markup names one), because a host serves `404.html` at whatever depth the missing address had, so a relative link on it resolves against that folder and lands nowhere; the checker accepts root-relative on `404.html` specifically. Never a bare `#services` on a page that does not have that id.
- **The 404** is `404.html` at the folder root, served by the host at every unknown address: the design's nav, one sentence in the design's voice for the sample business, the primary action, a link home, the same footer, `<title>` "Page not found · <business>", `<meta name="robots" content="noindex">`, no meta refresh. It is a designed page, on the title band, with the memorable thing at a small scale, and it looks finished in both photo states, which for a page with no slot means it looks finished once.
- **Weight and CSS.** Each page under 20 KB; the shared `styles.css` still under 25 KB with the band, the current-page style and everything a second page may use inside the existing tokens and spacing scale, with no colour outside the tokens. A second page needs nothing added to the stylesheet.
- **Tested the same way as the front page**, empty and with a stand-in photograph in every slot, at 1440, 390 and 320: no sideways scroll, contrast floors held on the band and the current-page style, measured from the painted pixels, and the sample page and the 404 looked at in the `--shots` pictures at 390 and 1440 before they shipped. The README's "Replace these" table carries every sample string on the second page and the 404 as well as the front page.

## The design bar

This is what "finished" means. The review skill checks the filled page against it.

1. **One memorable thing.** Each page has one element a visitor would describe afterwards: a type treatment, a shape, a colour move, a layout. Everything else is quiet.
2. **The hero has a visual** even without a photo: a designed shape, pattern or colour field, not a bare heading on a blank background.
3. **Type carries personality.** A display size at least 2.5rem on desktop, a clear scale with at least four distinct sizes, deliberate weights and letter-spacing, line lengths under 80 characters.
4. **Structure means something.** Rules, numbers, borders and labels appear only where they encode information (a real sequence gets numbers; a list does not).
5. **Rhythm.** Consistent section padding from the spacing scale, generous on desktop; no two adjacent sections with the same background unless that is the point.
6. **Contact within reach.** The primary action is visible in the first screen on a phone and again at the end.
7. **States.** Hover and focus on links and buttons are designed, not defaulted. Reduced motion is respected. At most one motion moment on the page.
8. **A second page carries the memorable thing at a smaller scale.** Its title band is recognisably this design's, not a heading on a ground, and the current page is marked in the nav in the design's own way.
9. **The 404 is designed.** It opens on the title band in the design's voice, gives the primary action and the way home, and would not embarrass the business if a customer landed on it.

## Anti-patterns

These read as generated and are never used in a template or a filled page:

- A cream background with a high-contrast serif and a terracotta accent.
- Near-black background with one acid green or vermilion accent.
- Content chopped into identical rounded cards with the same soft grey shadow; gradient washes as decoration.
- Tracked-out all-caps eyebrow labels above headings; numbered `01 / 02 / 03` markers on things that are not a sequence.
- One word of a headline in italics or a different colour; arrows appended to link and button text; meta strings joined with middle dots.
- Fade-and-slide-up on every section; hover lifts on every card.
- Filler copy, stock photos, placeholder images, "lorem", icons standing in for photos.
