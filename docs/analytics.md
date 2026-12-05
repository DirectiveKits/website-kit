# Is anyone visiting?

The honest answer, before any of this: for a local business, the number that
matters is whether the phone rang, and no website tool can tell you that. What
this page describes is a free counter that tells you how many people landed on
your site, roughly where they came from, and whether they were on a phone. It
is worth having and it is worth five minutes. It is not worth worrying about.

You do not have to turn it on. Your site works exactly the same either way,
nothing about the kit depends on it, and you will not be asked twice.

## What it is

Cloudflare Web Analytics. Cloudflare is already where your site is hosted, so
this is a switch on something you have rather than a new account, a new
company, or a new password.

It is free on every Cloudflare plan, including the free one you are on
(`https://developers.cloudflare.com/web-analytics/`, checked 2026-09-15).

## What it does not do, which is the reason to use it

Most website counters work by putting a small file on the computer of everyone
who visits, following them around, and building a profile. That is why other
people's websites ask you to accept cookies.

Cloudflare's own page says: "Cloudflare Web Analytics does not use any
client-side state, such as cookies or localStorage, to collect usage metrics",
and that it does not fingerprint people by IP address or browser
(`https://www.cloudflare.com/web-analytics/`, checked 2026-09-15). Its
documentation says "Cloudflare does not track individual end users across our
customers' Internet properties"
(`https://developers.cloudflare.com/web-analytics/data-metrics/data-origin-and-collection/`,
checked 2026-09-15).

Two things follow from that, and they are both to your advantage:

**You still do not need a cookie banner.** Your site did not need one before
and it does not need one now. That is not true of Google Analytics, which is
the thing most people mean when they say analytics.

**Nobody is followed.** Nothing about your visitors is collected that could
identify them, and nothing is sold. The trade is that the numbers are
shallower, which for a business your size costs you nothing, because the deeper
numbers were never going to tell you anything true at forty visits a month.

## How it gets turned on

Your assistant does this with you at the end of the deploy step, or any time
afterwards if you say "can I see if anyone is visiting". You click; it reads the
screen.

The short version: in the Cloudflare dashboard, open **Workers & Pages**, pick
your project, go to **Metrics**, and choose **Enable** under Web Analytics.
Cloudflare then adds the counter to your site by itself, on the next
deployment — meaning the next time you change something and it publishes
(`https://developers.cloudflare.com/pages/how-to/web-analytics/`, checked
2026-09-15).

Three things worth knowing about that:

- **Nothing changes in your website files.** Cloudflare adds the counter as the
  page is sent to the visitor. There is no line of code in your folder, nothing
  to maintain, and nothing to remove if you change your mind later — you turn
  the same switch off.
- **It starts counting from the next publish, not today.** If you want numbers
  sooner, your assistant can make any small change and push it, or you can use
  **Retry deployment** in the Cloudflare dashboard.
- **It works on your free `pages.dev` address and on your own domain.** If you
  add your own domain later, the counter follows the site; both addresses show
  up, and your assistant will point you at the right one.

Cloudflare's dashboard changes its wording from time to time. Your assistant
checks Cloudflare's own page before walking you through it, so if a button has
been renamed it will say so rather than sending you looking for a label that no
longer exists.

## What you will actually see

Per month, or per week, or per day:

- **Page views** — how many times a page of yours was successfully loaded.
- **Visits** — arrivals. Cloudflare counts a visit when somebody lands on your
  site from somewhere else or types the address in, as opposed to clicking from
  one of your own pages to another
  (`https://developers.cloudflare.com/web-analytics/data-metrics/high-level-metrics/`,
  checked 2026-09-15).
- **Where they came from** — Google, Facebook, a directory, or nothing at all,
  which means they typed your address or used a bookmark.
- **Which pages** they landed on, if you have more than one.
- **Phone, tablet or computer**, and which browser and country.
- **How fast your site was for them**, measured on their actual devices rather
  than on a test machine.

## What it cannot tell you

This is the part worth reading twice, because it is where people talk
themselves into a tool that costs money and answers no better.

- **It cannot tell you who.** No names, no email addresses, no "this person
  came back". That is the whole design, not a limitation to be worked around.
- **It cannot tell you whether anyone rang, walked in or booked.** If somebody
  mentions they found you online, that single sentence is better evidence than
  anything on the screen. Write it down.
- **It cannot tell you what people searched for.** That is Google Search
  Console, which is free, separate, and set up in the getting-found step. The
  two answer different halves of the question: Search Console is what people
  typed before they arrived, this is what happened once they did.
- **Small numbers wobble.** Forty one month and sixty the next is a normal
  month, not growth. At the scale of a local business, only a change of about a
  third or more means anything at all, and only over several months.
- **Older numbers get rougher.** Cloudflare keeps the full detail for seven
  days and then keeps a sample, with about six months of history
  (`https://developers.cloudflare.com/web-analytics/faq/`, checked 2026-09-15).
  So this is a tool for "how is it going", not for auditing last March.

## If your site is not on Cloudflare

The kit's default host is Cloudflare Pages, and that is where the free,
no-code, no-cookie version above comes from. If you chose another host, you
have three options and your assistant will say which applies:

- **Cloudflare Web Analytics still works**, but it has to be added the manual
  way: Cloudflare gives you a small line of code and it goes into your pages.
  That means a line in your site files that your assistant maintains, and a
  request to Cloudflare from every page — which your site otherwise does not
  make. It is a real trade and it is yours to make; your assistant will tell
  you what it costs before you decide.
- **Your host may count visits already.** Netlify sells an analytics add-on;
  other hosts include something basic. Your assistant will read that host's own
  page with you rather than guess.
- **Nothing at all is a fine answer**, and it is the one to take if the
  alternative is a tracking script and a cookie banner on a one-page website.

## Turning it off

Same switch, off. Nothing in your site files changes, nothing breaks, and the
site carries on exactly as it is. If you ever hand the site to somebody else,
this is one of the things that stops when your Cloudflare account stops, and
none of it is anything the website needs in order to work.

## Reading it without the dashboard

You never have to open Cloudflare. Say **"how are we doing"** to your assistant
with your website folder open, and it reads the numbers back in plain words
along with everything else worth knowing that month. That is the refresh step,
and `docs/refresh.md` describes it.
