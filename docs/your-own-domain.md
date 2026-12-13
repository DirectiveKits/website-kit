# Your own web address

Your site lives at `something.pages.dev`. It works, it is free, and it is fine to share. When you want `yourbusiness.com.au` instead, this is the page. Do it on a weekday morning, when you have an hour and nobody is waiting on your email.

Open your `website` folder in your assistant and say **"I want my own domain."** It asks four questions, works out which of the three situations below is yours, and then reads the screens with you the same way it did for Cloudflare. You type every password and every card detail; your assistant never does.

## The one thing to protect

If your domain already carries your email, moving it carelessly can stop your email. Your assistant checks the mail records before anything changes and keeps a note of how to put things back. Even so: do it in the morning, send yourself a test email at the end, and keep your login for wherever the domain is registered.

## The lock on the door, and why it has to come off first

Some domains have DNSSEC switched on. It is a signature that proves a DNS answer really came from you, and it is a good thing to have. Several registrars now switch it on for every domain they sell without mentioning it, so plenty of owners have it and do not know.

It matters here for one reason. The signature is checked against a fingerprint held by the registry that runs `.com` or `.com.au`. Move your domain's nameservers while that fingerprint is still there and the two stop matching, so the whole domain stops working — website and email together, on every device and every network, with no error message anywhere to explain it. It is the one failure in this process that copying your records across does not prevent, because the refusal happens before any record is read.

Your assistant checks for this before anything moves. It can see it from outside without logging in to anything, and it will tell you either way. If it is on, the order is: switch it off at your registrar, wait for that to take effect, move the nameservers, then switch it back on at Cloudflare once your site and your test email have both worked. The wait is up to a day on a `.com` and about an hour on a `.com.au`, so it is worth knowing which you have before you start.

Two honest things about that. The protection really is off in between, for as long as the move takes. And situation 3 below avoids the whole question, because it never touches your nameservers.

## The three situations

**1. You don't have a domain.** For `.com.au` you buy it from an Australian registrar; you'll need your ABN. For `.com` and most others you can buy it inside Cloudflare, which is also where your site lives. Either way, about ten minutes, then situation 2.

**2. You own a domain somewhere else.** Your assistant moves its DNS (the address book that says where your email and website live) to Cloudflare, checks the email records match, then attaches the domain to your site. Twenty to thirty minutes of clicking, then a wait of anything from minutes to a day while the internet catches up.

**3. You own a domain, it carries email you can't afford to lose, and you'd rather touch nothing.** There is a cautious version: `www.yourbusiness.com.au` points at the site and the bare address forwards to it. Your email setup is not touched at all. You can do the full version later.

## Afterwards

Your site answers at your own address, the old `pages.dev` address keeps working as a spare, and updates work exactly as before: tell your assistant what to change, it goes live in about a minute.

Want email at your own address, like hello@yourbusiness.com.au? See [business-email.md](business-email.md).

## If email stops

Say "my email stopped working" to your assistant. It will walk you through putting the old settings back at your registrar, which usually restores email within the hour, and then try again more carefully.

If the website stopped at the same time, say **"the website and my email have both stopped"** instead. That is a different cause with a different fix, and your assistant has a check that tells the two apart in about a minute. Either way the undo is at your registrar, which is why you keep that login. Nothing is lost while it is down: mail sent to you keeps being retried for several days and arrives when the domain answers again.
