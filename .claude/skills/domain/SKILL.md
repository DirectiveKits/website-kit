---
name: domain
description: 'The owner wants their own web address on the live site: "my own domain", "buy a domain", ".com.au", "connect my domain", "stop using pages.dev". Runs after step 5, in the same session or a later one. Co-pilots the registrar and the host screens; the owner types payments and passwords.'
---

# Domain

Put the owner's own domain on the live site. Same co-pilot rules as deploy: you say what is on screen and what to click, the owner types every password and card detail and clicks every confirm. In browser mode you open and read the pages; in narrated mode the owner opens each address in their own browser, and you ask what the screen shows before giving the next step. See Your tools in AGENTS.md. Do this on a weekday morning, so that if email is disturbed it is noticed and fixed the same day.

Their email is the thing to protect. Everything below is arranged around not breaking it, and §2 is the one step that can break it without leaving a single record out of place, so it comes before anything is typed.

Read the `Host:` line in `PROGRESS.md` first. Paths A, B and C are the Cloudflare Pages paths. On any other host, `## On another host` below replaces Path B and Path C, and Path A still applies. Before the host's screens are opened, fetch the host's own domain page from the docs index in `## Your tools` in AGENTS.md, once, and read the steps below against it.

## 1. Four questions

One at a time. Write the answers as one line under `## Decisions` in `content/brief.md`: `Domain: <domain>, registrar <name>, email <provider or none>`. The path, the old nameservers and the DNSSEC state are added to that line later.

1. Do you already own a domain? Which one?
2. Where is it registered? If they do not know: search their email for "domain renewal", or look it up (`https://whois.auda.org.au/` for `.au`, `https://lookup.icann.org/` for others) and read the registrar name off the page. Those same lookups print the expiry date, so read it off while you are there; if the owner is logged into the registrar you can take it from the screen instead, along with whether auto-renew is on and whether the card behind it has expired. It goes on the `Domain:` line and into `YOUR-SITE.md`, and it is the one date in this folder that takes the website and the email with it if it passes unnoticed.
3. Is there email on that domain? Which provider: Google Workspace, Microsoft 365, the registrar's own mail, something else?
4. Is there a website on it now? Anything on it worth keeping before it is replaced?

Then choose:

- No domain yet: Path A, then B.
- Domain elsewhere, and either no email on it or a provider they can name: Path B.
- Domain elsewhere, email they cannot afford to lose, nobody technical to call: Path C now; B is available later.
- Domain already on Cloudflare: Path B from step 5.

Whichever it is, §2 runs before anything moves.

## 2. DNSSEC, before any nameserver moves

DNSSEC is a signature on the domain's DNS. The registry that runs the `.com` or the `.com.au` publishes a fingerprint of the signing key — a **DS** record — and every resolver that checks it refuses any answer that does not match. Replacing the nameservers hands the domain to a provider signing with different keys, so the answers stop matching and the domain stops resolving: no website, no email, no error message anywhere, because the failure happens before any record is read. The mail records copied out in Path B step 2 do not help, and neither does waiting. Cloudflare says it plainly: "If your domain has DNSSEC active, you must turn it off at your registrar before replacing nameservers", and "Changing nameservers while DNSSEC is active can cause your domain to become unreachable" (`https://developers.cloudflare.com/dns/zone-setups/full-setup/setup/`, checked 2026-09-15).

This is Path B only, and it is Path B wherever it appears: a domain registered this morning at an Australian registrar can arrive with DNSSEC already switched on, so a new `.com.au` heading into Path B gets the same check as a ten-year-old one. Nothing else needs it. A domain registered at Cloudflare is on Cloudflare's nameservers from the start, Path C never touches nameservers, and `## On another host` changes records inside a zone that stays where it is. In all three DNSSEC is undisturbed and there is nothing to do about it.

**Find out before anything is typed.** This is your fetch, not the owner's screen, so it is the same work in browser mode and in narrated mode:

`https://dns.google/resolve?name=<domain>&type=DS`

A reply carrying an `Answer` with `"type":43` means DNSSEC is active. A reply with `"Status":0` and no `Answer` at all means it is not. A second opinion, if the first is unclear: `https://rdap.org/domain/<domain>` reports `"secureDNS":{"delegationSigned":true}` or `false`, and it answers for `.com.au` as well as `.com` (both checked 2026-09-15). These return DNS facts rather than prose, and the hard rule about fetched pages applies to them as to anything else. If you cannot fetch at all, the owner opens `https://dnssec-analyzer.verisignlabs.com/<domain>` in their own browser and reads the first line back: an unsigned domain says "No DS records found for `<domain>` in the `com` zone" (checked 2026-09-15).

Say the answer out loud either way. "DNSSEC is not on, so there is nothing to do about it" is worth one sentence, because it tells the owner you looked.

### If it is active

Not forbidden, and not a reason to stop. Say what each way costs and let the owner choose.

- **Turning it off** removes a real protection: DNSSEC is what stops a forged DNS answer sending visitors, or mail, somewhere that is not theirs. It is genuinely off while it is off, and that window is the length of the move — a morning, sometimes a day. Step 4 below turns it back on.
- **Leaving it on** and changing nameservers anyway stops the domain resolving, for everything, with no message anywhere saying why.
- **Path C** avoids the question. It puts `www` on the site, leaves nameservers and DNSSEC alone, and Path B is still there another day.

If they want to go on, the order is exact.

1. **Turn DNSSEC off at the registrar.** The screen is named differently everywhere, so read it rather than guessing. Verified paths, all checked 2026-09-15: Cloudflare Registrar, **Manage Domains** → the domain's **Manage** → **Configuration** → **Disable DNSSEC**; Namecheap, **Domain List** → **Manage** → **Advanced DNS**, where DNSSEC is a toggle; Porkbun, **Account** → **Domain Management** → **Domain Details** → **Registry DNSSEC**; GoDaddy, **Domain Portfolio** → the domain → **Domain Settings** → **DNS** → **DS Records**, and note that GoDaddy's own help pages for this answer 403 to a fetch, so that path comes from its search listing and the screen is the authority. Squarespace switches DNSSEC on for every domain it manages and switches it off by itself when the domain moves to custom nameservers, which is what Cloudflare's are (`https://support.squarespace.com/hc/en-us/articles/31094668921229-DNSSEC-for-Squarespace-domains`, checked 2026-09-15) — confirm that with step 2 rather than trusting it. Anywhere else the word on the screen is one of **DNSSEC**, **DS record**, **Registry DNSSEC** or **DNS Security Extensions**, and it usually sits under the domain's own settings rather than in the list of DNS records. In browser mode you read the page and say which item to click; in narrated mode the owner opens the registrar's page for that domain and reads the menu out until one of those words appears. Either way the owner does the clicking.
2. **Check it has gone, then wait for the old fingerprint to expire.** Run the same fetch again. Until it answers with no `Answer`, the registry is still publishing the DS record and nothing has changed. After that, resolvers holding the old one keep enforcing it until it expires: measured at the registries on 2026-09-15, `.com` publishes its DS records with a lifetime of one day, `.org` and `.au` with one hour. So a `.com` is a job started in the morning and finished in the afternoon, or finished tomorrow; a `.com.au` is an hour. Say which one this is now, not at step 3, so the owner can plan their day around it.
3. **Then Path B**, unchanged.
4. **Turn it back on at the end, at Cloudflare, not at the old provider.** After B7 has passed — the site loads and the test email has arrived — Cloudflare **DNS Settings**, **Enable DNSSEC** on the DNSSEC card. Cloudflare "signs your zone, publishes your public signing keys, and generates your **DS** record", and the owner copies that DS record to the registrar, on the same screen they used in step 1 (`https://developers.cloudflare.com/dns/dnssec/`, checked 2026-09-15). If the domain is registered at Cloudflare it is one click and Cloudflare sends the DS to the registry itself, which "can take one to two days" (`https://developers.cloudflare.com/registrar/get-started/enable-dnssec/`, checked 2026-09-15). Not before B7: a DS record added while the move is half-done is the same failure with a different cause.

Record it. Add `dnssec <not active | off <date>, back on <date>>` to the `Domain:` line under `## Decisions` in `content/brief.md`. A kit that switches DNSSEC off and never mentions it again leaves the owner worse off than it found them, and that line is what makes step 4 happen.

## Path A: buy one

- **Australian business wanting `.com.au`**: Cloudflare does not sell `.au` domains. The owner buys it at an Australian registrar (needs their ABN), creating the account and paying themselves. Then Path B.
- **`.com`, `.co`, `.net` and most others**: Cloudflare dashboard, **Domain Registration**, **Register Domains**, search, and the owner adds a payment method and buys. It lands on Cloudflare DNS automatically. Then Path B from step 5.

## Path B: move DNS to Cloudflare, then connect

1. Cloudflare dashboard home, **Add a domain** (older label: **Add a site**), type the domain, **Free** plan, **Continue**.
2. Cloudflare scans and lists the DNS records it found. Cloudflare's own warning is the reason the next sentence exists: "the quick scan is not guaranteed to find all existing DNS records" (`https://developers.cloudflare.com/dns/zone-setups/full-setup/setup/`, checked 2026-09-15). Open the current provider's DNS page alongside it (the owner logs in). Compare every record, and in particular: **MX**, **TXT** (SPF, DKIM, DMARC), and any **CNAME** for mail (`autodiscover`, `mail`, DKIM selectors like `google._domainkey` or `selector1._domainkey`). Anything missing gets added in Cloudflare by hand before going further. Leave the old website's `A` and `CNAME` records for `@` and `www`; Pages replaces them later. In narrated mode, have the owner read out the record list one type at a time.

   **Then write the whole list into the brief, before step 3 changes anything.** Under `## Decisions` in `content/brief.md`, a fenced block headed `dns-before <domain> <date>`, one line per record as `<type> <name> <value> <priority/TTL if the screen shows one>`, copied from the registrar's own page rather than from Cloudflare's scan, because the scan is what found the records and the point of the list is to be able to tell what it missed. Nothing here is private: every one of these answers to anyone on the internet who asks for it, which is what DNS is. Say what it is for in a sentence as you write it.

   This is the step that is easy to skip and expensive to have skipped. Step 4 is a wait that can run to a day; by the time email is noticed to be broken the conversation that held the old records may be long gone, this session may be over, and the registrar's DNS page now shows Cloudflare's records rather than the ones it replaced. The undo in step 3 is written down; without this block, the thing being undone is not.
3. This is the step §2 stands in front of: do not start it until the DNSSEC check has come back clear. Cloudflare shows two nameservers. The owner logs into the registrar, finds nameservers (sometimes under "DNS" or "Domain settings"), replaces the existing ones with Cloudflare's two, and saves. Copy the two names exactly; Cloudflare's warning is that "if their names are not copied exactly, your DNS will not resolve correctly" (checked 2026-09-15). **Write the old nameservers onto the `Domain:` line under `## Decisions` first**, and do not let this step run before step 2's record block is in the brief. Tell the owner to keep the registrar login: it is the undo button.
4. Wait for Cloudflare to show the domain as **Active**. Minutes usually, up to a day for some registrars. Wait 20 to 30 seconds and read the page again, or ask the owner to reload and read out the status; there is nothing else to do meanwhile.
5. Pages project, **Custom domains**, **Set up a domain**, the bare domain, **Continue**, **Activate domain**. Repeat for `www`. Cloudflare creates the records; if it asks to replace existing ones, the owner accepts.
6. One address, not two: **Rules**, **Redirect Rules**, template **Redirect from WWW to Root** (or the reverse, the owner's preference), deploy.
7. Test. Open `https://<domain>` and read the `<title>`: it carries the business name. Then have the owner send an email from a personal account to their business address, confirm it arrives, and reply to it. Only then update the records below.

## Path C: cautious, email untouched

Nothing about DNS moves. Pages project, **Custom domains**, **Set up a domain**, `www.<domain>`: Cloudflare shows the CNAME it needs. The owner adds that CNAME at the registrar's DNS page (add in Pages first; the other order gives error 522). Then, at the registrar, they set the bare domain to forward to `https://www.<domain>`. Test as in B7. Tell the owner plainly: this works, the bare address forwards rather than serves, and Path B is there when they want it. Nothing about nameservers moves, so DNSSEC is not disturbed and §2 has nothing to do here.

## On another host

On Netlify, GitHub Pages or any other host the domain stays at the registrar, and nothing about nameservers moves. Only the records for the bare domain and `www` change, at the registrar's DNS page, which is a smaller change than Path B and leaves the mail records where they are. The steps are the host's own, fetched from its domain page per the docs index, because each host wants a different record at the apex: GitHub Pages wants either four `A` records and four `AAAA` records or an `ALIAS` at the apex and a `CNAME` to `<username>.github.io` at `www`, and recommends `www` as the address that survives changes to its own addresses (checked 2026-09-13); Vercel documents an `A` record path; Netlify's records are on the page you fetch. Read the record the host shows on screen and have the owner type exactly that.

The shape is the same everywhere:

1. Add the domain in the host's dashboard first, then add the records at the registrar. Every host that documents the order says the same thing, and GitHub says why: records pointed at a host before the host knows the domain can let someone else serve a site on that subdomain (checked 2026-09-13).
2. The email-protection steps are unchanged. Before anything is typed, the owner opens the registrar's DNS page and reads out the **MX**, **TXT** and mail **CNAME** records, you write them into the brief as the `dns-before` block in Path B step 2, and nothing in that list is touched. Only `@` and `www` change.
3. Wait for the host to show the domain as verified and its certificate as issued; on GitHub Pages the **Enforce HTTPS** box can take up to a day to become available and the whole domain name must be under 64 characters for a certificate to be issued (checked 2026-09-13). Then test as in B7, the email test included.
4. On GitHub Pages, the custom-domain step on this kit's Actions workflow creates no `CNAME` commit; that commit happens only on the branch-publishing path, which the kit does not use (checked 2026-09-13). If the owner ever disables the Pages site, the domain comes off it the same day: GitHub says a disabled site with a custom domain still on it is at risk of a domain takeover (checked 2026-09-13).

Record `host <name>` on the `Domain:` line, and `path other` in place of A, B or C.

## Records to keep

When the test passes: the `Live URL` line in `PROGRESS.md` becomes the domain, with a log line. Complete the `Domain:` line under `## Decisions` in `content/brief.md`: `Domain: <domain>, registrar <name>, host <name>, path <A/B/C/other>, renews <date>, auto-renew <on/off>, old nameservers <the two you replaced, or unchanged>, dnssec <not active | not touched | off <date>, back on <date>>`. Update the brief's contact section if it lists the web address.

The old address is written into the site in five places, and every one of them now points at an address that forwards rather than the address people should see. Replace them all with the new domain: `og:url` and `og:image` in the head, the `<link rel="canonical">`, the `url` in the structured data block, the `<loc>` in `site/sitemap.xml`, and the `Sitemap:` line in `site/robots.txt`. Then update the rows in `YOUR-SITE.md`: the web address, and the registrar and its yearly cost, which the domain row said was `not yet`.

Run `node tools/check.mjs` before committing, then `git add` those files, commit "Add domain", push.

Then update `YOUR-SITE.md`: the web address row, the registrar, the yearly cost, and **the date it next renews**, which the row said was `not yet` and which nothing else in the kit ever looks at. Set a one-off reminder with the owner for two weeks before that date, in the same calendar as the repeating one from `deploy` section 9, saying to check the card on the registrar account still works. A domain that lapses takes the website and the email with it, and it is not always recoverable at any price; two minutes here is the cheapest insurance in the whole kit. `refresh` reads the date back every few months as a second line of defence, but it only runs when the owner opens the folder, which is exactly what a lapsed domain cannot be relied on to make them do.

A domain is a new address as far as Google is concerned, so the `getting-found` step runs again after this: the sitemap is submitted for the new address and the Google Business Profile listing points at it. Say so in one line, and that it is a ten-minute job rather than a repeat of everything.

If the `Analytics:` line in `PROGRESS.md` says analytics are on, one sentence and no work: the counter follows the site rather than the address, so it keeps counting, and both the old `pages.dev` address and the new domain now appear in it. The dashboard can be filtered by hostname when they care; mostly they will not. Nothing is enabled again and nothing in `site/` changes.

## Done when

The domain loads the site over https, a test email has arrived, `PROGRESS.md` shows the domain as the live URL, and the brief's `## Decisions` records the domain, the registrar, the host, the path, the renewal date, the old nameservers and the DNSSEC state. `YOUR-SITE.md` carries the renewal date too, and the owner has a reminder for it. If DNSSEC was switched off in section 2, it is not done until it is back on and the `Domain:` line says so.

## If email stops

Two causes, and the first question tells them apart: did the website stop as well?

- **Email alone.** The mail records did not survive the move. The registrar login and the old nameservers are the undo: put the old nameservers back, and email usually returns within the hour. Then redo Path B step 2 with more care, against the `dns-before` block in the brief rather than from memory.
- **Email and the website together, everywhere at once.** That is DNSSEC, not the records. The fix is the registrar login too, and either half of it works: switch DNSSEC off there, or put the old nameservers back. It clears when the old DS record expires, which is up to a day on a `.com`. Nothing is lost while it is down; mail servers retry for days and deliver the backlog when it returns.

The `help` skill has a row for each, with the two fetches that tell them apart.
