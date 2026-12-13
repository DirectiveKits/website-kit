# Hours and closures

A closure is told in three places: the page, the structured data Google reads
from the page, and your Google listing. This note is how they are kept in step,
and how the site stops you leaving a "closed" notice up after you have reopened.

## What to say

> "We're closed 24 December to 2 January."

That is all you need to say. Your assistant does the rest, in this order.

1. **A short notice near the hours on the page.** One line. A line at the top of
   the front page as well only if the closure is the whole story that week.
   The notice carries the last day it should still show:

   ```html
   <p class="notice" data-expires="2027-01-02">Closed 24 December to 2 January. Back on Monday the 3rd.</p>
   ```

   `data-expires` is the **last day the notice should still show**. On
   2 January it is still up; from 3 January it is out of date.

2. **The same closure in the business's structured data**, so Google reads what
   the page says. It goes inside the `LocalBusiness` block, as a
   `specialOpeningHoursSpecification` entry. A day the business is shut has
   `opens` and `closes` both `00:00:00`:

   ```json
   "specialOpeningHoursSpecification": [
     {
       "@type": "OpeningHoursSpecification",
       "name": "Summer break",
       "validFrom": "2026-12-24",
       "validThrough": "2027-01-02",
       "opens": "00:00:00",
       "closes": "00:00:00"
     }
   ]
   ```

   If you are open different hours rather than shut, put the real `opens` and
   `closes` instead.

3. **The dates in your notes**, in `content/brief.md` under `## Closures`, so
   the next session knows about them.

4. **A reminder to you** to change the special hours on your Google Business
   Profile. Only you can do that, and it is the place most local customers look.
   If you also have a Yelp, Bing Places or Apple Business Connect listing,
   those have their own holiday hours too. Your assistant will not assume you have them.

## What the checker does about it

Whenever the site is checked, any notice with a `data-expires` date **before
today** stops the check. The message names the notice and the date. What to do
then is one of two things:

- **The closure is over:** take the notice down, take the matching
  `specialOpeningHoursSpecification` entry out of the structured data, and
  update the Google listing.
- **The closure has been extended:** move `data-expires` to the new last day,
  and move `validThrough` to match.

A date the checker cannot read (`2 Jan 2027`, `2027-1-2`, `2027-02-30`, or an
empty one) also stops the check. It needs to be exactly `YYYY-MM-DD`, a real
day, so there is something to guard the notice.

The structured data is checked too, but gently. An entry whose `validThrough` has
passed is a **warning**, not a stop: nobody reading the page sees it, but Google
does, so it is worth clearing.

## Which "today"

The date on the computer running the check, in its own time zone. The kit does
not look anything up. To see what the site will say on another day, for example
to test a notice before it matters, add `--today`:

```
node tools/check.mjs --today 2027-01-03
```

Your assistant can also set `CHECK_TODAY=2027-01-03`. If both are given, `--today` wins.
A date that is not a real `YYYY-MM-DD` stops the run before it checks anything.

## What if I forget

Nothing runs by itself, so nothing takes the notice down for you. The check runs
whenever anyone checks the site, and your assistant does that before it publishes
anything (the review, update and deploy steps). So the first time you change
anything after the closure ends, it will stop and tell you the notice is out of
date, and fixing it takes a minute.

If you never touch the site again, the notice stays up, and the checker never
gets the chance to say so. That is why your assistant will ask you to put a
reminder in your own calendar for the day the notice comes down. See
`docs/refresh.md`.
