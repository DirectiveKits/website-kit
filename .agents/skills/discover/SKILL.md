---
name: discover
description: "Step 2: interview the owner about their business and write content/brief.md. Fires when step 1 is ticked and step 2 is not, or when the owner wants to change what the site says about the business before it is built."
---

# Discover

Fill `content/brief.md` by interview. The brief is the single source of truth for everything the site will say. Nothing goes on the page later that is not in here.

## First: do they already have a website?

Ask this before any other question: "Do you already have a website, even an old one you never look at? What's the address?" Three answers:

- **No site.** Say it back, and go to `## How to interview`. Nothing else in this section applies.
- **A site they want replaced.** This is the short road. Read it, draft the brief from it, then confirm rather than ask. The rest of this section is how.
- **Something that is not a website but is where they live online** — a Facebook page, a listing on a trade directory, a booking page, an Instagram account. Read it the same way if you can reach it, but say plainly that it stays where it is: the new page links to it, it is not being replaced.

Whatever the answer, fill in the `## Existing website` heading in `content/brief.md`, which sits above `## Pages` and `## Never publish`: the address on its own line, or `none`. Everything else in this section goes under it too.

### Read it, then draft the brief from it

Browser mode: open the address. Use the desktop app's browser pane if you have one, otherwise fetch the page. Read the home page in full, then any page named in the top bar. Narrated mode: ask the owner to open it and read or paste you the wording, home page and contact details first, the other pages only if they want them carried over.

Then write what you found into `content/brief.md` as the first draft, under the headings it belongs to: what they do and the words they use for it, services, hours, phone, email, service area, how they describe themselves in the About, the proof already published (reviews, years in business, licences, memberships), and what photos are on the site. Their wording, tightened, not yours. Put `(from your old site, check)` beside anything you are unsure of.

Now interview to **confirm**, not to collect. Read each heading back as it stands and ask what has changed: "Your site says blocked drains, hot water and gas fitting, and open 7 to 5 weekdays. Still right?" It is a much shorter conversation than starting from nothing, and it is the whole reason to ask for the address. Headings the old site says nothing about are interviewed normally, from the order in `## How to interview`.

A thin old site makes a thin brief if you let it. Where a heading's draft is one borrowed sentence — an About that never says who runs the business, a services page of six names with nothing under them — ask the ordinary question anyway. Confirming is faster than asking, but only where there is something to confirm.

A site you cannot reach — a dead domain, a login wall, a page that turns out to be a directory listing with no detail — is not a problem. Say so in one sentence and interview from nothing.

### Keep and drop

Under `## Existing website`, record two short lists in the owner's words:

- **Keep**: the wording, claims, photos and links that carry over. Ask directly, because it is not obvious to you: "Anything on there you'd be annoyed to lose?"
- **Drop**: what they have outgrown. Old prices, a service they stopped offering, a partner who left, a page they were embarrassed by. An old site is usually the fastest way to find out what the owner now wants gone, so ask.

Photos on their own site are their own photos: they can save them off it and put them in `content/assets/` like any other. Anything on there that came from somewhere else (a stock photo the old builder used, a manufacturer's product shot) does not come across.

### If the old site has more than one page: the address inventory

A site that is being replaced keeps the pages it needs. Replacing five indexed addresses with one drops addresses customers have saved and Google has ranked, and no redirect brings back a menu that no longer exists. So before anything is built, the two of you go through every address the old site publishes and decide what happens to each one. It takes ten minutes and it is the difference between a rebuild and a loss.

Find every published address you can:

- The top bar and the footer on the home page, then the nav on each page you reach.
- `<address>/sitemap.xml`, and the `Sitemap:` line at the end of `<address>/robots.txt` if there is one.
- Search Console, if they already have it: **Pages**, then **Indexed**, which is the only list that shows what Google actually knows about. The owner opens it and reads it out or exports it; it is their account.
- Ask them directly: "Is there an address you give people, or one that is printed on something?" A booking page or a price list often lives at an address nobody links to.

Then mark each address with them, one of three:

- **Keep as a page.** It has its own search intent, a legal reason to exist, traffic straight to it, or a job a visitor does there and nowhere else. It will be built as a page in the new design, at the same address where that address still makes sense.
- **Fold into a section.** Its words belong in the story the new front page tells. About, Contact, Why us and a thin page per service are nearly always this.
- **Drop.** A service they stopped offering, a partner who left, a news page last touched in 2019. Gone, and no redirect, because there is nowhere honest to send anyone.

Record it under `## Existing website` as a table, the addresses in the owner's words:

```
| Old address | What happens | Where it goes |
|---|---|---|
| /services/hot-water/ | keep as a page | /hot-water/ |
| /about/ | fold into a section | /#about, 301 |
| /news/ | drop | nothing replaces it, let it 404 |
```

What that means later, so nobody has to remember it: the **keep** pages exist on the day the domain moves, built one at a time by the `pages` skill inside the build. Every **fold** gets a line in `site/_redirects` with an explicit `301` to where its content actually went, fragment and all. Every **drop** is left to return 404, which is the honest answer and the one Google handles best. Nothing is redirected to the home page wholesale: a visitor who clicked a link about the menu and lands on the front page has been told nothing.

Say the sequence out loud, because it is the reassuring part: the new site goes live on its free `pages.dev` address first, with the agreed set of pages on it, and their current site keeps earning the whole time. The domain moves only when they have looked at the whole set and said yes. `deploy` does the move and `getting-found` does the Search Console side after it.

Two things worth catching here. If one of the keep pages is a **second real premises**, with its own address, hours and phone, write the words "second premises" into that row, because the build gives it its own structured-data block and the checker looks for exactly that. And anything with its own address that is not really part of the site, a booking page, an online shop, an enquiry form on another service, stays exactly where it is and the new site links to it.

If they want fewer pages than the inventory says, that is their call and usually the right one. If they want more, `pages` is where that happens after launch, and section 1 of it is the conversation about whether each one earns its address.

## Then: the one thing

Before any facts, settle what the website is for. This is the decision the owner is least likely to make on their own and the one everything else hangs off, so it goes here rather than arriving as heading nine of twelve.

Ask it as a decision, not as a field:

> When someone lands on this page and you have done everything right, what do they do? Not a list. The one thing.

Then push once, because the first answer is usually a list wearing a disguise:

- If they name two or three, say so plainly and make them choose: "Call, email and the booking page are all fine things to have. One of them gets the big button at the top and the big button at the bottom. Which one earns the phone call you actually want?"
- If they name something the page cannot do, say what it can. A form, a booking, a payment: `docs/enquiries.md` is the answer, and the primary action becomes the link out to whatever service they choose.
- If they name something they cannot service, say so now. A phone number they never answer, an inbox nobody reads, a booking calendar nobody keeps up: this is the moment to find that out, not in week two when the enquiries stop. "Who answers that, and how quickly?" is a fair question and they will not mind it.

Then name what happens to the others, because that is the half owners never think about. The others do not disappear: they become a line in the footer, a smaller link beside the main button, a sentence in the contact section. Say which, for each one.

Write both under `## Decisions` in the brief, as two lines:

```
Primary action: ring the office on 02 9000 0000, because that is how every job
they have ever won has started
Other ways to reach us: email in the footer, the booking page linked from the
services section
```

Fill `## Primary action` in the brief with the label and the link or number, as it always was. The `## Decisions` line is the reasoning, and it is what stops the next session, the next pack and the review step quietly promoting something else to the top of the page.

If they genuinely cannot decide, do not leave it open: take the one their customers already use, say that is what you have taken and why, and tell them it is one update to change. A page with four equal buttons is a page with none.

## How to interview

- One question at a time, in the order the brief's headings appear. Write each answer into the brief as soon as it is agreed; the owner watches the file fill up. Where a heading already carries a draft from their old site, read the draft back and ask what has changed instead of asking the question cold.
- The business name, once agreed, goes into the `Business` line of `PROGRESS.md` as well as the brief, so the next session greets them by name.
- Reflect answers back in their own words, tightened. "So: 'Same-day emergency plumbing across the northern suburbs, no call-out fee.' Shall I use that?"
- **Mark anything you filled in yourself, every time.** You will infer things, and some of it will be useful: a sixth service that obviously sits beside the other five, a Saturday morning that every business like this one works, a sentence that rounds out an About they gave you two words for. Writing it in is fine. Writing it in without saying so is not, because a fact the owner gave you and a fact you supplied are identical on the page and identical in the brief, and the difference between them is the whole of what the site is worth. So put `(assumed)` at the end of the line, with no exception for the ones you are confident about — confidence is what the failure looks like from the inside. It is the same marker as the `(from your old site, check)` above, for the same reason. It comes off the moment the owner confirms the line, and taking it off is a one-word edit. `review` reads these markers back off the page later, so an assumption that survives to the site is asked about again rather than published as theirs.
- When they stall, offer two or three concrete examples from their trade and let them pick or adapt. They are experts in their business, not in writing about it.
- Skipping is allowed. Write `_skipped_` under the heading and move on; the build skill leaves that section out.
- Contact: hours on a line of their own, never inside the phone line. "None, on purpose" is a real answer for hours or a phone number; record it as written.
- If "Who it's for" and "The problem" draw the same answer, take it once and write it under both. If "How it works" does not fit the business (a cafe, say), offer to skip it or reframe it as what happens when a customer walks in or orders.
- Proof needs permission. For every testimonial, ask "Are you happy for their name and words to be public?" and record the answer beside it. A review already published on their own site still gets asked: it is going somewhere new.
- Ask the exclusions question explicitly: "Is there anything that must NOT appear on the website?" Home address, a personal mobile, prices, competitor comments. Under **Never publish**, record the *kind* of thing ("home address"), never the value itself, so the brief holds nothing sensitive. When a kind collides with something already meant to appear (their own surname in About, the business phone line), ask which wins and record the exception beside the kind ("surnames, except the owner's own in About"). If they cannot decide there and then, write "asked for, not yet decided" beside the kind and settle it under `## Decisions` before the page goes live.
- Then write the real values down, once, in `content/never-publish.local.md`. See `## The never-publish file` below. Do it in this session while they are still in front of you; six months from now nobody remembers what the mobile number was, and the check that depends on it quietly passes forever.
- An old site makes this question more important, not less: the home address, the mobile they stopped giving out, the old price list and a former partner's name are usually still sitting on it. Ask it the same way, and say plainly that nothing on the old site carries over unless it is in this brief.
- Assets: ask for the logo and photos, confirm they are in `content/assets/`, and list what you find with `ls`. Anything over 4 MB and SVG logos are fine; build handles them. HEIC is fine on a Mac; on Windows the build step will ask for the photo again as a JPEG, so if you can see `.HEIC` files now, say so now. Photos "on my phone" or "coming later" are normal: record the promised file names under **Brand** as `coming: hero-shopfront.jpg`, say the site will be built with its photo slots empty, which the designs are made for, and the photos added as an update, and move on. The same note covers links: a primary action or contact link they will send later ("my booking page", the online form) is recorded `coming: link` beside the item.
- Leave the final `## Decisions` heading alone. Build, deploy and domain write to it as those choices are made, and later packs read it so the owner is never asked the same thing twice.

## Last: anything that needs a page of its own

The site is one page unless there is a reason for a second, and one page is a large part of why it gets finished. But the reason usually turns up in this interview, not after it: the prices they want on display, the menu, the gallery, the one service that is really a different business. The cheapest minute in the whole project to collect what goes on that page is while the owner is still sitting here answering questions.

Ask it once, after the facts are in:

> Is there anything a customer would go looking for on its own, a price list, a menu, a gallery, one of your services? Everything else goes on the one page.

A page earns its own address when somebody searches for that thing rather than for the business name, when there is a legal reason for it, when people already have the address written down, or when there is a job a visitor does there and nowhere else. Section 1 of the `pages` skill is the long version of that conversation and it is the right one after launch; here it is two sentences and the owner's answer. "Nothing" and "not yet" are the common answers and the right ones, and that is the end of the section.

**If they name one, collect what goes on it now, in the same interview.** This is the step the kit got wrong before it was written down. A brief that says the services page "carries a price for each one" and holds no price anywhere leaves the build two ways out, and both are bad: stop and ask, weeks later, with none of this conversation left; or write six plausible numbers, which nobody would ever notice, because a made-up price looks exactly like a real one. Nothing on the page may be invented, so the numbers have to come from the owner, and now is when they are easiest to get.

Two or three questions per page and no more:

- What is on it that is not on the front page, in their words.
- Then the facts themselves, one at a time, written down as they say them: **every price, if it is a price list. Every item and what it costs, if it is a menu. Each service's own detail, if it is a page per service.** Read the list back when it is done.
- And what the facts do not cover, which is the half owners forget and the half customers ring about: the call-out fee, what is included, the exclusion, the "from" in "from $95".

Write it under `## Pages` in the brief, one block per page, and the last two lines are the point of the whole section:

```
### /services/
Purpose: the prices are why people ring, and why the ones who don't, don't.
Carries: the six jobs, a price on each, and what the price does not cover.
Facts:
- Puncture or tube, $120, done at the door
- Gears and brakes service, $160, booked in, a part may have to come in
- E-bike check, $190; battery faults go back to the dealer, not us
- Call-out included within 10km of Brunswick, $25 beyond that
Added: 2026-09-13
```

`Carries:` is the promise and `Facts:` is what pays for it. Never write a `Carries:` line that names a kind of fact with no facts under it. A page whose entire purpose is numbers, recorded in a brief with no numbers in it, cannot be built by anyone honest.

If the numbers are not to hand, and often they are not, the price list is in a drawer and the menu changes on Friday, that is normal and it is not a reason to hold the interview up. Record it the way a photo still on their phone is recorded, `coming: the price list`, and say plainly what it means: the front page goes ahead now, the page with the numbers on it is built the day the numbers arrive, and nothing is made up in between.

Two extra pages is as far as this goes in one sitting. Past that, the rest wait for the `pages` skill after the site is live, which is what that skill is for. A fifteen-minute interview that becomes an hour is one of the ways a site does not get built.

Leave `## Pages` in `PROGRESS.md` alone here. That list is pages that exist; these are pages that have been agreed, and the brief is where an agreement lives until somebody has built it.

## The never-publish file

The brief records kinds, not values, and that is right: it is committed to GitHub, and a file that lists the owner's home address is exactly the file not to put there. But a kind cannot be checked. "Home address" tells the checker nothing; `12 Marsden Street, Parramatta` tells it everything.

So the values live in their own file, `content/never-publish.local.md`, which is in `.gitignore` and never leaves their laptop. Write it as soon as the exclusions question is answered, one markdown list item per value:

```
# Never publish

Real values, for the checker. This file is in .gitignore: it stays on this
laptop, it is never committed and it never goes to GitHub.

- 12 Marsden Street Parramatta NSW 2150
- 0412 345 678
- Whitfield
```

One value per line, written the way it would appear if it slipped onto the page. A phone number goes in with the spacing the owner uses; the checker also looks for it with the spaces and brackets taken out, so one line covers both. Where an exception was agreed ("surnames, except the owner's own in About"), leave the exception out of the file and put only the value that must never appear, or the check will fire on the page working exactly as intended.

Tell the owner what you are doing and why, in a sentence: this one file holds the real details so the kit can check for them every time the site changes, and it is the only file in the project that stays off GitHub. Every session from now on, `review` reads it and greps the whole folder for every value. Without it that check reports as not run forever, which is worse than a red line, because it looks like a pass.

If they would rather not write the values down at all, that is their call: say what it costs, which is that the check stops after today, and record the decision under `## Decisions` in the brief.

## Before they say yes

Reading a whole brief back gets a yes whatever is in it. It is a lot of words, the owner is tired by then, and what they are agreeing to is the shape of it rather than any particular line. So read it back in two parts.

First the facts, briskly, heading by heading: this is the pass that catches a wrong phone number and a service you have written down twice.

Then, separately and slowly, the lines nobody has confirmed: every line still marked `(assumed)`, every `(from your old site, check)`, every `coming:`. Name them one at a time and make it a question about those lines only.

> Three things in here you didn't actually tell me, I filled them in. That you do cargo bikes. That Saturday is 8 to 12. That there's ten years between the two of you. Any of those wrong?

That is a question people answer. "Is this brief right?" is not. Everything confirmed loses its marker there and then; everything wrong comes out of the brief before anything is built from it. Anything they are not sure about keeps the marker and stays, and `review` will ask again before it goes live. A service nobody offers is caught in this minute, or it is caught by a customer.

## Done when

Every heading in `content/brief.md` has content or `_skipped_`, `## Existing website` holds the address or `none` (and, where there was a site, **Keep** and **Drop**, and the address inventory table where it had more than one page), `## Decisions` holds the `Primary action:` and `Other ways to reach us:` lines, `## Pages` holds a block with a `Facts:` list for every page beyond the front one that has been agreed (or `coming:` where the facts are still to come), **Never publish** has been asked and `content/never-publish.local.md` written (or the owner's refusal recorded), every line still marked `(assumed)` has been put to the owner one at a time, and you have read the whole brief back and the owner has said yes. Tick step 2 in `PROGRESS.md`, add a log line, and move to `build`.
