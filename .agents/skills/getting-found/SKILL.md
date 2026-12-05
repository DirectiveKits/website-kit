---
name: getting-found
description: "Step 8, after the site is live and any month after: submit the sitemap to Google and Bing, claim the free Google Business Profile, run the agent readiness scan, and fix what is worth fixing. Fires on 'why am I not on Google', 'get me found', 'search', 'SEO', or when the owner asks what to do next now the site is up."
---

# Getting found

The site is live and nobody knows it is there. This step is the small, honest set of things that actually help, done once and then repeated whenever the owner wants. You are the co-pilot again: the owner types every password and clicks every Verify and Submit; you read the screen and say what is next.

It runs any time after step 5. It runs best once the web address is settled, because every address given to Google here is one that has to be given again if the address changes. If the owner already knows they want their own domain, say so in one sentence and offer to do step 7 first. If they do not, go ahead now on the `pages.dev` address; moving later is ten minutes, not a repeat of everything.

Browser mode: you open each page and read it. Narrated mode: the owner opens the same address in their own browser, you read them one step, and you ask what the screen shows before the next one. See Your tools in AGENTS.md.

## 1. Say what this is, before doing any of it

Owners arrive at this step with an expectation shaped by people who sell search for a living. Set it straight in four or five sentences, in their words, and do not soften it:

- A site this size can rank for their **business name**, and for **what they do plus where they are**, said the way a customer would say it. "Emergency plumber Chatswood" is reachable. "Plumber Sydney" is not, and neither is anything a competitor with forty pages and ten years is already winning.
- For a local trade, the **Google Business Profile is worth more than the website**, probably for the first year. It is the box with the map, the phone button and the reviews, and it is free. If they do one thing on this page, it is that one.
- **Search takes weeks, not days.** Nothing here makes the phone ring this afternoon. Submitting the sitemap tells Google the page exists; it does not decide where it ranks.
- **Nobody here is buying ads or paying for links.** If they want that, it is a real thing to spend money on and it is outside the kit; say so and move on.

Then say what this step actually does: tell Google and Bing the page exists, claim the free listing that local search runs on, and measure how the page reads to an automated visitor. Four jobs, about half an hour, and then a loop they can run any month.

## 2. Check what deploy already wrote

Fast, and it matters, because everything below submits these:

- `site/sitemap.xml` exists, and it lists every page on the site and nothing else, each one a full address on the `Live URL` line's origin ending in a slash. Not `404.html`, and not a verification file.
- `site/robots.txt` ends with a `Sitemap:` line pointing at that `sitemap.xml`.
- Every page has a `<link rel="canonical">` at **its own** live address, matching its `og:url`, and the front page has a `<script type="application/ld+json">` block whose `url` matches.

If the site went live before this skill existed, or the domain changed and the domain step missed one, write them now as section 5 of the `deploy` skill describes, run `node tools/check.mjs`, commit and push, and wait for Cloudflare to publish before carrying on. Everything below reads the live page, so a change that has not published yet will look like a failure that is not one.

## 3. Google Search Console

`https://search.google.com/search-console`. The owner signs in with the Google account they want this on, which for most people is the one their business email is on. Say that choice out loud before they click, because moving it later is a nuisance.

1. **Add property**. Two kinds are offered. **URL prefix** is the one: it takes the full address including `https://`, and it is the only one that works on a `pages.dev` address. The **Domain** kind needs a DNS record and only suits a domain of their own, and even then the prefix kind is enough for one page.
2. **Verify.** Several methods are listed. Take **HTML tag**: Google shows a line that looks like `<meta name="google-site-verification" content="…">`. Read the `content` value back, add the tag to the head of `site/index.html`, run `node tools/check.mjs`, commit "Verify with Google", and push. Then tell the owner Cloudflare is publishing, wait a minute, confirm the tag is on the live page, and only then have them click **Verify**. Verifying before it has published is the commonest failure here and it costs a confused five minutes.
   - Clicking Verify too early is not damage. Wait and click it again.
   - If the tag method is unavailable or keeps failing, the **HTML file** method works the same way: download the file Google offers, put it in `site/` exactly as named, push, wait, verify. It is one more file in the published folder and it stays there.
   - Tell the owner the tag has to stay. It is one line in the head, it shows nothing to a visitor, and deleting it un-verifies them.
3. **Submit the sitemap.** Left menu, **Sitemaps**, type `sitemap.xml`, **Submit**. "Couldn't fetch" straight after submitting is normal and usually resolves within a day; check it again next session rather than fixing anything.
4. **Ask for the page to be looked at.** Paste the live address into the search box at the top, wait for the result, and click **Request indexing**. It is a nudge, not a queue jump. Do the same once for each other page on the site, its own full address each time, and once for each new page the day it goes live; the sitemap does the rest and nothing here needs repeating.

Say in one sentence what they now have: an email from Google if anything on their site breaks, and a page that shows what people typed to find them. That second thing is the only honest source of search data they will have, and it is free.

If the `Analytics:` line in `PROGRESS.md` says analytics are on, say how the two fit together, once, because owners conflate them and then wonder why the numbers disagree: Search Console is **what people typed before they arrived**, and only for Google; the visitor count is **what happened once they did**, from wherever they came. Neither is the number that matters, which is whether the phone rang. If the line says declined, or says nothing, do not raise analytics here at all — `deploy` section 7 asked, and asking again is how a free extra turns into a nag.

## 4. Bing Webmaster Tools

`https://www.bing.com/webmasters`. Smaller than Google and worth ten minutes, because Bing also feeds Copilot and DuckDuckGo, and because the import is one click.

1. Sign in, then **Import your sites from Google Search Console** and authorise it. Everything comes across verified, sitemap included, and this step is finished.
2. If the import is not offered or the owner would rather not connect the two accounts, **Add site** manually, verify by the HTML meta tag exactly as in section 3, then **Sitemaps**, **Submit sitemap**, the full `https://…/sitemap.xml` address.

## 5. The Google Business Profile

This is the one that earns its half hour. It is free, it is separate from the website, and for a plumber, a cafe, a salon or a clinic it is what local search actually shows.

`https://business.google.com`, same Google account as section 3. The owner does all of this; you read the screen and keep them straight.

- **They may already have one.** Google creates listings from other sources, so search their business name and town first. An existing listing is claimed, not created: look for **Claim this business** or **Own this business?**.
- **Category** is the single most important field and the hardest to change later. One primary category that matches what they actually do, in Google's own words, plus a few secondary ones. Take it from the brief's services.
- **Address, or service area.** If they work out of a house, they choose "I deliver goods and services to my customers" and set a service area instead of showing an address. Say this plainly and check it against `## Never publish` in the brief before they type anything: the home address on a Google listing is public on a map, and this is the one screen in the whole kit where it can happen by accident.
- **The website field** is their live address from `PROGRESS.md`. Same for the phone number, in the same form as the site.
- **Verification** is by video call, phone, email or postcard, and Google decides which is offered. A postcard takes a week or two. Nothing else waits on it.
- **Photos.** The listing wants them and the same rule holds as everywhere else in this kit: the owner's own pictures of their own work, never anything generated or stock presented as theirs.
- **Reviews.** Say the one true thing and stop: asking a happy customer to leave a review on that listing is the highest-value thing they can do for local search, and it is the thing they will not do unless somebody tells them to. Never write a review, never suggest offering anything in exchange for one.

## 6. How the page reads to an automated visitor

More and more of the traffic that matters is an assistant reading the page on somebody's behalf rather than a person scrolling it. There is a free scan for that and it takes a minute:

```
npx --yes is-agentic@1.0.1 <domain>
```

The domain is their live address without the `https://`. Add `--json` if you want to read the numbers rather than the layout. It is free, it needs no account, and it runs against the live site, so the site has to be published first.

The version is written out on purpose, and it stays written out. Everything else this kit runs is pinned — `html-validate@11`, the Playwright version in `package.json`, the Astro version in `tools/generator/pin.json` — and `npx is-agentic` with no version runs whatever was published that morning, on the owner's laptop, without either of you reading it first. Pinned, the scan an owner gets next March is the one that was read before it went in the kit. If a newer version is wanted, that is a kit update and it comes with the rest of them.

Say what it is before you run it, in one sentence, because it is the first thing in the whole kit that is somebody else's tool: a free scan from `is-agentic.com`, published on npm by Vercel Labs, run on their public address and reading only what any visitor can see. Two things to be accurate about rather than reassuring. "Installs nothing" is not quite true: `npx` downloads the command into npm's own cache and runs it from there, so nothing is added to their folder and nothing reaches `site/`, but that copy does sit in the cache afterwards. And the command is a small client, not the scanner: it asks `is-agentic.com` to look at the address and prints what comes back, so the pin fixes the program on their laptop and not the scoring behind it, which is one more reason to read the report and judge it rather than treat the number as a fact. If they would rather not, skip it; nothing below depends on it.

Read the report back to the owner in plain words, and read it the way a human would: **the two or three things worth doing, and everything else ignored.** Do not read the checklist out. Do not report the score as a number to be improved; it is a reading, not a target.

Judge each recommendation for yourself against the page and this kit:

- Anything about the page saying clearly what the business does, where, and how to contact it is worth acting on, and is usually a one-line copy change in `update`.
- Anything about structured data is worth checking against the block deploy wrote, and is worth adding only where the brief already holds the fact. Never invent a fact to satisfy a scanner.
- Anything asking for **more pages** goes to the `pages` skill, and the honest answer is not a count: it is whether the page it wants has its own search intent, its own reason to exist and something true to say that the rest of the site does not. Where it does, add it, properly, one at a time. Where it does not, say so, because pages made to satisfy a scanner are the pages Google's doorway rule is about. An API, a feed or a JavaScript framework is a different question again: say what it would cost rather than dismissing it, per the hard rules in AGENTS.md.
- Anything that cannot be checked against something true goes nowhere.

Then do the ones worth doing through `update`, so they are previewed, checked and published the same way as everything else. No edit here bypasses the checker.

## 7. Record it

Under `## Decisions` in `content/brief.md`, one line:

```
Getting found: Search Console verified <date>, method <tag/file>; Bing <imported/added>
<date>; Google Business Profile <claimed and verified / awaiting postcard / declined>
```

A log line in `PROGRESS.md` too, naming the date and which of the four are done. Tick step 8 only when sections 3, 4 and 5 have each been done or deliberately declined; "awaiting verification" still counts as done, because the waiting is Google's.

## 8. The search half of the loop, any month after

This is not a step that finishes, and it is not the whole of what wants doing every few months either. The general check-in — closures, prices, services that have moved, photographs, the domain renewal, the visitor count — is the `refresh` skill, which is where "how are we doing" lands and which calls this section when the question is specifically about Google. Run the three below on their own when the owner asks about search, and as part of `refresh` otherwise; either way, keep it to twenty minutes.

1. **What changed.** Read `PROGRESS.md`, including `## Pages`, and the recent commits. New services, new hours, a new phone number, a domain: anything that changed on the site needs to match the Business Profile, and the profile is the one people forget. A closure over Christmas or Easter belongs on the listing as well as on the page, under its own special-hours setting, and for a local business that listing is seen more often than the site is. A page added since last time needs three small things: it is in `sitemap.xml`, it is linked from at least one other page, and it has been through **Request indexing** once. The checker catches the first two; the third is a minute in Search Console.
2. **What Google says.** Search Console, **Performance**: what people actually typed, and whether the page is being shown at all. **Pages**: whether it is indexed. Read back two or three real search terms rather than a summary; the owner recognises their own customers' words and will often say "that is not what we call it", which is a copy change worth making.
3. **What the scan says now.** `npx --yes is-agentic@1.0.1 <domain>` again, at the same pinned version, and the same judgment as section 6.
4. **Fix one or two things.** Through `update`, in the owner's words, checked and pushed like anything else. One good change a month beats a list nobody does.
5. **Say what you did not do, and why.** If the answer this month is "nothing needs changing", that is a real answer and worth saying out loud. Busywork on a page that is working is how a site gets worse.

Two honest notes for that conversation, whenever they come up. A page that is not showing up after a month is usually a page whose words do not match what customers search for, not a page with a technical fault. And a business with no Google Business Profile and no reviews will not out-rank one that has both, whatever is done to the website.

## Done when

The sitemap is submitted to Google and to Bing, the Business Profile is claimed or deliberately declined, the scan has been run and read back, anything worth fixing has gone through `update` and is live, and the brief and `PROGRESS.md` record what was done. Tell the owner in three or four lines what exists now, what to expect and when, and that saying "how are we doing on Google" any month runs the loop again. "How are we doing" without the last two words is the wider check-in in `refresh`, which covers this and everything else that goes out of date; mention it in the same breath so they only have to remember one sentence.
