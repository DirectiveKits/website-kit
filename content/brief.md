# Business brief

Private working notes. This file is never published. The website is built from it.

Anything in here that the owner did not say ends with `(assumed)`, so that a fact
they gave and a fact the assistant supplied can still be told apart a month later.
The marker comes off when they confirm the line. Anything still marked when the
page is reviewed gets asked about again before it goes live.

## Business name
<!-- exactly as it should appear on the site -->

## One-line promise
<!-- what you do, for whom, and why it's worth choosing you. One sentence. -->

## Who it's for
<!-- the customer: who they are, where they are -->

## The problem
<!-- what the customer is dealing with when they go looking for you -->

## Services
<!-- 3 to 6 items. Name, then one plain sentence each. -->

## How it works
<!-- 3 or 4 steps from first contact to job done -->

## Proof
<!-- testimonials (name + "permission: yes"), years in business, qualifications, memberships. Only things that are true and checkable. -->

## About
<!-- who is behind the business, in two or three sentences -->

## Primary action
<!-- the one thing a visitor should do: call, book, email, get a quote. Label + link or number. -->

## Contact
<!-- phone, email, service area, social links you want shown. Hours on their own line. "None, on purpose" is a real answer for hours or for a phone. -->

## Brand
<!-- logo file name in content/assets/, colour preferences, tone in three words, photos available. Photos still to come: "coming: filename" -->

## Existing website
<!-- the address of the site being replaced, or "none". Then Keep and Drop in the owner's words, and, where the old site had more than one page, the address inventory: a table of every published address with what happens to it (keep as a page / fold into a section / drop) and where it goes. -->

## Pages
<!-- one block per page beyond the front page, as each is agreed, in discover or later in the pages skill.
Carries: is the promise, Facts: is what pays for it. Never a Carries: line naming numbers with no numbers under it.
Facts still to come are recorded like a photo that has not arrived: "coming: the price list".

### /hot-water/
Purpose: the job people search for by name, and the one they ring about at 6am.
Carries: the five hot water services, the same-day promise, the call-out fee, Dave's licence number.
Facts:
- Hot water unit replaced, from $1,450 supplied and fitted
- No hot water, same day if you ring before 2pm
- Call-out $0 inside Parramatta, $60 beyond it
- Licence number 12345C
Added: 2026-09-13
-->

## Closures
<!-- times of year the business closes or changes its hours: Christmas and New Year, Easter, a winter break, school holidays, a quiet month. Dates, or the rule that produces them each year ("closed from Christmas Eve to the first Monday in January", "half days through July"). "None, open the same all year" is a real answer and gets written down too, so next year knows somebody was asked. Filled by refresh on its first run if discover did not get to it; read by refresh every time to say what is coming before it arrives rather than after. -->

## Never publish
<!-- kinds of information that must stay off the website, e.g. "home address". Exceptions go beside the kind: "surnames, except the owner's own in About" -->

## Decisions
<!-- recorded by the assistant, not asked twice: the primary action and what happens to the other ways to get in touch (discover), template and accent (build), hosting, analytics and the calendar reminder (deploy), domain and registrar (domain), anything a later pack should not re-ask.

A decision goes in here the moment it is made, not when it takes effect. Three of them
used to live only in the conversation across a wait long enough to lose them: the
project name agreed in deploy before the host has accepted it, the old DNS records
before a nameserver change, and the values behind Never publish.

Anything too long for a line goes in a fenced block under its own heading line, like the
record list the domain skill writes before it changes any nameservers:

```
dns-before example.com.au 2026-09-13
MX 0 example-com-au.mail.protection.outlook.com priority 0
TXT @ "v=spf1 include:spf.protection.outlook.com -all"
CNAME autodiscover autodiscover.outlook.com
CNAME selector1._domainkey selector1-example-com-au._domainkey.example.onmicrosoft.com
A @ 203.0.113.10
```

Nothing private goes in a fenced block or anywhere else in this file: it is committed to
GitHub. DNS records are public by definition, which is why they can live here. The real
values behind ## Never publish cannot, and live in content/never-publish.local.md, which
git never sees. -->

