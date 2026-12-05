# Enquiries and bookings

The most common question after the site is live: "can we put a contact form on
it?" This page is the answer, so that the same answer is given every time.

## What the site can and cannot do

Your website is four files served as they are. There is nothing running behind
it, which is why it costs nothing to host, never goes down for maintenance and
will still work in ten years. It also means the page itself cannot receive a
form, hold a booking or take a payment. Anything that stores something for you
lives somewhere else, and the page links to it.

## The default: a phone number and an email link

For most owners this kit is built for, a `tel:` link and a `mailto:` link are
the whole answer, and they are a better one than they sound.

- They work on the first tap, on every phone, with no account and no monthly
  fee.
- The enquiry lands in the inbox the owner already reads, with their reply
  history attached, and can be replied to from anywhere.
- Nothing can break them. A form service that changes its plan, expires a free
  tier or goes out of business takes the enquiry route with it.
- Most trade and local-service enquiries are a phone call anyway. The form is
  often a habit from looking at other websites rather than something the
  owner's customers asked for.

The one real cost is the address being visible to scrapers, which means some
spam. A dedicated address (`enquiries@…`) keeps it out of the main inbox.

**The sentence to say when an owner asks for a contact form:**

> We can do that, and it is worth knowing what it costs you first. The page
> itself cannot store a message, so a form means signing up to a service that
> receives it, another account and another login, and some of them start
> charging once you get busy. A tap-to-call button and an email link work on
> every phone with nothing to maintain, and the enquiry arrives in the inbox
> you already read. If you would still rather have the form, we will add one
> and I will walk you through the sign-up.

Then do whichever they choose. It is their business and their call.

## If they want a form

Add it. The page posts to the service; the service emails the owner.

**Formspree** (formspree.io) is the one to name. Free tier at the time of
writing: 50 submissions a month, no card. The owner signs up, creates a form,
and copies the endpoint. The page needs a plain `<form action="<endpoint>"
method="POST">` with real `<label>`s, a `name` on every field, and a
`type="email"` field so replies work. No script, no CDN, nothing that breaks
the stack rules. Spell out what the free limit means for them in one sentence
before they sign up, and where the enquiries will arrive.

Whatever else they may want to use instead, the same three questions decide
whether it fits: does it work as a plain HTML form post without a script from
someone else's server, does the free tier cover their real volume, and does the
enquiry arrive as an email they can reply to.

### The one form that needs no account beyond the host: Netlify Forms

If the site is hosted on Netlify, or the owner is choosing a host now, Netlify
has a form built into the host. No second account, no second login, and no
JavaScript: the page carries a plain `<form name="contact" method="POST"
data-netlify="true">` with real `<label>`s and a `name` on every field, the
owner switches on form detection once in the Netlify dashboard (**Forms**,
**Enable form detection**), and the form is picked up at the next deploy
(checked 2026-09-13). On Netlify's credit-based plans, which is every account
made since 4 September 2025, form submissions are free and unlimited (checked
2026-09-13). Submissions appear in the dashboard's Forms tab and export as CSV;
whether and how each one can be emailed to the owner is on Netlify's forms
pages, which the assistant fetches on the day. Spam filtering is Akismet, with
an optional reCAPTCHA (checked 2026-09-13).

What it costs, so the owner chooses with it in view: the host has to be
Netlify, and [deploy-netlify.md](deploy-netlify.md) says what that means. The
free plan is 300 credits a month shared across production deploys, bandwidth
and every site on the account; when they run out every project on the account
is paused until the next month, and a paused project stops receiving form
submissions as well as visitors (checked 2026-09-13). The Personal plan at
US$9 a month lifts that. And the form's endpoint is Netlify's: moving host
later means rebuilding the form on the new host or a service, though the
submissions already received export as CSV, so nothing is lost.

Whichever host the owner is on, the phone number and the email link stay on
the page beside any form. They are the route that works when a form service is
paused, expired or gone.

### Card details

A form may take an enquiry. It never takes a payment. Cloudflare's terms say a
website on its free plan may not process or collect credit card details
(checked 2026-09-13), and GitHub says Pages sites should not be used for
sensitive transactions like sending passwords or credit card numbers (checked
2026-09-13). Payment lives on a service built for it, which handles the card
and the receipt, and the page links to it, as the booking section below does
for Calendly. Say this once when the subject comes up and record the decision.

## If they want online booking

**Calendly** (calendly.com) is the one to name. Free tier: one event type,
unlimited bookings, a shareable link and a calendar connection. The owner signs
up, sets their availability, and gives you the link. The page's primary action
becomes a link to it, exactly like the phone number was.

For a trade with vans and a job length that varies, say plainly that a booking
link only works when the slots are genuinely fixed. If two jobs are never the
same length, "call and we will find a time" is the honest button and the
booking link is a worse experience for both of them.

## A form is data processing

The moment the page has a form, the business is collecting personal
information through a third party, and four things need an answer before it
goes live. None of them is hard; all of them are forgotten when the form is
treated as a button.

- **Spam.** Every form gets it. Use the service's own filtering (Netlify uses
  Akismet and offers reCAPTCHA; Formspree has its own, read its current page),
  keep a `tel:` and `mailto:` on the page so a real enquiry has a second route,
  and tell the owner where the spam folder is in that service so a real message
  is not lost in it.
- **Success and error states.** A visitor who presses send needs to see that
  it worked: a plain thank-you page or message the service returns, saying
  when to expect a reply. And when the service is down, paused or over its
  limit, the visitor needs the phone number and the email address in front of
  them, which is why those never leave the page.
- **Retention.** Submissions sit in the service's dashboard, in the service's
  country, for as long as the service keeps them, and the owner decides how
  long that should be and who can log in and read them. Export what is worth
  keeping, delete what is not, and know how to delete one on request.
- **What the privacy page must then say.** What is collected (name, email,
  phone, the message), why, which service receives it and where it is stored,
  how long it is kept, and how to ask for it to be corrected or deleted. A
  host may also log every visitor: GitHub says a Pages site records each
  visitor's IP address for security purposes (checked 2026-09-13), and other
  hosts have their own statements. The `pages` skill drafts the privacy page
  from what the site actually collects; a form changes that draft, so tell the
  owner the page needs another look, and that a legal page is one to have
  reviewed before it goes live.

## What to record

Whichever way it goes, write it under `## Decisions` in `content/brief.md`:
`Enquiries: <phone and email / Formspree / Netlify Forms / Calendly link>`,
with the date, and if a form is on the page, one line on where the submissions
live and how long they are kept. The next session, and the owner six months
from now, then know why the page is shaped the way it is.

Named services here are examples that fit the stack, not recommendations we are
paid for and not the only ones that work. Free tiers change; read the current
page with the owner before they sign up.
