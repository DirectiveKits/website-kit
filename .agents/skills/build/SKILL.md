---
name: build
description: "Step 3: turn content/brief.md into site/ (index.html, styles.css, images, favicon, robots.txt) and show the owner a preview. Fires when step 2 is ticked and step 3 is not, or when the owner wants the whole design redone."
---

# Build

Build the page from the approved brief, starting from one of the designs in `templates/`. Ship-ready means the owner would be happy for a customer to see it today; polish comes after it is live.

## 1. Choose a design, and how to use it

Read the table at the top of `templates/README.md`, then list the folders in `templates/`. The table names the nine designs that ship with the kit. A folder the table does not list is one the owner added, and it has its own README. Match the brief's trade and tone to one of them and suggest it in a sentence with the reason ("Bold Trade, because your customers ring you and it keeps the number on screen").

Show them the ones that fit, two or three at most, not every folder. Browser mode: start the templates preview (`## Your tools` in AGENTS.md), open `http://localhost:8790/<folder>/` for each, one screenshot each, three at most. Narrated mode: give them the addresses one at a time and ask what they see, or point them at the design gallery on the product website.

A design is a starting point, not a requirement. There are three ways in, and the owner picks one after they have seen the designs:

1. **Fill one in.** The default and the fastest. Their content in the design as it stands, accent changed, skipped sections deleted. Section 3 is exactly this.
2. **Take one as inspiration.** Its structure, its section order and its type scale stay; the look moves to them — their colours, a photo-led hero instead of the designed one, their own shapes. Start from the folder and change it, never from an empty file.
3. **Rebuild the site they already have, in one of the designs.** Their wording from `## Existing website` in the brief, their photos, this design's structure. The old site's layout does not come across; its content does. Say plainly which of their pages became which section, as `discover` agreed it with them.

"Start from scratch" means 2 or 3, not a fourth path: the owner describes what they want and you pick the closest design and adapt it. You do not build a page from an empty file. Whichever way in, the page ships against the same floor — the rules, the design bar and the anti-patterns in `templates/README.md`, and every deterministic check in `review`, including the contrast floors, no horizontal scroll at 320px and both photo states working. A design the owner has moved a long way from is still checked against that README, not against its original folder.

If they want a different look after the site is live, that is `build` again from a different design, not CSS edited into the page they have. Two designs half-mixed is how a finished page stops being finished.

They pick. If there is a logo, sample its main colour for the accent. Record the choice under the `## Decisions` heading at the bottom of `content/brief.md`, as three lines: `Template: <folder>`, `Approach: fill / inspiration / rebuild` and `Accent: <hex, and where it came from>`.

## 2. Images

Follow [images.md](images.md): every asset used ends up in `site/images/`, longest side 1600px or less, under 400 KB where possible. Skip any asset the brief does not call for. No logo means a text wordmark.

Pictures, in order:

1. **The owner's own photos, from `content/assets/`.** Theirs beat anything else, every time. A photo they save off their old site is their own; a stock photo the old site used is not.
2. **Otherwise what the design ships with.** The designs in this kit ship in the no-photo state, which is designed and finished, and stays. A design that ships its own starter images keeps them, and `PROGRESS.md` carries a standing line: `placeholder images in use, replace with your own`. Take that line out when the last one is replaced.
3. **If they want something else, two offers.** Write them a generation prompt for their own image tool, built from the design README's `## Images` section, its palette and its three mood words; or point them at Unsplash or Pexels to find something for their own site. Either way they drop the file into `content/assets/` and it is treated like any other photo of theirs.

The hard rule in `AGENTS.md` holds whatever they choose: no generated or stock image is ever presented as the owner's real premises, team, product or work. A picture of a kitchen is a mood; a picture captioned as their kitchen is a claim. Everything else here is your judgment.

## 3. Fill the template

Read the chosen folder's `README.md` in full before touching `site/`. Then the seven steps from "Filling a template" in `templates/README.md`, narrating each so the owner watches `site/` fill up. On the inspiration and rebuild ways in, these seven steps still run first and the look moves afterwards, so there is a working page at every moment:

1. Copy the folder's `index.html`, `styles.css`, `favicon.svg`, `apple-touch-icon.png` and `404.html` into `site/`, and, if the design carries one, its font file and the licence text beside it (the README names them); the page must not reach for a font it no longer has. `apple-touch-icon.png` is the icon an iPhone saves when somebody adds the site to their home screen, and the head already links it; it is redrawn with the favicon in step 6. Add `site/robots.txt`, allow all. Delete `site/.gitkeep`. `404.html` is copied every time, second page or not, and filled from the brief in step 2 like any other page: without it a host serves the front page at every mistyped address with a 200, so no broken link on the site ever looks broken, to the visitor or to Google. It keeps the root-relative links the design gives it, because a host serves it at whatever depth the missing address had. `page/` is not copied here; it is the sample the `pages` skill uses when a page is added. **Its nav item goes with it**: in the copied `index.html` and the copied `404.html`, delete the one anchor carrying `data-sample-page` (`page/` on the front page, `/page/` on the 404). It is the only link in the bar pointing at a page `site/` does not have, and left in, the first `node tools/check.mjs` of the build reports a broken link on both pages and `review` refuses to pass. Do not re-point it at a page the owner has said they want, either: a nav item is written the day the page behind it exists, and that is the `pages` skill, not this step.
2. Replace every piece of sample content with the brief's, section by section. Then grep `site/` for every row of that README's "Replace these" table: nothing may remain, except a value the owner says is already true of their business (real opening hours can match a sample's), which goes in `content/these-are-ours.local.md` as a list item, exactly as the row is written. Comments in `styles.css` and the HTML are not searched, but change the first one anyway. `404.html` is one of those pages and is not skipped: its `<title>`, its meta description, its Open Graph title and description, its `h1` and the sentence under it are the sample business's words and are written again for this one, in the design's voice — what somebody who mistyped the address should do next, and the way back to the front page. Every design's table carries those strings, so a 404 left as it shipped blocks the review along with everything else.
3. Delete any `data-optional` section the brief skips, and any nav link to it. Remove the attribute from the ones that stay. `data-sample-page` is not one of these and is never a section: the item carrying it went in step 1, anchor and all.
4. Set `--accent` (and `--accent-ink` if the README says so) from the logo or the brief. Do not change other tokens unless the README marks them safe. Keep the contrast floors: 4.5:1 for text, 3:1 for buttons. If their colour is too light, darken it until it clears and tell the owner in one sentence why it moved.
5. Photos: for each `data-photo` slot the brief can fill, resize and crop the photo to the slot's `data-aspect` per [images.md](images.md), add the `<img>` with width, height and real alt text, remove `is-empty`. Leave the rest empty. Never a placeholder.
6. Generate `favicon.svg` from the logo or the initial, in the accent colour, replacing the template's. Then run `node tools/social-card.mjs`. It reads the page you have just built and redraws two pictures from it: `site/images/social-card.png`, 1200 by 630, which is what somebody sees when the link is sent to them, and `site/apple-touch-icon.png`, 180 by 180, from the new favicon. Both come out of the design's own colours and faces and the business's own words, so both are wrong until the page is filled and the accent is set; that is why they are last. Read what it prints: it says the promise it drew, the contrast it measured, and the colour painted at the top of the page against the `theme-color` in the head, which has to be changed by hand if a token moved it.
7. Run the review skill, after sections 4 and 5. Its design bar applies to the filled page, not only to the template.

**A rebuild builds the pages the old site needs, not just the front page.** On way in 3, read the address inventory `discover` recorded under `## Existing website`. The front page is built first, from the **fold** rows and the brief, and shown to the owner. Then each **keep** row becomes a page, one at a time, before the domain moves: the `pages` skill is the how, and section 4 of it is the whole procedure, from the design's `page/index.html` to the nav item with `aria-current="page"` on every page. Do not batch them and do not fill them from a template; a kept page kept its address because it had something of its own to say, and this is where that gets written. The **fold** and **drop** rows become `_redirects` lines at deploy, and `deploy` publishes the whole set on the `pages.dev` address first so the owner sees it before their current site stops earning.

The template ships the head; fill it. `<title>` is the business name and the one-line promise, joined as the template joins them, under 60 characters; meta description 50 to 155 characters, from the promise; Open Graph title and description present. `<meta charset="utf-8">` first in `<head>` and `<html lang="en-AU">` are already right. The `<h1>` is the one-line promise; the business name appears in the top bar wordmark and in `<title>`. The primary action appears in the hero and again as the final call to action; if its link is still `coming` in the brief, the hero button uses the next real contact method, `tel:` or `mailto:`, never `#` or an empty href, and an update swaps the link in when it arrives. Contact details sit in the footer with `tel:` and `mailto:` links: a `tel:` href is digits only with the country code (`tel:+61400000001`), while the visible number keeps the spacing the brief uses. Lowercase filenames everywhere.

Links are relative and resolved from the page's own folder: the front page writes `images/hero.jpg`, `styles.css` and `#services`, and a page one folder down writes `../images/hero.jpg`, `../styles.css` and `../#services`. `404.html` is the one exception and writes root-relative links only (`/styles.css`, `/#services`), for the reason in step 1. Never a scheme (`http://`, `file://`) on anything inside the site, and every page link ends in a slash: `hot-water/`, never `hot-water`. Leave the canonical and `og:url` out for now: they need the live address, which does not exist yet, and `deploy` writes one on every page in section 5. Where the design's head marks the place with a comment, leave the comment where it is.

If the owner asks here for a contact form or an online booking, `docs/enquiries.md` is the answer: what the page can and cannot hold, why `tel:` and `mailto:` are the default, the sentence to say, and the one named service for each if they want one anyway. Give that answer rather than a fresh one, and record the choice under `## Decisions`.

Every fact, number, name and claim on the page comes from `content/brief.md`; headings, short lead-ins and the copyright line are yours to write. Rewriting for rhythm is fine; adding facts is not. If the owner re-opens a settled exclusion here (asking for the price list they told `discover` to leave out), ask which wins as `discover` does and record the answer under `## Decisions`; never go quiet and leave it out.

## 4. Preview

Read the page top to bottom before showing it. Serve `site/` locally; a file opened from disk does not behave like the real thing. Start the server from the repo root and leave it running:

- Windows: `powershell -ExecutionPolicy Bypass -File tools/serve.ps1 -Root site -Port 8787`
- macOS: `python3 -m http.server 8787 --directory site --bind 127.0.0.1`

In the Claude desktop app, start the `preview-windows` or `preview-mac` launch configuration instead and open `http://localhost:8787/` in the pane beside the chat, replacing the progress board: from here to the end of the session the owner watches their own site. Codex opens the same address in its own browser.

Start it as `## Your tools` in AGENTS.md says (background, spare port, confirm the `<title>` before showing anything), then open `http://localhost:<port>/` and reload it after every edit. After each reload say in one line what changed and where to look on the page; do not make them hunt for it.

Browser mode: one screenshot at desktop width (1280px), one at phone width (about 375px). Look at both yourself before showing the owner: horizontal overflow, tiny text, a hero that does not fit on one phone screen, a missing image, a nav that wraps into two rows. Fix those first. At phone width, `document.documentElement.scrollWidth > window.innerWidth` run in the page must be false. Two screenshots is the budget, not a loop.

Narrated mode: tell the owner to open the preview address in their own browser and read back the first screen: heading, button text, anything cut off or sideways. Then ask them to make the window as narrow as it goes and read it back again; a phone cannot reach the preview. Overflow is the `review` skill's deterministic check, not the owner's eyes.

The picture a shared link shows. The card drawn in step 6 is a file in `site/images/` and stays there: `og:image` needs the full `https://` address, which does not exist until deploy, so the tag itself is `deploy`'s to write and `build` leaves it out. Say one line to the owner about it, because it is the thing they will see first: the day the site goes live they will send the link to somebody, and this is what arrives with it. If they have a real photograph of the business, that beats the card, and [images.md](images.md) says how to use one instead.

## 5. Tune, do not redesign

Show the owner and ask one question: "What's the first thing you'd change?" Apply it inside the design: wording, the accent, a photo in or out, a section deleted. Stop when they say it is good enough to go live. Layout rework waits until the site is live. An owner who has seen every design they have and wants none of them as they stand has already been offered ways 2 and 3 in section 1; take the closest one and move it towards them, and hold the design bar and the anti-patterns in `templates/README.md` while you do. A different design altogether is `build` again, after the site is live.

## Done when

`site/` has the front page, the stylesheet, the favicon, `robots.txt` and `404.html`, plus any images and any pages a rebuild kept, both widths look right, the template and accent are recorded under `## Decisions` in the brief, and the owner has said it is good enough to go live. Tick step 3 in `PROGRESS.md`, add a log line, and move to `review`.
