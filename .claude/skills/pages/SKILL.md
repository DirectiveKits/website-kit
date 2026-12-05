---
name: pages
description: 'The site needs more than the one page: "add a page", "a menu page", "a page for each service", "a gallery", "a privacy policy", "terms and conditions", "a second location", "we had a news page", "can we have an about page". Runs any time after step 5, and inside the build when an existing site is being rebuilt. Decides first whether it wants its own address at all, then adds it in the same design.'
---

# Pages

The site started as one page because one page is why it got finished. It grows from here, one page at a time, in the same design, checked the same way.

This runs after step 5 is ticked, or inside `build` whenever `discover` recorded a page beyond the front one — for a new site as well as a rebuild, which is now the ordinary case. A nav item is written the day the page behind it exists, so on a new site the front page is built without one and gains it here. Read `content/brief.md` first, all of it: the trade, the services, `## Existing website`, `## Pages` and `## Decisions`. Never ask again for anything already written there.

## 1. Does this need its own address?

The question is not how many pages. It is what this is for, who lands on it, and where they come from.

A page earns its own address when it has **its own search intent** (somebody types that thing and not the business name), **a legal reason to exist**, **direct traffic** (an address people have saved, printed or linked to), or **a job a visitor does on it and nowhere else**. A section on the home page is enough when the words belong to the story the home page is already telling.

Say which of the two you think it is and why, in two sentences, then let the owner decide. The conversation that settles it faster than any rule: **"Tell me a few things that are true of this page and not of the rest of the site."** Where they come easily, it is a page. Where they are the same sentences with one word changed, it is a section, and saying so now is cheaper than saying so after it is written. It is a conversation, not a count.

Behind that conversation the checker runs the mechanical half: two pages whose words are half the same draw a warning, which is Google's own doorway test done with a script. Record the decision under `## Decisions` in the brief, one line, with the reason.

## 2. What they usually ask for

- **About, Contact, Services, Why us.** Sections, almost always. They are the story the home page tells.
- **A menu or a price list.** A page, as HTML, so it is searchable, readable on a phone and changeable in a minute. A PDF may sit beside it as a download; it is never what the nav item points at, and the checker blocks a nav item ending in `.pdf`.
- **A gallery.** A page, with the owner's own photos, sized as the `build` skill's `images.md` says, real alt text on every one, and `loading="lazy"` on everything below the first screen and on nothing in it.
- **A page per service.** A page where that service has its own intent and its own content: its own prices, its own process, its own photographs, its own questions answered. A line in the services section otherwise. One at a time, each written properly. Never a batch spun out of one template, which is the thing Google names.
- **A page per suburb.** Read the hard rule in section 3 before answering this one.
- **A second location.** A real second premises, with its own address, hours and phone, gets a page and its own `LocalBusiness` block. That is the only case where the site carries two.
- **Privacy, terms.** Pages, and section 7 is how they are written.
- **News or a blog.** The first honest sign the generator is worth it (section 6). Unless they will really post every month, it is a link to wherever they already post.
- **A booking page, a shop, a form.** Stays where it is; the page links out. `docs/enquiries.md` is the whole answer and it is the one to give.

## 3. The one hard rule

No page is written to rank for a place the business is not at, and no page carries a block of place names. That is in `## Hard rules` in AGENTS.md because it is the one failure here an owner cannot see and cannot undo by editing: Google's spam policy names "blocks of text that list cities and regions that a web page is trying to rank for", and the price is a manual action against the whole site.

What is fine, and what to offer instead: a truthful service-area line in a sentence ("We cover the northern beaches, from Manly up to Palm Beach"), a page for a suburb they genuinely work in that carries genuinely local content (jobs done there, a local problem, travel time, a local price), and `areaServed` in the structured data, which is the right field for a business with no shopfront.

Say it as a cost, not a refusal: fifteen suburb pages with the same words is the fastest way to lose the rankings they already have, and the checker blocks the place-name block wherever it appears. Then offer the service-area line, which does the job honestly.

## 4. Adding a page

1. **Record it in the brief** under `## Pages`, before anything is built: the slug, `Purpose:` for what the page is for, `Carries:` for the kinds of thing on it, `Facts:` for every one of those things written out, and the date. The last two are not the same line said twice. `Carries:` is the promise — "a price on each of the six jobs" — and `Facts:` is what pays for it: each price, each item, each opening time, each qualification, in the owner's own words. A `Carries:` line promising numbers with no numbers under it is the one shape this step exists to stop, because the next step is writing the page and there is nothing honest to put on it; the choice then is to stall the owner or to invent, and an invented price looks exactly like a real one to everybody including you. Where `discover` collected them, they are already there. Where they are not, ask now, before a file is copied, and if the owner has to go and look them up, say so and wait: `coming: the price list` in the brief and the page built the day it arrives. A brief written before that heading existed does not have it; add it above `## Never publish` and carry on. The same for `## Pages` in `PROGRESS.md`, which goes after `## Packs`. Every fact on it traces to the brief, exactly as on the home page.
2. **Copy the design's sample second page.** The design is the `Template:` line under `## Decisions` in the brief: `templates/<design>/page/index.html` to `site/<slug>/index.html`, then fill it as that design's README says under **Second page**: the title band in place of the hero, two to four of the design's own sections after it, the same header and footer as every other page. Read that README’s **Type** table before writing a line of copy, because that is the contract the checker measures against and it is not in the **Second page** section. The `<title>`, the meta description and the Open Graph title and description are this page's own and are written fresh; no two pages may share them. Keep the head, the top bar and the footer as they are apart from the page's own nav item. A design with no `page/` folder yet is built the same way by hand: the head, header and footer copied from `site/index.html`, the hero replaced by the title band its README describes, and two to four of its own section styles after it, reusing the kit's `id`s once each.
3. **Links are relative, resolved from this page's own folder.** A page one folder down writes `../styles.css`, `../favicon.svg`, `../images/…`, `../#services` for a home-page section, `../` for home and `./` for itself. A bare `#services` on a page that has no such id is a dead link, and the checker blocks it. Every page link ends in a slash: `about/`, never `about`.
4. **The nav, on every page.** The same items in the same order everywhere, and each page's own item carries `aria-current="page"` with the design's current-page style. Five top-level items is the target, because at five the nav stays visible on a phone; the checker warns at six and harder at eight, and the footer nav carries what the header cannot. The header and footer are copied by hand into every page, so a nav item added to one and not the others is real drift; the checker compares them across pages and warns.
5. **Where the page takes over a home-page section**, leave a summary on the home page with the section's `id` still on it and a link to the new page. Not a deletion, and not the same words twice: duplicating the full text in both places is the "substantially similar pages" bullet. The `id` stays because an old `/#services` link never reaches the server, so no redirect can catch it, and the summary is what makes it still land somewhere sensible.
6. **`site/404.html`** if it is not there yet: `build` writes it from the design and it is not optional, because without it a host serves the home page at every mistyped address with a 200 and no broken link ever looks broken. Its links are root-relative (`/styles.css`, `/#services`), because a host serves it at whatever depth the missing address had.
7. **The address goes in the head and the sitemap.** Once the `Live URL` line in `PROGRESS.md` is written, every page carries its own canonical and its own `og:url` at its own address, and `site/sitemap.xml` lists every content page and nothing else: not the 404, not a verification file, no `<priority>` and no `<changefreq>`. Section 5 of `deploy` is where those are written; this is the same job for one more page.
8. **`_redirects` only when a published address has moved**, and every line ends with an explicit status code. A line without one is a 301 on Netlify and a 302 on Cloudflare Pages, which is the difference between the old address handing its standing over and keeping it. Nothing else writes to that file.
9. **Preview, check, save.** Serve `site/` and open the new address (`http://localhost:8787/<slug>/`), read it top to bottom, then `node tools/check.mjs`, which now walks every page. Fix every blocker. Then section 3 of `review` for this page: trace every fact on it back to the brief, add its rows to `content/traceable.md`, and put anything that comes out `NOT IN BRIEF` to the owner before it goes anywhere. A new page is where an invented fact is most likely to be, because it is the page written furthest from the interview that agreed it. Then the `update` loop: smallest edit, preview, check, commit, push, see it live.
10. **Tell Google it exists**, but only if step 8 has already run: Search Console, paste the new address, **Request indexing**, once. It is a nudge, not a queue jump, and the sitemap does the rest.

## 5. What to say before the first page

Say this before the first page is written, not after, because it is the thing the owner is agreeing to:

The header and the footer now live in two files instead of one, and from here every nav change is a change to every page. The checker warns when they drift apart, so a missed one is caught, but somebody still has to make it. That is fine at five pages. At six files of chrome it stops being fine, and then the generator is one session away and it can be undone.

Then the page, and the decision line in the brief.

## 6. When the generator is worth it

Any of these, and it is worth raising: a page per service beyond about five, a news page they will really keep, a chrome change that now has to be made in six files, content with a repeating shape (locations, team, case studies) where one data file and one layout would replace copy-and-paste, or the owner simply wanting it.

Propose it, say what it costs, and let the owner decide. `docs/generators.md` is the path and the whole cost, and it is the one to read before offering it; the choice is recorded as a `Build:` line under `## Decisions` in the brief and on the `Build` line of `PROGRESS.md`, and nothing anywhere selects the generator by a file existing. Never on the first page.

## 7. Privacy and terms

These are pages, and they are the one place in the kit where the agent does research on the owner's behalf rather than asking them.

Work it out once, and again only when a relevant fact changes. Read the brief for the country, the kind of business and what the site actually collects, then fetch the regulator's own guidance for that country from the **Privacy and terms** row of the docs index in `## Your tools` in AGENTS.md, and say in plain words what you found and where: whether a privacy page is required for this business, what it has to contain, and what happens if there is none. Give the owner the address you read it on, so they can look at it themselves and so whoever reviews the page can see what it was drafted from.

That row names the regulator for Australia, the UK, the EU, New Zealand, Canada and California, which is most of where this kit sells. A country not on it is found the same way and takes one extra step: the national data-protection authority's own site, reached from the government domain rather than from a summary written by a law firm or a policy-generator company, every one of which is selling something. Write the address you used into the decision line with the date, so the next session can tell what was read and when. If you cannot reach anything official, say so plainly and take section 7's safe default rather than drafting from memory; a privacy policy invented from general knowledge is the one document in this kit that is worse than no document, because it reads as advice and it has none behind it.

Then draft it from what the site really does, not from a template of what sites usually do, and write down anything you were not sure of rather than smoothing it over.

Then say the sentence the kit insists on, every time, in your own words: **this is a legal document, I am not a lawyer, and you should have it looked at before it goes live.** Terms pages work the same way, and for an informational site there is usually no general requirement for one at all; it starts to matter once the site sells, takes bookings, or makes promises about service.

The worked example the kit carries, to be checked against the regulator's page on the day and not quoted from here as current:

- **Australia.** The OAIC says a small business, meaning annual turnover of A$3 million or less, is mostly outside the Privacy Act. But regardless of turnover the Act covers a **health service provider of any kind**, which is the trap for this audience and catches physiotherapists, dentists, psychologists and gyms that keep health records; it also covers a business trading in personal information, a contractor under a Commonwealth contract, an operator of a residential tenancy database and several more the OAIC lists. Where it applies, the policy has to say what kinds of personal information are collected and held, how, why, how somebody sees and corrects theirs, how to complain, and whether anything goes overseas.
- **Everywhere else.** Other countries are their own answer and some are stricter; the EU has no turnover threshold at all. Where you cannot find the local rule, say so plainly and take a privacy page as the safe default, because the site collects a phone number and an email through its contact route whatever the law says.

Do not tell the owner they are exempt. State the threshold, state the exceptions, say which you think this is, and let them decide, as with everything else. If a form is added later, `docs/enquiries.md` says what that changes, and the page needs another look.

## 8. Taking a page away

Delete the file and let the address return 404. Google treats 404 and 410 the same, so nothing is gained by trying for the second one, and a static site on either host cannot easily serve it anyway.

Add a `_redirects` line with an explicit `301` only when the content genuinely moved somewhere a visitor would want. Do not redirect everything to the home page: a visitor who clicked a deep link and lands on the home page has been told nothing, and Google reads it as a soft 404.

Take it out of the sitemap and out of the nav on every page in the same commit as the deletion, then run the checker, which will tell you if a link anywhere still points at it.

## Done when

The page is at its own address in the same design, the nav on every page carries it with `aria-current` on its own, the brief records it under `## Pages` and the reasoning under `## Decisions`, `node tools/check.mjs` says `SITE READY`, and the owner has seen it live. Add a line under `## Pages` in `PROGRESS.md` with the slug and the date, and a log line.
