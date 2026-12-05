---
name: refresh
description: "Step 9, any month after the site is live: read the site against the business as it is now and say what is worth doing, including nothing. Covers holiday and seasonal hours, the visitor numbers in plain words, prices and services that have moved, photos that no longer match, the domain's renewal date and links that have gone dead. Fires on 'how are we doing', 'is anyone visiting', 'what should I update', 'anything need doing', 'we're closed over Christmas', or when the Last refresh line in PROGRESS.md is months old."
---

# Refresh

The site is live and the business has carried on without it. This step is the check-in: read the site against the business as it is today, and tell the owner the two or three things worth doing.

Most months there is nothing. That is the answer this step exists to be able to give. An owner who is told "nothing needs doing, here is what changed" twice will believe you the third time, when something does; an owner handed a list of five improvements every month stops opening the folder, and a site nobody opens goes stale exactly as fast as one built anywhere else. So the discipline here is subtraction. You are looking for the thing that is now **wrong**, not the thing that could be **better**.

It runs any time after step 5, as often or as rarely as the owner likes. It is also the right step when they come back for one specific reason — Christmas hours, a price rise, a service they have dropped — because those arrive one at a time and the rest of the check costs five minutes on top.

## 1. Read first, ask second

Before you say anything, and without troubling the owner:

- `PROGRESS.md`: the `Live URL`, `Host`, `Analytics` and `Last refresh` lines, `## Pages`, and the `## Log`.
- `content/brief.md`: all of it, and especially `## Contact` for the hours, `## Services`, `## Closures` and `## Decisions`.
- `git log --oneline -20` and `git log -1 --format=%cs`: what has changed on the site and when it last changed.
- The live page itself, at the `Live URL`. Not the local copy: what is actually published is what customers see, and the two can differ if a push never landed.

**A site built before this step existed will have neither an `Analytics` nor a `Last refresh` line**, because `PROGRESS.md` is the owner's file and a kit update never rewrites it. That is not a problem to report and not a reason to say anything to them: add both lines under `Project:`, `Analytics: _not yet_` and `Last refresh: _not yet_`, add step 9 to the list at the bottom, and carry on. Treat a missing `Last refresh` as "never", and a missing `Analytics` as a question nobody has been asked yet, which section 3 handles.

From that you already know the date of the last check, the date of the last change, and what the site currently says. Open with one sentence of that, in their words — "last change was the June prices, four months ago, and the site has been up eleven months" — and then go through what follows. Do not read the list below out to them. It is your checklist, not their agenda.

## 2. The calendar, first and every time

This is the top of the list because it is the failure customers actually notice. A cafe that is shut for two weeks in January with "Open 7 days" on the site, a clinic whose Easter closure nobody wrote down, a trade that does not work between Christmas and the second week of January: the customer drives over, or rings and rings, and the site was the thing that told them to. It is worse than an out-of-date price, because the customer has been actively misled and has wasted their afternoon.

Read `## Closures` in the brief.

**If it is empty, fill it now.** This is the one question worth asking on a first refresh, and it takes a minute:

> Are there times of year you close, or change your hours? Christmas and New Year, Easter, a winter break, school holidays, a quiet month?

Write what they say under `## Closures` in the brief, with dates or the rule that produces them ("closed from Christmas Eve to the first Monday in January", "half days through July"). "None, we are open the same all year" is a real and common answer and it gets written down too, because next year you want to know that somebody was asked.

**If it is filled, do the arithmetic.** Compare today's date with what is written. If a closure is within about six weeks, raise it now, in one sentence, with the dates from last year as the suggestion rather than a question from scratch: "Christmas is five weeks off; last year you shut from the 24th to the 2nd. Same again?" Six weeks is early enough that a customer booking ahead sees it and late enough that the owner knows their own plans.

Then say how it should go on the page, and prefer the smaller version:

- A short line near the hours — "Closed 24 December to 2 January" — is usually the whole job. It goes on every page that carries the hours, which is normally all of them, because the hours are in the footer.
- Where the closure is the whole story for a week, a line at the top of the front page says it louder. Take it down afterwards; that is the part that gets forgotten, so put the date it comes down in the `## Log` line and in the calendar reminder in section 8.
- The Google Business Profile has its own special-hours setting, and for a local business it is seen more than the website is. A closure written on the site and not on the listing is half a job. This is a `getting-found` job and the owner does the clicking; say so and offer to walk it.

An owner who says "we'll sort that out in December" is answering correctly. Write the date in the reminder and move on.

## 3. What the numbers say, if there are numbers

Three cases, and the `Analytics` line in `PROGRESS.md` says which.

**On.** Open the dashboard and read them back, as below. `docs/analytics.md` has what the numbers are, where they live and what they cannot tell anybody.

**Declined.** Skip this section entirely and never re-open it. They were asked, they said no, and it was written down precisely so that nobody would ask again. A site with no visitor count is not a worse site.

**Nothing on the line, and nothing under `## Decisions` either.** Then they have never been asked — which is the case for every site built before this step existed. Offer once, at the end of the check-in rather than the start, in two sentences: it is free on the host they are already on, it sets no cookie so the site still needs no banner, and it counts arrivals rather than people. Then `deploy` section 7 is the procedure, and a no goes on the line the same way a yes does.

Read them back the way a person would, not the way a dashboard does. Three or four sentences, whole numbers, no percentages, no month-on-month arrows:

> About sixty people landed on the site last month, up from forty. Most came from Google, a handful from the Facebook post in October. Nearly everyone was on a phone. The busiest day was the Tuesday after you put the prices up.

Four honest things to hold on to while you do it, because the temptation to make this more than it is will be strong on both sides:

- **The numbers are small and small numbers are noisy.** Forty to sixty is not growth, it is a normal month. Do not describe a change under about a third as a change, and do not draw a line through three months and call it a trend.
- **It cannot tell you who, and it is not trying to.** There are no cookies, nobody is followed between sites, and a person who comes back next week is counted again. So there is no such thing here as a returning customer, and if the owner asks whether a particular person visited, the answer is that this tool was built specifically not to be able to say.
- **It cannot tell you whether the phone rang**, which is the only number that actually matters to them. The owner is the only source for that, and asking is worth more than anything on the screen: "has anyone said they found you online?" A single "the bloke on Tuesday said he got the number off the website" is better evidence than the whole dashboard.
- **Nothing here is a target.** Visits are a reading, like a thermometer. No change on the site should be made to move this number, and a month where it fell for no reason is a month where it fell for no reason.

Where the numbers do say something, it is almost always one of three things, and each has an obvious next move: nearly everyone is on a phone, so the phone layout is the one that matters and it is worth opening the live site on theirs; a page nobody reaches is either not linked from anywhere or not wanted, which is a question for `pages`; a referrer they did not expect — a directory, a local Facebook group, a supplier's site — is a place worth being, and worth them knowing about.

## 4. The things only the owner knows

The site says what it said the day it was written. Three or four short questions, asked once, and taken at their word:

- **Prices.** If there are prices on the page, when did they last move? Say how old they are rather than asking whether they are right: "the page says $95 for a call-out, and that has been there since March." An owner who has put their rates up and not changed the site is the commonest quiet fault in this whole list, and it costs them money on every job.
- **Services.** Is everything on the page still something they do? A service they have stopped offering is worse than a missing one, because it produces enquiries they have to turn down. Just as often something new is missing, and it goes to `pages` or `update` depending on whether it needs its own address.
- **Hours and phone.** Compare what the site says with what the Google Business Profile says, if there is one. These drift apart because the listing gets updated in the moment, on a phone, and the site does not. Whichever is right, make them agree.
- **Photographs.** Are the pictures still the business? A different van, a refitted shop, a person who has left, work from four years ago. This one is worth asking straight, because the owner looks past their own photos and will not raise it.
- **Anything at all changed?** A new qualification, an award, a second person, a move, a new area they cover. Ask it as the last question and leave the silence; it is where the useful answer usually turns up.

Everything they say that is a fact about the business goes into `content/brief.md` as well as onto the page, so the next session works from something true.

## 5. The two dates nothing else watches

Both are cheap, both are annual, and both are expensive to get wrong.

- **The domain.** If the owner has their own domain, `YOUR-SITE.md` and the `Domain:` line under `## Decisions` record the registrar and the renewal date. If that date is inside three months, say so: check the card on the registrar account is still a card that works, and that auto-renew is on. A domain that lapses takes the website and the email with it, and getting it back is not always possible at any price. This is the single most expensive thing on the whole page and it is a two-line check.
- **The kit.** `KIT-VERSION` against the version the site at `https://directivekits.com/kits/website/version.json` reports. A newer one is not urgent and is never a reason to interrupt what they came for; mention it in one line at the end and run `update-kit` only if they want it. Nothing in this step depends on it.

## 6. The mechanical checks

Last, because they are the cheapest and the least likely to find anything.

1. `node tools/check.mjs` on the site as it stands, with `npm run build` in front of it when the `Build` line says `astro`. It should read `SITE READY` and usually will, because nothing has changed since the last push. A blocker here means something was published that should not have been, and it is fixed before anything else in this step goes anywhere.
2. **Links that leave the site.** Collect every `href` in `site/` that starts with `http` — normally a handful: a Facebook page, a booking service, a supplier, an association. Open each one and see what answers. A link that 404s or has become somebody else's site is a real fault and a one-line fix. A link that is merely slow is not a fault. Do not check links to the site's own pages; `tools/check.mjs` already does that properly and will do it better than you.
3. **The live page against the local one.** Open the `Live URL` and confirm it is showing what `site/` says it should. They can differ if a push was made and the host's build failed, which leaves a red cross on GitHub and the previous version live, and months can pass without anybody noticing. The **red cross on GitHub** and **Cloudflare deployment "Failed"** rows in `help` are the fix.

## 7. Say it in one short list

Everything above collapses into four or five lines for the owner. Each one is a thing that is wrong now, what it would take to fix, and nothing else:

> Three things, none of them urgent:
> - The call-out price on the page is $95 and you told me in June it is $110.
> - Christmas is five weeks off and the site still says open 7 days.
> - The link to your old Facebook page goes nowhere.
>
> Everything else checks out. About sixty people landed on the site last month, mostly from Google, mostly on phones. Your domain renews in March and auto-renew is on.

And where the answer is nothing, say that, in full, and do not pad it:

> Nothing needs doing. The prices are the ones you gave me in June, the hours are right, the site is loading, and the domain is paid until March. About forty people came by last month, same as the month before. I'd leave it.

Then stop. Do not offer improvements that nobody asked for, do not suggest a page to add, do not propose a rewrite of copy that is working. If the owner wants to do more than the list, they will say so, and `pages` and `update` are both there. Busywork on a site that is working is how a site gets worse, and it is how an owner learns that opening this folder costs them an afternoon.

## 8. Do the one or two, and set the next reminder

Anything the owner picks goes through `update`: smallest edit, preview, `node tools/check.mjs`, say what will change, commit in their words, push, see it live. Nothing here bypasses the checker and nothing here is edited straight into the live site. A new page goes to `pages` first, which decides whether it wants its own address before anything is written.

Then the part that makes the next one happen. **The kit cannot run in the background and will never remind anybody of anything**, so the reminder is the owner's own calendar and it is set while they are still here:

- If the `Last refresh` line was empty, this is the first check-in and the reminder from `deploy` section 9 either never got set or did not work. Set it now: their phone or email calendar, repeating, a date they will actually be at a desk.
- If a closure is coming, that gets its own one-off reminder for the week before, and a second one for the day the notice comes down.
- If the domain renews inside six months, a one-off reminder two weeks before that date.

Say, in one sentence, what to say when the reminder goes off: open the website folder in the assistant and say **"how are we doing"**. That sentence is the whole interface and it is worth repeating every time.

## 9. Record it

Three small writes, and they are what make the next check-in short:

- `PROGRESS.md`: today's date on the `Last refresh` line, and a `## Log` line saying what was found and what was done. Tick step 9 the first time this runs; it does not untick and it is not a step that finishes.
- `content/brief.md`: anything the owner said that is a fact about the business — new prices, a dropped service, the closure dates — in the section it belongs to, with the `(assumed)` marker off because they just said it. `## Closures` if section 2 filled it in.
- Nothing else. This step does not write a report and does not keep a history of its own findings; `## Log` and the git history already are one.

## Done when

The owner has heard the short list, or heard that there is nothing, and knows which one it was. Anything they chose is live and they have seen it. `Last refresh` carries today's date, the brief carries anything new they said, and a reminder exists for the next one.

## How this gets started

Worth being straight about, because it decides whether any of the above happens.

Three things bring an owner back, in descending order of reliability:

1. **A reason of their own.** A price rise, a new phone number, Christmas. This is the common case and it is the strongest: they open the folder because they need something. When that happens, do the thing they came for first — that is the whole of their attention — and then offer the rest of this step in one sentence: "while we are here, want me to give the site a once-over? Five minutes." They will often say yes, and the refresh gets done on the back of a job they were doing anyway.
2. **The calendar reminder they set themselves**, at deploy or at the end of this step. It is the only mechanism that can cause a return rather than catch one, and the kit cannot see whether it was set, whether it fires, or whether it is ignored.
3. **The `Last refresh` line.** Every session starts by reading `PROGRESS.md`, so that date is in front of you before the owner has said a word. If it is more than about three months old, or empty on a site that has been live longer than that, say so once, in one line, at a natural pause — never before you have answered what they actually came in for, and never twice in a session. It cannot bring anybody back; it only catches somebody already here.

If a date has gone by and nothing happened, nothing is broken. Pick it up where it is.
