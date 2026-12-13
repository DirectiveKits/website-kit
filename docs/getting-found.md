# Getting found

The question everyone asks in week two: "why am I not on Google?" This page is
the answer, and it is deliberately short, because the honest answer is short.

Your assistant does all of this with you in the `getting-found` step. Say "get
me found" or "why am I not on Google" and it starts. This page is the same
thing without the assistant, for reading on your own.

## What to expect, before anything else

**You can be found for your business name, and for what you do plus where you
are.** "Emergency plumber in Chatswood" is a search you can win. "Plumber
Sydney" is not, and nobody should tell you otherwise. Competing for the broad
searches takes dozens of pages, years and money.

**For a local business, the free Google listing matters more than the website,
probably for the first year.** It is the box with the map, the phone button and
the reviews. It is free, it takes half an hour, and it is the single most
useful thing on this page.

**It takes weeks, not days.** Telling Google your page exists is not the same
as Google deciding where to put it. Nothing here makes the phone ring this
afternoon.

**Nobody here is selling you links or ads.** Paid search is a real thing to
spend money on, and it is not part of this kit.

## The four things

### 1. Tell Google the page exists

[Google Search Console](https://search.google.com/search-console) is free. You
add your web address as a **URL prefix** property, prove the site is yours by
letting your assistant add one line to the page, and submit your sitemap. A
sitemap is a small file listing your pages, and your assistant wrote it when
the site went live.

Two things you get out of it, both free and both worth having: an email if
anything on your site breaks, and a page showing the words people actually
typed before they landed on you.

That last one is often confused with a visitor counter, and they are different
halves of the same question. Search Console is **what people typed before they
arrived**, and only from Google. A visitor counter is **what happened once they
did**, from wherever they came. If you want the second one as well, it is free
and it sets no cookies: `docs/analytics.md`.

### 2. Tell Bing as well

[Bing Webmaster Tools](https://www.bing.com/webmasters) has a button that
imports everything from Google in one click. Bing is smaller, and it also feeds
Copilot and DuckDuckGo, so it is ten minutes well spent.

### 3. Claim your Google Business Profile

[business.google.com](https://business.google.com). Free. This is the one.

- Search your business name first. Google often creates a listing before you
  do, and claiming an existing one is quicker than making a new one.
- **Your category** is the most important field and the hardest to change
  later. Pick the one that matches what you actually do.
- **If you work from home, do not put your home address on it.** Choose the
  option that says you deliver goods and services to customers, and set a
  service area instead. A listed address is public on a map.
- Verification is by video call, phone, email or postcard, and Google chooses
  which. A postcard takes a week or two. Nothing else waits on it.
- Photos of your own work, not stock photos.
- **Ask happy customers to leave a review there.** This is the highest-value
  thing you can do for local search, and it is the thing most owners never get
  around to. Never pay for reviews or offer anything in exchange; Google
  removes them and it can cost you the listing.

### 4. See how the page reads to an AI assistant

More and more people ask an assistant to find a tradesperson rather than
scrolling a results page. There is a free scan for how ready your page is for
that:

    npx --yes is-agentic@1.0.1 yourbusiness.com.au

Your address, without the `https://`. It needs no account and it is free. Your
assistant reads the report back to you in plain words and picks out the two or
three things worth doing, rather than handing you a checklist.

It is the one thing in this kit that is somebody else's program: a free scan
from is-agentic.com, published by Vercel Labs. The version number is written out
so the same command runs every time, rather than whatever was published that
morning, and a newer one arrives with a kit update like everything else. It
reads your public address only, and nothing is added to your project folder; the
copy it downloads sits in npm's cache on your laptop afterwards.

Ignore anything it says about needing a blog, more pages or an API. You chose
one page on purpose.

### Optional: keep Yelp and Bing Places the same

If you like, claim your free listings on [Yelp](https://biz.yelp.com) and
[Bing Places](https://www.bingplaces.com). Bing Places can import from your
Google listing, which makes it quick. Then check that your name, address or
service area, phone, hours and website read the same on all of them and on your
site.

The reason is modest. Yelp has been licensing reviews, photos and business
details to OpenAI for ChatGPT (Axios, 23 July 2026), and Bing feeds Copilot and
DuckDuckGo. When your details match everywhere, people and assistants see one
consistent business. It does not promise a ranking or a mention. The same rules
as Google apply: no home address, only your own photos, and never write or pay
for reviews.

## Afterwards, any month you like

Say "how are we doing on Google" and your assistant runs the same short loop:
what changed on your site, what Search Console says people are typing, what the
scan says now, and one or two things worth fixing. Twenty minutes.

Drop the last two words — just **"how are we doing"** — and you get the wider
check-in instead: the same search questions, plus your opening hours, your
prices, Christmas closures, your domain renewal and how many people actually
visited. That is `docs/refresh.md`, and it is the one to remember, because it
covers this page as well.

Two things worth knowing for that conversation.

A page that is not showing up after a month is usually a page whose words do
not match what customers search for. Your assistant can show you the real
search terms from Search Console, and you will often look at them and say "that
is not what we call it". Changing the page to use your customers' words is the
fix, and it is a five-minute update.

And a business with no Google listing and no reviews will not out-rank one that
has both, whatever anyone does to the website.

## If you move to your own web address

Everything above points at the address you had at the time. When you swap the
free `pages.dev` address for your own, run the `getting-found` step again: the
sitemap is submitted for the new address and the Business Profile is pointed at
it. It is about ten minutes, not a repeat of all of this.

For a fuller list, including getting quoted by AI search, see [the SEO and GEO
checklist](seo-geo-checklist.md).
