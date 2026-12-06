<!-- Draft for review, December 2026. Not in the public repository yet. -->

# An SEO and GEO checklist

The short answer to "why am I not on Google?" is still
[getting-found.md](getting-found.md). That page is deliberately short,
and it is the one to start with. This is the longer list beside it: one
pass you, or your assistant, can follow once the site is live.

It is also a demand test. If owners and their assistants actually use
this list, a fuller SEO kit may be worth building later. If they do
not, the short page was enough.

**SEO** is being found in ordinary search: Google, Bing, Maps. **GEO**
is generative engine optimisation: being found and accurately described
when somebody asks an AI assistant or an AI search tool, such as
ChatGPT, Perplexity, Google AI Overviews or Claude. The useful work for
both is mostly the same. Nobody can promise you will be cited, ranked or
recommended. Platforms change, and a clear, true page is still the thing
that helps.

For most local businesses, the free Google listing still matters more
than the website, probably for the first year. Nothing here makes the
phone ring this afternoon.

## How to read each item

Every item is an action, plus a way to check it, and is marked with one
of these:

- **The kit already does this.** It is built into the designs, the
  deploy step, or the checker (`node tools/check.mjs`). Glance at it
  anyway: a missing fact in your brief will show up as a missing fact
  on the page.
- **The agent can do this for you.** Say it in plain words. Your
  assistant edits the site, shows a preview, runs the checker, and
  publishes the change the usual way. You confirm that what it wrote is
  true.
- **You do this, once.** An account or a listing only you can create.
  Your assistant can sit with you and read the screen. You type the
  passwords and press Verify.

A few items are not once-and-done, and those say so.

## Local search

### Write a title and a description for every page

**The kit already does this.**

The `<title>` is the line a search result and a browser tab show. The
meta description is the sentence underneath. The checker will not let a
page go live without both. It warns if a title is shorter than 15
characters or longer than about 60, and it blocks a description outside
50 to 155 characters. On a site with more than one page, it also blocks
two pages that share a title or a description.

**Do this:** each title should name the business and what that page is
about, in words a customer would type. "Harbour Lane Cafe | Breakfast
and lunch in Kirribilli" is the shape. The description is one true
sentence: what you do, where, and how to get in touch.

**Check it:** run `node tools/check.mjs`, or look at the tab title in
the preview. After the site is live, search Google for
`site:your-address` and read the lines it shows. Google sometimes
rewrites them, but a missing or generic line means the page is unclear.

### Give every page one clear heading

**The kit already does this.**

The checker wants one `h1` that says what the page is, and headings that
do not skip a level.

**Do this:** write a plain sentence, not a string of keywords. "Hot
water repairs in Chatswood" is a heading. "Plumber | Hot Water |
Emergency | Sydney North Shore" is not.

**Check it:** in the preview, the largest heading on the page should be
the thing the page is about, once.

### Keep to one clear service and area per page

**The agent can do this for you**, and the checker will catch the worst
kind of duplicate.

A page earns its own address when somebody would arrive at it directly:
they searched for that service in that place, they have a menu to read,
or the law says the page has to exist. That is the test in
[pages.md](pages.md). Two pages made of the same words compete with each
other rather than adding up, and the checker warns when two pages are
more than half alike.

**Do this:** if a service has its own prices, its own process and its
own photographs, ask for a page. If it is one line in a list, leave it
on the page you have. Write the area the way a customer would say it
("emergency plumber in Chatswood"), and write one true sentence about
the area you cover.

Do not ask for a page for every suburb you might drive to, and do not
put a block of place names on the site. Google names those patterns as
spam, and a manual action can take the whole site out of results.

**Check it:** read each page out loud. If you could swap the title and
the page would still make sense, it is not its own page. The checker
item is "No two pages say the same thing".

### Claim your Google Business Profile

**You do this, once.** Your assistant walks you through it in the
`getting-found` step. Say "get me found".

For a local business this is the single most useful thing on this page.
It is the box with the map, the phone button and the reviews, and it is
free.

**Do this:** go to [business.google.com](https://business.google.com)
and search your business name first. Google often creates a listing
before you do, and claiming an existing one is quicker than making a
new one. Pick the category that matches what you actually do: it is the
most important field and the hardest to change later. Put the same
website address, phone number and hours as the site. If you work from
home, do not put your home address on the listing; choose the option
that says you serve customers in an area.

Verification is by video call, phone, email or postcard, and Google
chooses which. A postcard takes a week or two. Nothing else waits on
it. Use photographs of your own work, not stock photographs.

**Check it:** search your business name in a private browser window and
open the listing. The name, address or area, phone, hours and website
should match the site exactly. If you later move to your own domain,
run the `getting-found` step again and point the listing at the new
address.

### Keep the name, address and phone the same everywhere

**The kit already does this on the website.** Matching it on the Google
listing and in directories is **you do this, once**, and then whenever
something changes.

Search engines and AI tools compare the facts they find. A trading name
on the site, a different name on the listing, and a third on a
directory is three businesses as far as they can tell. The checker
blocks a phone number, email or street address that appears in a header
or footer on one page and not another.

**Do this:** pick one form of the name, one phone number (the same
spacing every time) and one public address, or a service area if there
is no public address. Use that form on the site, in the structured data
the deploy step writes, on the Google listing, and on every other
listing you create. When the number or the hours change, change them in
all of those places. The `refresh` step reminds you: say "how are we
doing".

**Check it:** run the checker (the item is "The phone number, email and
address are the same on every page"). Then open the Google listing and
read it next to the site. The two should agree.

### Ask happy customers for a review

**You do this**, and you keep doing it. Nobody can do it for you.

A business with no Google listing and no reviews will not out-rank one
that has both, whatever anyone does to the website. Asking a happy
customer to leave a review on that listing is the highest-value thing
you can do for local search, and it is the thing most owners never get
around to.

**Do this:** when a job has gone well, ask. Send them the link to the
listing, not to the website. Never pay for a review, and never offer
anything in exchange. Google removes those and it can cost you the
listing. Never write a review of your own business.

**Check it:** open the listing and read what is there. A handful of
recent, specific reviews is what you want, not a burst of identical
ones.

## The technical bits

Most of this section is already done when the site goes live. The
deploy step writes the files that need a live address. The checker
refuses to publish if the important ones are wrong.

### A sitemap

**The kit already does this.**

`site/sitemap.xml` lists every real page as a full `https://` address
ending in a slash. The deploy step writes it. The checker blocks a
sitemap that lists the 404 page, a verification file, a page that does
not exist, or a page that is missing. It also blocks `<priority>` and
`<changefreq>`, which Google says it ignores.

**Do this:** nothing, unless you have added a page by hand. When you
ask for a new page, the `pages` step puts it in the sitemap. After
deploy, your assistant submits the sitemap to Google and Bing in the
`getting-found` step.

**Check it:** open `https://your-address/sitemap.xml`. You should see
one address per page, and nothing else. The checker item is
`sitemap.xml`.

### robots.txt

**The kit already does this**, with one small gap the checker does not
yet look at.

The build step writes `site/robots.txt` and allows everyone. The deploy
step adds a `Sitemap:` line pointing at your live sitemap. The checker
today only confirms that the file is present, not that the `Sitemap:`
line is there and correct.

**Do this:** leave the file as the kit wrote it, unless you have a
deliberate reason to block something. A site this size wants to be
found. You do not need special rules for individual AI crawlers: an
`Allow: /` already lets them through.

**Check it:** open `https://your-address/robots.txt`. It should allow
crawlers, and it should end with a `Sitemap:` line whose address
matches the sitemap you just opened.

### A canonical address on every page

**The kit already does this.**

A canonical tag tells search engines which address is the real one, so
the same page reached two ways still counts as one. Once the site is
live, every content page carries `<link rel="canonical">` at its own
address, matching its `og:url`. The 404 page should not have one, and
the checker warns if it does.

**Do this:** nothing on a normal launch. If you later move from a
`pages.dev` address to your own domain, run the domain step and then
`getting-found` again, so every canonical points at the new address.

**Check it:** run the checker, or view the page source and look for
`rel="canonical"`. The address in it should be the page you are on,
starting with `https://` and ending in `/`.

### LocalBusiness structured data

**The kit already does this.**

When the site goes live, the deploy step adds one
`<script type="application/ld+json">` block on the front page. It
describes the business in a form search engines and many AI tools can
parse: the name, the web address, the phone number, the email, the area
you serve, the hours, and a photograph if there is one. The type is
`LocalBusiness`, or a more specific kind where it clearly fits, such as
`Plumber`, `Restaurant` or `HairSalon`. It is filled only from
`content/brief.md`. The checker allows exactly one of these blocks
across the site, unless the brief records a second real premises.

**Do this:** make sure the brief is true before deploy, and that the
block uses the same name, phone and hours as the visible page. If you
have a public shop or workshop, it should also carry a postal address.
If you work from home, do not put that address in the block; use the
service area instead. Never invent a fact to satisfy a scanner, and
never mark up reviews you do not have.

This block helps machines read the page. It does not, on its own, get
you a special result, and it is not a substitute for the Google
Business Profile.

**Check it:** run the checker (the item is "One LocalBusiness block").
You can also paste the live front page into Google's Rich Results Test,
at `https://search.google.com/test/rich-results`. If the JSON is
broken, the checker will already have said so: Google then reads
nothing from it.

### Speed, images and a site that works on a phone

**The kit already does this.**

The designs are static pages, so they are already fast by default. The
checker runs in a real browser: contrast, layout on a phone, leftover
sample content, and broken links. It blocks a photograph over 600 KB,
wants a width and a height on every image so the page does not jump,
and wants real alt text that describes the picture, not the file name.
It also checks that the page has a viewport tag, so a phone does not
render it as a shrunken desktop page, and that the navigation still
fits on a small screen.

**Do this:** use your own photographs, named for what they show
(`van-outside-shop.jpg`, not `IMG_1234.jpg`). If a picture is heavy,
ask your assistant to run it through the image step again.

**Check it:** run `node tools/check.mjs` and open the preview on your
phone, or shrink the browser window. The checker items include "Every
image", "File sizes", "Document shell" and "The nav fits a phone".

### A 404 page

**The kit already does this.**

Every design ships a not-found page, and the build step copies it into
`site/404.html`. Without one, Cloudflare Pages answers a mistyped
address with the home page and a "success" code, so a broken link never
looks broken, to a visitor or to Google. The checker wants the header
and nav, a way to get in touch, and no automatic redirect.

**Do this:** nothing, unless you have deleted it. The 404 page must not
go in the sitemap.

**Check it:** visit a made-up address on the live site, such as
`https://your-address/this-page-is-not-here/`. You should see your
not-found page, not the home page. The checker item is "A 404 page".

### Social cards

**The kit already does this.**

When somebody sends your link in a message, WhatsApp, Facebook,
LinkedIn and similar apps need a picture and a headline, or they show a
grey box. The build step draws a 1200 by 630 card at
`site/images/social-card.png` from the design's own colours and the
words on the page. The deploy step writes `og:title`, `og:description`,
`og:url` and `og:image` on every content page. The checker blocks a
live page that is missing the picture, and it warns if the card still
carries old words after you have changed the heading.

**Do this:** nothing on a normal launch. If you later change the
headline or the promise on the card, ask your assistant to run
`node tools/social-card.mjs` again. A page with a photograph of its own
can have its own card.

**Check it:** run the checker, or send the live link to yourself in a
message and see what appears. The checker items are "Open Graph" and
"The picture a shared link shows".

## Getting found by AI assistants

More people now ask an assistant to find a tradesperson, a cafe or a
salon, rather than scrolling a results page. The honest version of what
helps is not a set of tricks. It is the same clear facts, written so a
person or a machine can quote them without guessing.

Google has said that its AI Overviews and AI Mode are built on ordinary
Google Search. If you are indexed and the page is a good answer, you
are eligible; if you are not, no special file will get you in.
Microsoft Copilot is built on Bing, which is why the Bing step below is
worth ten minutes. ChatGPT has its own index and sometimes uses other
search partners, including Microsoft. Perplexity has its own index.
Claude can look at the public web when someone asks it to. None of them
publish a guarantee, and this kit does not either.

### Write facts an assistant can quote

**The agent can do this for you.** You confirm that every fact is true.

An assistant that cannot find a clear answer will invent one, or skip
you. The page should say, in ordinary sentences:

- who you are, and what the business is called
- what you do, and what you do not do
- the area you serve, in the words a customer would use
- prices, or a clear range, if you are willing to publish them
- opening hours, including the days you are closed
- how to get in touch: a phone number, an email, or both
- anything a customer has to know before they arrive: parking, a
  flight of stairs, cash only, by appointment

Write it as you would tell a neighbour. "We are a two-person plumbing
business in Chatswood. We do emergency call-outs and hot water, seven
days. We do not do gas." is the kind of sentence that gets quoted. A
slogan is not.

**Check it:** read the front page and ask: if somebody had only this
page, could they answer those questions without ringing you? Then ask
your assistant, or another assistant, a real customer question ("who
can repair a hot water system in Chatswood on a Sunday?") and see
whether the facts it gives match the page. If it invents a price or an
hour you never published, add the true one.

The kit already includes a free, optional scan for how the live page
reads to an automated visitor. In the `getting-found` step your
assistant runs it and reads back the two or three things worth doing.
Ignore anything it says about needing a blog, more pages or an API.

### Answer the questions people actually ask

**The agent can do this for you.**

A short questions-and-answers section, in the words customers use, is
useful to a person and useful to an assistant. "Do you come out after
hours?" "Is there parking?" "Do I need to bring the dog's vaccination
record?" Write real answers, not filler.

Do not add FAQ structured data just to impress Google. As of May 2026
Google no longer shows FAQ rich results in Search, so that markup will
not get you an extra listing there. The sentences on the page are the
part that matters.

**Do this:** tell your assistant the five or six questions you are
asked every week. Keep the answers short and true. If a question
deserves its own page, that is the test in [pages.md](pages.md).

**Check it:** the questions on the page should be questions you have
actually been asked. If Search Console later shows you the words people
type, use those words in the answers.

### A short llms.txt note, if you want one

**The agent can do this for you.** It is optional.

`llms.txt` is a small text file at the root of the site, proposed as a
plain-language note for AI tools: who the business is, what it does,
and links to the important pages. Some sites publish one. Google has
said it does not use `llms.txt` for Search or for its generative AI
features, and it will neither help nor harm you there. Other tools may
read it; many will not. There is no good evidence it gets a small
business cited.

If you add one, keep it short, keep it true, and keep it in step with
the site. A stale `llms.txt` that still has last year's hours is worse
than none. Do not treat it as a substitute for the page itself.

**Check it:** open `https://your-address/llms.txt`. It should match the
name, services, area, hours and links on the live site. If you would
rather not have one, skip it.

### Be listed in the directories these tools actually draw on

**You do this, once**, for each listing you decide is worth having.

AI tools and search engines read more than your website. The listings
that matter are the ones people and machines already use:

- Your **Google Business Profile**, first. That is the one that feeds
  Google Search, Maps, and Google's own AI features.
- **Bing Places**, so the same facts sit in the index Copilot uses.
  [Bing Webmaster Tools](https://www.bing.com/webmasters) is the
  starting point; your assistant can help you find the listing step.
- **Apple Business Connect**, if customers find you on Apple Maps or
  Siri. That is a separate, free listing.
- One or two directories that are actually used in your trade and your
  area, not a long list you will never update.

Use the same name, address or service area, phone, hours and website on
every one. A stale listing you forgot about will undo a careful
website. Do not pay a company that promises to "submit you to 200
directories".

**Check it:** search your exact business name in Google, Bing and Apple
Maps. Every result that is you should agree. If a leftover listing has
the old number, claim it and fix it, or ask for it to be removed.

### Keep the entity facts consistent

**The agent can do this for you** on the website. **You do this** on
the listings.

"Entity facts" is a grand name for a simple idea: the business should
look like one business wherever it appears. The trading name, the legal
name if you use one, the public address or service area, the phone, the
hours, the website, and the same handful of services, written the same
way.

The structured data on the front page, the visible footer, the Google
listing and the other directories should not disagree. When you close
over Christmas, the listing has its own special-hours setting, and
customers see that more often than the website.

**Check it:** once a quarter, say "how are we doing" and ask your
assistant to read the site next to the Google listing. That is already
part of [refresh.md](refresh.md).

## Measuring

### Google Search Console

**You do this, once**, with your assistant in the `getting-found` step.

[Google Search Console](https://search.google.com/search-console) is
free. You add the site as a URL-prefix property, prove it is yours with
a tag your assistant adds to the page, and submit `sitemap.xml`. You
also ask Google to look at each page once.

Two things you get from it: an email if something on the site breaks,
and a report of the words people typed before they landed on you. That
is the only honest source of search data you will have, and it is
free. It is not a visitor counter; that is a different, optional tool,
described in [analytics.md](analytics.md).

As of August 2026, Search Console also has a report for how your pages
appear in Google's generative AI features — AI Overviews and AI Mode.
It does not cover the Gemini app, or other products outside Search. If
you see a setting about being included in those features, leave it on;
it has been on by default.

**Check it:** after a few weeks, open Search Console, look at
**Performance** for the words people typed, and **Pages** to see
whether the site is indexed. Look at the generative AI report if it is
there. No data for the first week or two is normal, not a fault.

### Bing Webmaster Tools

**You do this, once.** It is about ten minutes, and the import is one
click.

[Bing Webmaster Tools](https://www.bing.com/webmasters) can import
everything from Search Console, sitemap included. Bing is smaller than
Google. It also underpins Microsoft Copilot, and it is one of the
indexes other tools sometimes draw on, so the ten minutes are worth
it.

Bing Webmaster Tools now has its own AI performance report, which shows
when pages of yours were cited in Copilot, in Bing's AI summaries, and
in some partner experiences. It is a sample, not a complete log, and it
will often be empty for a small local site. That is information, not a
failure.

**Check it:** after the import, confirm the sitemap is listed. Months
later, glance at the AI performance report the same day you look at
Search Console. An empty report means you were not cited in those
Microsoft surfaces, not that the site is broken.

### A simple monthly check

**You do this**, with your assistant, and not every week.

The kit already has the loop. Say **"how are we doing on Google"** and
your assistant spends about twenty minutes on: what changed on the
site, what Search Console says people are typing, what the readiness
scan says now, and one or two things worth fixing. Say **"how are we
doing"** without the last two words and you get the wider check-in as
well: hours, prices, closures, the domain renewal, and visits. That is
[refresh.md](refresh.md), and it is the sentence to remember.

Add three small things to the search half of that loop:

1. Glance at Search Console's generative AI report, if it has data.
2. Glance at Bing's AI performance report, if it has data.
3. Ask one real customer question of an assistant you do not control,
   and see whether the facts it gives are yours and are true.

One good change a month beats a list nobody does. If the answer is
"nothing needs changing", that is a real answer. Busywork on a page
that is working is how a site gets worse.

A page that is not showing up after a month is usually a page whose
words do not match what customers search for. The Search Console
queries will often tell you, and changing the page to use those words
is a five-minute update. And a business with no Google listing and no
reviews will not out-rank one that has both, whatever is done to the
website.
