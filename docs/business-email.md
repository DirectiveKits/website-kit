# Email at your own address

Once your site is on your own domain, you can have `hello@yourbusiness.com.au` land in the inbox you already use. Cloudflare does this for free with a feature called Email Routing. It takes about ten minutes of clicking, plus a short wait.

This guide covers **receiving**. Sending as that address is a different job, and the section near the end is honest about it.

## Before you start

- Your domain has to use Cloudflare for its DNS, the address book that says where your website and email live. If it does not yet, [your-own-domain.md](your-own-domain.md) walks through it.
- **If your domain already has email, stop here.** If you already receive mail at `@yourbusiness.com.au` through Google Workspace, Microsoft 365 or your web host, there are mail records on the domain that Email Routing would replace, and replacing them stops your email. Cloudflare will refuse, with an error numbered 2008 and the words "Non-Cloudflare MX records exist". That refusal is helping you. Do not delete those records to get past it. You already have email at your address, and the warning in [your-own-domain.md](your-own-domain.md) about protecting it applies.
- Have the inbox you want mail forwarded to ready. A Gmail, Outlook or Yahoo address is fine.

You type every password. Your assistant can read the screen with you and say what to click next.

## Set it up

1. Log in to Cloudflare and open your domain.
2. In the left menu, go to **Compute > Email Service > Email Routing**. Cloudflare moves its menus around now and then, so if the labels differ, look for "Email Routing" and tell your assistant what you see.
3. Choose **Onboard Domain** and pick your domain.
4. Cloudflare shows the records it wants to add: mail servers (MX), plus an SPF and a DKIM record, which help other mail systems trust that the mail is real. Confirm and let it add them. They take effect in 5 to 15 minutes, occasionally up to 24 hours.
5. Under **Destination Addresses**, add the inbox you want mail sent to. Cloudflare sends it a message; open that message and click the link. Until you do, nothing is forwarded.
6. Under **Routing Rules**, choose **Create routing rule**. For the address, type the part before the `@`, for example `hello`. For the action choose **Send to an email**, and pick your verified inbox.

Add one rule per address you want (`hello`, `bookings`, `accounts`). They can all go to the same inbox.

## Test it

Send a message to the new address from a **different** account than the one it forwards to. A message from your inbox to itself can look like it has failed when it has not. Check the spam folder too. If nothing arrives after half an hour, tell your assistant what Cloudflare's Email Routing page shows.

Email Routing is free and unlimited on the Workers Free plan.

## A catch-all, if you want one

Cloudflare can forward every address, so `anything@yourbusiness.com.au` arrives. It is optional, and it also collects every guessed address and a lot of spam. Most small businesses are better off with a few named addresses.

## What about replying?

Forwarding only **receives**. When you reply from your Gmail, the reply comes from your Gmail address, not from `hello@yourbusiness.com.au`. Customers see that, and some will reply to it instead.

To send *as* your domain address, you need one of these:

- **A mailbox on the domain**, from a paid provider such as Google Workspace or Microsoft 365. This is the usual answer once the business is busy. Be aware that moving to a mailbox provider means pointing the domain's MX records at that provider instead of Cloudflare's, so Email Routing stops receiving for the domain; it **replaces** forwarding rather than sitting beside it. Treat it as a planned switch, done on a weekday morning with a test email at the end, not a quick add-on.
- **A "send as" feature** in the inbox you already use, if it offers one. Check your provider's own help pages, since what is offered and what it costs differ, and your assistant cannot promise it will work for yours.

Cloudflare also has Email Sending, which is in beta. It is built for programs that send email, such as an online shop's order messages, not for a person answering customers. On the free plan it only sends to addresses you have verified, and sending to anyone else needs a paid plan. It is not a mailbox, and it is not the way to reply to enquiries.

Until you decide on any of that, your website can show `hello@yourbusiness.com.au` as its contact address. People writing to it reach you, and that part works today.

## What you end up with

- `hello@yourbusiness.com.au` (and any others you set up) arrives in the inbox you already check.
- You pay nothing for it.
- Replies still go out from your own inbox's address, until you choose a mailbox or "send as" option.
- If your site shows an email link, ask your assistant to point it at the new address.

If email stops working after a change to your domain, say "my email stopped working" and see the last section of [your-own-domain.md](your-own-domain.md).

*Cloudflare's menus and limits were checked on 14 December 2026. They change, so trust what you see on the screen over what is written here.*
