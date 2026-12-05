# Putting the site online with Netlify

Cloudflare Pages is the host this kit recommends, and Netlify is the one to choose instead when you want an enquiry form built into the host, or for a reason of your own. Either is fine; the point of this page is that you choose knowing what each costs.

This page is different from [deploy-cloudflare.md](deploy-cloudflare.md) in one way, and it is worth knowing before you choose. Cloudflare Pages is the host this kit walks: there is a written step for every screen, in the order you meet them. Netlify is documented but not yet walked. Everything below was checked against Netlify's own pages on 2026-09-13 and is as reliable as anything in the Cloudflare guide, but there is no screen-by-screen script here, because the kit only writes steps down once somebody has been through the dashboard with a real account, and Netlify's is partway through renaming "site" to "project" while this is written.

So if you choose Netlify, you and your assistant read Netlify's screens together as you go, with the facts below and Netlify's own documentation open. It works, it is slower, and your assistant will name a button wrong before it names it right; it reads the screen, or asks you to read it out, and corrects itself. That is what it costs. The form further down is most of what you get for it.

Before you start: your website is saved to GitHub (your assistant does this with you), and you have a Netlify account. The free plan needs no card; Netlify asks for a payment method only on the paid plans (checked 2026-09-13).

## Your address

Your site will live at `name.netlify.app` until you add your own domain. Your assistant agrees the name with you before anything is typed, with a fallback in case the first is taken.

## What the free plan is, in Netlify's words

Netlify's free plan is welcome for a business site, and it says so in writing: "On the Free plan, you can deploy commercial projects, personal sites, or other creative explorations you want to share on the web" (Netlify's blog post introducing the free plan, checked 2026-09-13). It is the one host in the kit's research that says that outright.

Since 4 September 2025 every new account is on credit-based pricing (checked 2026-09-13), and this is the thing to understand before choosing it:

- The free plan is **300 credits a month**, a hard limit. The credits are shared across everything on the account: every site, every production deploy, all bandwidth, all requests.
- A **production deploy costs 15 credits**. Bandwidth costs **20 credits a gigabyte**. Requests cost 2 credits per 10,000. Form submissions cost nothing. Deploy previews, branch deploys, failed deploys and rollbacks cost nothing (checked 2026-09-13).
- Netlify warns you by email and in the dashboard at 50%, 75% and 100% (checked 2026-09-13).
- When the credits are used up, in Netlify's words: "all of your web projects (sites/apps) are paused and visitors to your web projects will find a `Site not available` page at each of your web project's URLs." A paused project stops receiving visitors and form submissions, and all deploys pause too. The free plan cannot buy more credits; the two ways back are to upgrade to a paid plan or to wait for the credits to refresh at the start of the next billing cycle, when the projects resume on their own (checked 2026-09-13).
- Netlify's subscription agreement reserves the right to change or discontinue the free tier and to shut down free-tier projects without notice, and says free-tier projects have no service level commitment (checked 2026-09-13).

**What lifts the ceiling:** the **Personal plan at US$9 a month**, 1,000 credits with automatic recharge, or Pro from US$20 a month. Prices are in US dollars with no currency selector; whether Australian GST is added was not stated on Netlify's pages when checked (2026-09-13). Once the site is the real presence of a business, the paid plan is what makes the pause impossible, and that is a cost the owner weighs against a form that is free and unlimited.

Two things follow for a site on the free plan, and your assistant does both:

- **Read the balance, do not count.** The credits are shared across everything on the account, so a running tally in a file would be false confidence. Before every production deploy your assistant reads the account's current credit balance in the dashboard's usage page and says the number.
- **Batch, test locally, use previews.** Every change is checked in the local preview and by `node tools/check.mjs` before it is pushed, several small changes go out as one push where that is sensible, and a deploy preview, which costs nothing, is used to look at a change on Netlify before it goes to production.

## Connect

Netlify connects to GitHub through a GitHub App. Netlify's page says it asks only for the permissions it needs, that you can grant it access to specific repositories only, and that it uses limited-scope tokens that expire after an hour rather than deploy keys (checked 2026-09-13). Netlify does not publish the permission list itself, so your assistant reads the consent screen aloud with you rather than telling you in advance what it says. Choose the specific-repositories option and pick your website's repository.

Nothing on Netlify's pages describes it writing to your repository; it comments on pull requests and reports commit checks (checked 2026-09-13).

**No GitHub account yet?** Netlify Drop at `https://app.netlify.com/drop` publishes a folder dragged onto the page. You can deploy first and claim the site by signing up later; until you claim it the address is protected by a temporary password. Deploys under 50 MB work best, and single files over 10 MB may stick. Whether an unclaimed Drop site expires, and whether a Drop site can later be linked to GitHub or a custom domain, is not documented (checked 2026-09-13), so Drop is for seeing the site live today, and the connected path is the one the update loop needs.

## Settings

For a site that needs no build, Netlify's own guidance is: build command blank, publish directory the folder holding `index.html`, which here is `site`, base directory blank (checked 2026-09-13). If the generator is on, the `Build` line in `PROGRESS.md` says so and the build command and publish directory come from `docs/generators.md`.

**Node.** Netlify's build image defaults to Node 24 on Ubuntu 24.04 (checked 2026-09-13). A `.node-version` file at the top of the repository pins the version and overrides the dashboard setting; the kit carries one when the generator is on, and the same file pins Cloudflare too.

## Wait, then check

The deploy runs and shows its log. When it shows published, open the `netlify.app` address: the `<title>` carries your business name. Then the first check on your own phone.

From then on, every time your assistant saves a change to GitHub, Netlify publishes it, and each of those is a production deploy at 15 credits.

## If a deploy fails

A failed deploy costs nothing and the previous version stays live (checked 2026-09-13). Open the deploy, read the log; the usual cause is a setting, so check the publish directory is `site` and the build command is blank. Netlify's pages did not describe the failed-deploy screen itself when checked, so your assistant reads the screen with you rather than a script.

## Going back to an earlier version

Rolling back to an earlier production deploy from the deploys list costs nothing (checked 2026-09-13). As on Cloudflare, that changes what is live, not your files; say "undo that" to your assistant as well so the two match. See [rollback.md](rollback.md).

**One warning from Netlify's own deploy skill:** if a deploy is ever pushed by hand from the command line to a site that is connected to GitHub, "The next push to the production branch silently replaces your hand-shipped deploy" (checked 2026-09-13). This kit never deploys by hand; every change goes through GitHub, so nothing is replaced by surprise. If a `.netlify` folder ever appears in the project, it belongs in `.gitignore`.

## The form

This is the reason most people choose Netlify. Form detection is switched on once, in the dashboard (**Forms**, **Enable form detection**), and forms are detected at the next deploy. The form is plain HTML with no script:

```html
<form name="contact" method="POST" data-netlify="true">
  <p><label>Your name <input type="text" name="name" /></label></p>
  <p><label>Your email <input type="email" name="email" /></label></p>
  <p><label>Message <textarea name="message"></textarea></label></p>
  <p><button type="submit">Send</button></p>
</form>
```

Netlify reads the built HTML, strips the `data-netlify` attribute and adds a hidden field of its own (checked 2026-09-13). On credit-based plans forms are free and unlimited. Submissions appear in the Forms tab and export as CSV; spam filtering is Akismet, with an optional reCAPTCHA. A paused project stops receiving submissions, and the form's endpoint is Netlify's, so moving host later means rebuilding the form; the submissions export first (checked 2026-09-13). [enquiries.md](enquiries.md) has the whole answer on forms, including what the privacy page must say once there is one.

## Redirects, the 404 page, addresses

- `_redirects` goes in the publish directory, `site/`, one rule per line, `#` for comments, first match wins. A line without a status code is a 301 on Netlify, and 307 is not supported, which is why the kit writes a code on every line (checked 2026-09-13).
- `_headers` goes in the same folder and applies to files Netlify serves itself (checked 2026-09-13).
- A `404.html` in the publish directory is picked up automatically for any address that does not exist; no rule is needed (checked 2026-09-13).
- Netlify matches `/about` against `about.html` and `about/index.html`. Whether `/about` and `/about/` redirect to one form is governed by a setting called Pretty URLs, on by default, which Netlify's own documentation does not describe; the description is in its support forum, where Netlify staff call its side effects undocumented (checked 2026-09-13). The kit's site shape, a folder with an `index.html` for every page and every internal link ending in `/`, works with it either way. Your assistant reads how the live site actually answers rather than assuming.

## Your own domain

The domain stays where it is registered; nothing about nameservers moves. Your assistant fetches Netlify's own domain page and reads the records it wants for the bare domain and for `www`, and you add them at your registrar after the domain has been added in Netlify. Your email records are not touched. See [your-own-domain.md](your-own-domain.md) and the `domain` skill's section on other hosts.

## Not documented

Three things Netlify's pages did not answer when checked (2026-09-13), so your assistant reads the screen rather than promising: the exact wording of the GitHub consent screen, what the failed-deploy screen looks like, and whether Australian GST is added to the US-dollar price. Netlify publishes no list of its edge locations, so Australian coverage is probable but not stated.

## Going further

Netlify publishes an official skill for assistants, `netlify-skills`, with tagged releases. It is optional and never a prerequisite; [integrations.md](integrations.md) says what it does, how to install it in either assistant, how to refresh it and how to remove it. Without it, your assistant works from Netlify's own documentation index at `https://docs.netlify.com/llms.txt`, which is where anything this page does not answer is written down.
