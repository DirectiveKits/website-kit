# Putting the site online with Cloudflare Pages

Your assistant walks you through this at step 5; this page is the same steps for reading on your own. If your assistant cannot see your browser, this page is what it reads out to you, one step at a time. Cloudflare's dashboard changes wording now and then, so read the screen and look for the closest match.

Before you start: your website is saved to GitHub (your assistant does this with you), your Cloudflare account is at least two days old (Cloudflare sometimes holds a brand-new account back from publishing for a day or two, as protection against abuse), and you are logged in at dash.cloudflare.com.

## Pick your address first

Your site will live at `name.pages.dev` until you add your own domain (see the end of this page). Lowercase letters, numbers and hyphens, and one nobody else has taken. This name is permanent: Cloudflare's own page says a `pages.dev` address cannot be modified after creation (checked 2026-09-13), so changing it later means deleting the project and redoing this page. Pick something sensible now, with a backup in case the first is taken, and settle it before you type it. It does not need to be perfect: once your own domain is on the site, this address is just a spare.

One other thing that is settled at creation. The project you make on this page is connected to GitHub, which is what lets every change publish itself. Cloudflare also offers a drag-and-drop kind of project, for someone with no GitHub account, and its page says a project connected to Git cannot later be switched to drag-and-drop without recreating it (checked 2026-09-13). The connected kind is the one this kit needs; if you would rather drag a folder in today, you are making a different project, and it will not update itself when your assistant saves a change.

## Pages, not Workers, and why

Halfway through the next section Cloudflare will suggest you start a new
project with **Workers** instead of **Pages**. You can. We send you to Pages
anyway, and it is worth thirty seconds to know why, because the screen is
going to argue with you.

Pages has one button that connects a GitHub repository and publishes it, and
that is the whole job here: your site is four files with nothing running
behind it. The Workers route to the same result asks you to add a
configuration file to your repository, through a pull request you then have to
merge. It is not hard, it is just several more steps and a new vocabulary, for
an identical website on the same network at the same price of nothing.

Cloudflare is putting its new work into Workers and Pages is stable rather
than growing, so this may change. It will not break what you have: existing
Pages projects keep publishing, and if you ever want to move, your site is
four static files that any host will take. If you would rather use Workers
today, you can, and your assistant will follow the screen with you. Expect
the extra pull request step.

## Connect

1. In the left menu, click **Workers & Pages**.
2. Click **Create application** (sometimes just **Create**).
3. Choose the **Pages** tab, then **Connect to Git** (it may say **Import an existing Git repository**).
4. Click **GitHub**, then **Add account** if asked. GitHub opens and asks to install the "Cloudflare Workers and Pages" app.
5. Choose **Only select repositories**, pick your website's repository, click **Install & Authorize**. You are sent back to Cloudflare.
6. Select your repository and click **Begin setup**.

## Settings

Check the `Build:` line in `PROGRESS.md` first. `static`, or no Build line,
uses the ready-made files in `site`. `astro <version>` means the optional
generator is on: Cloudflare must build those pages and publish `dist` instead.
Your assistant can check the line with you.

| Field | Value |
|---|---|
| Project name | the address you picked |
| Production branch | `main` |
| Framework preset | leave blank (**None**) |
| Build command | `exit 0` for static; `npm run build` for Astro |
| Build output directory | `site` for static; `dist` for Astro |
| Root directory, environment variables | leave alone |

For Astro, make sure `.node-version` at the project root is committed and
saved to GitHub. It tells Cloudflare to use the Node version recorded by the
kit when the generator was turned on. Keep that version rather than choosing
a new one in the dashboard. Build locally with `npm run build` before
publishing, and do not edit `dist`: each build replaces it.

Click **Save and Deploy**.

## Wait, then check

The page shows the deployment running. It usually takes under a minute. When it shows success, click **Continue to project**, then the `.pages.dev` link. That is your website, live, for anyone in the world.

From now on, every time your assistant saves a change to GitHub, Cloudflare publishes it by itself in about a minute. You never need to come back here for routine updates.

## What the free plan allows

Everything this kit builds. Cloudflare's own pricing page says requests to static assets are free and unlimited on the free plan, so there is no monthly figure for visitors or bandwidth to run over, nothing pauses, and there is no upgrade to buy (checked 2026-09-13). Builds are the one thing counted, at 500 a month, and a build that fails leaves the previous version live.

One line in Cloudflare's terms to know about: a website on the free plan may not process or collect credit card details (checked 2026-09-13). A contact form is fine; a payment form is not. If you ever want to take payment, it lives on a service built for that, and your site links to it, which is what [enquiries.md](enquiries.md) says about forms and bookings anyway.

## If a deployment fails

**Deployments**, click the failed one, read the log. The usual cause is a
setting: open **Settings → Builds**, then check the `Build:` line in
`PROGRESS.md` against the Settings table above. Static uses `exit 0` and
`site`; Astro uses `npm run build` and `dist`, with the committed
`.node-version` file. Save, then use the three-dot menu on the deployment to
**Retry deployment**.

## Going back to an earlier version

**Deployments → All deployments**, find a good one, three-dot menu, **Rollback to this deployment**. That changes what is live, not your files; ask your assistant to "undo" as well so the two match. See [rollback.md](rollback.md).

## Later: your own domain

When you are ready for `yourbusiness.com.au` instead of `yourbusiness.pages.dev`, see [your-own-domain.md](your-own-domain.md). Your assistant does it with you; say "I want my own domain".

## Other hosts

Cloudflare Pages is the host this kit recommends, and it is not the only one your site will run on. If you would rather use Netlify, which has a built-in enquiry form, see [deploy-netlify.md](deploy-netlify.md); for what any other host allows, in its own words, see [hosts.md](hosts.md). Cloudflare is the only one written out screen by screen: the Netlify page carries its costs and its gotchas but not a walkthrough, and on Netlify or any other host you and your assistant read its screens together as you go. The facts on this page were checked against Cloudflare's own pages on 2026-09-13, and your assistant re-reads those pages before this step in case a label or a limit has moved.
