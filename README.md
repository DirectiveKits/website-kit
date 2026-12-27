# Directive Website Kit

**Build and keep a website with your AI coding agent, as plain files you own.**

Start with a business page, a product story or a tool your visitors can use. [Assemble a speaker](https://directivekits.com/examples/showcase/#engineering), [find a coffee and brew it](https://directivekits.com/examples/interactive/#flavours) or [try the illustrated trade site](https://directivekits.com/examples/brochure/). The examples also work locally.

**[One brief, three working sites](https://directivekits.com/concepts/).** Try the same business as a coastal print, a type poster or a technical drawing. On your computer, run `node tools/concepts.mjs demo` and open the file it prints. Your assistant can [make the same comparison from your own copy](docs/concepts.md) and turn your pick into a site with no JavaScript or outside services.

This is a guided kit for Claude Code, the Claude desktop app and Codex. It is free and open source (MIT). Ten distinctive designs are included. A checker runs in a real browser before anything is published. When you want to change the hours next month, you open the same folder and say what changed.

**Already have a Website Studio ZIP?** [Bring your draft into this kit](docs/studio.md). Your words and colours carry over. The checker looks for fictional details on every page before you publish.

![An edit to a headline in the Tempo design, its browser check and the previous version restored.](docs/demo.gif)

## Three tiers, one checker

`tools/check.mjs` holds your site to the tier you chose. The tier sets how much script and style the site may carry and which extra checks apply. Every tier still gets the basic checks: contrast, layout on a phone, leftover sample content, broken links.

- **Brochure** (the default): fast sites with no JavaScript, for local businesses and services. This is what the ten designs are.
- **Showcase** (`node tools/check.mjs --tier showcase`): bold art direction, expressive type and scroll stories, with self-hosted motion. Anything that moves needs a reduced-motion path, nothing may flash, and the page has to stay readable with JavaScript off.
- **Interactive** (`node tools/check.mjs --tier interactive`): calculators, explorers, configurators and canvas scenes that run in the browser, with larger but fixed weight budgets, named controls, and animation that pauses when nobody can see it.

There is no server behind any of them. The site stays static files, with no third-party code loaded when someone visits.

## What you get that a plain starter does not

- **Twelve workflow skills** that take you from nothing to live and keep the site true afterwards: start, discover, build, review, deploy, update, then pages, domain, getting-found, refresh, help and update-kit.
- **Seven craft skills** for sites that need to look like someone decided: `art-direction` (a written visual thesis, palette and banned list before any CSS), `reference-board` (what you admire, taken apart into rules), `concepts` (two or three genuinely different options to pick from), `scroll-story`, `kinetic-type`, `motion-preferences` and `visual-review` (an honest critique, two rounds, then stop).
- **Ten designs**, each with a point of view: trades, cafés, gyms, farms, bands, landscapers, wine bars, barbers, pet care, and allied health and other booked-appointment practices. They look finished before you have a single photograph. See them at [directivekits.com/designs](https://directivekits.com/designs/).
- **Checks that run in a real browser**, not a guess: contrast against the paint actually behind the text, layout on a phone, leftover sample content, broken links, and a few things an eager assistant will ship happily if nobody looks.
- **A change loop you can trust months later.** Preview on your laptop, run the checks, then publish. If a change goes wrong, say "undo that." Every version is kept in a GitHub repository that belongs to you.
- **Accounts in your name.** GitHub and Cloudflare (or another host you choose) are yours. Hosting on Cloudflare's free plan costs nothing. If this project disappeared tomorrow, your site would keep working.

It is not a website builder you log into, and it is not a prompt pack. It is a folder of guidance, designs and tools that stays on your computer. The checks catch broken things; they cannot promise how your site will do in search or with visitors.

## First command

The simplest path is to use this repository as a GitHub template (the green **Use this template** button). Make your copy **private**: it will hold your working notes and original photos, which can carry the place they were taken. The website itself lives in `site/` and is what gets published.

Or, in a terminal:

```bash
git clone https://github.com/DirectiveKits/website-kit.git my-site
cd my-site
```

Open that folder in Claude Code (or Codex) and send this message:

> Read AGENTS.md and begin with the start skill.

Your assistant reads `PROGRESS.md`, tells you which step you are on, and takes it from there. There are six steps to a live website: start, discover, build, review, deploy, update. More pages, your own web address, and getting found on Google wait until you want them.

A start guide with a picture of every screen is at [directivekits.com/kits/website/start](https://directivekits.com/kits/website/start/). [docs/getting-set-up.md](docs/getting-set-up.md) is the same thing without the pictures.

## What you need first

Be plain about this: the first half hour is the hardest part, especially if you do not usually use a terminal.

- A computer (Windows or a Mac).
- [Claude Code](https://code.claude.com/docs/en/overview) with a Claude Pro plan, or Codex. The kit also works inside the Claude desktop app.
- [Node.js](https://nodejs.org) 20 or newer (the LTS button is the right one).
- Git, which Windows does not always include.
- A free [GitHub](https://github.com) account, and a free [Cloudflare](https://dash.cloudflare.com) account (or another host; see [docs/hosts.md](docs/hosts.md)). Cloudflare can involve a short waiting period, so do the accounts a day or two before you want to go live.

If you get stuck, tell your assistant what you can see on the screen first. Then search or ask in [GitHub Discussions](https://github.com/DirectiveKits/website-kit/discussions), or see [the stuck page](https://directivekits.com/stuck).

## The ten designs

<table>
  <tr>
    <td align="center" valign="top" width="33%">
      <a href="https://directivekits.com/designs/bold-trade/preview/"><img src="https://directivekits.com/designs/bold-trade/phone.webp" width="150" alt="Bold Trade design on a phone"></a><br>
      <strong>Bold Trade</strong><br>
      Trades, mechanics, removals, emergency call-outs<br>
      <a href="https://directivekits.com/designs/bold-trade/preview/">Live preview</a>
    </td>
    <td align="center" valign="top" width="33%">
      <a href="https://directivekits.com/designs/warm-local/preview/"><img src="https://directivekits.com/designs/warm-local/phone.webp" width="150" alt="Warm Local design on a phone"></a><br>
      <strong>Warm Local</strong><br>
      Cafés, bakeries, florists, salons, bookshops<br>
      <a href="https://directivekits.com/designs/warm-local/preview/">Live preview</a>
    </td>
    <td align="center" valign="top" width="33%">
      <a href="https://directivekits.com/designs/tempo/preview/"><img src="https://directivekits.com/designs/tempo/phone.webp" width="150" alt="Tempo design on a phone"></a><br>
      <strong>Tempo</strong><br>
      Gyms, martial arts, run clubs, dance and swim schools<br>
      <a href="https://directivekits.com/designs/tempo/preview/">Live preview</a>
    </td>
  </tr>
  <tr>
    <td align="center" valign="top" width="33%">
      <a href="https://directivekits.com/designs/field/preview/"><img src="https://directivekits.com/designs/field/phone.webp" width="150" alt="Field design on a phone"></a><br>
      <strong>Field</strong><br>
      Florists, farm gates, markets, growers, nurseries<br>
      <a href="https://directivekits.com/designs/field/preview/">Live preview</a>
    </td>
    <td align="center" valign="top" width="33%">
      <a href="https://directivekits.com/designs/marquee/preview/"><img src="https://directivekits.com/designs/marquee/phone.webp" width="150" alt="Marquee design on a phone"></a><br>
      <strong>Marquee</strong><br>
      Bands, DJs, event hire, mobile bars, food trucks<br>
      <a href="https://directivekits.com/designs/marquee/preview/">Live preview</a>
    </td>
    <td align="center" valign="top" width="33%">
      <a href="https://directivekits.com/designs/groundwork/preview/"><img src="https://directivekits.com/designs/groundwork/phone.webp" width="150" alt="Groundwork design on a phone"></a><br>
      <strong>Groundwork</strong><br>
      Landscapers, builders, renovators, paving, fencing<br>
      <a href="https://directivekits.com/designs/groundwork/preview/">Live preview</a>
    </td>
  </tr>
  <tr>
    <td align="center" valign="top" width="33%">
      <a href="https://directivekits.com/designs/late-table/preview/"><img src="https://directivekits.com/designs/late-table/phone.webp" width="150" alt="Late Table design on a phone"></a><br>
      <strong>Late Table</strong><br>
      Wine bars, small restaurants, bistros, pubs<br>
      <a href="https://directivekits.com/designs/late-table/preview/">Live preview</a>
    </td>
    <td align="center" valign="top" width="33%">
      <a href="https://directivekits.com/designs/ink/preview/"><img src="https://directivekits.com/designs/ink/phone.webp" width="150" alt="Ink design on a phone"></a><br>
      <strong>Ink</strong><br>
      Barbers, tattoo studios, record shops, bike shops<br>
      <a href="https://directivekits.com/designs/ink/preview/">Live preview</a>
    </td>
    <td align="center" valign="top" width="33%">
      <a href="https://directivekits.com/designs/whistle/preview/"><img src="https://directivekits.com/designs/whistle/phone.webp" width="150" alt="Whistle design on a phone"></a><br>
      <strong>Whistle</strong><br>
      Dog groomers, vets, pet sitters, kennels, trainers<br>
      <a href="https://directivekits.com/designs/whistle/preview/">Live preview</a>
    </td>
  </tr>
  <tr>
    <td align="center" valign="top" width="33%">
      <a href="https://directivekits.com/designs/daybook/preview/"><img src="https://directivekits.com/designs/daybook/phone.webp" width="150" alt="Daybook design on a phone"></a><br>
      <strong>Daybook</strong><br>
      Physios, osteos, podiatrists, psychologists, dentists, bookkeepers<br>
      <a href="https://directivekits.com/designs/daybook/preview/">Live preview</a>
    </td>
  </tr>
</table>

You do not have to use one. They are there so you are never starting from a blank page. Use one as it is, take one as a starting point, start from a website you already have, or describe something of your own. The same checks run either way.

## Keeping it changing safely

Open the folder in your assistant any time and say what you want changed. It edits, shows you a preview, saves a version, and your host publishes it in about a minute.

- To go back, say **undo that**. See [docs/rollback.md](docs/rollback.md).
- When the business outgrows one page, say what you need. See [docs/pages.md](docs/pages.md).
- For `yourbusiness.com.au` instead of the free address, say **I want my own domain**. See [docs/your-own-domain.md](docs/your-own-domain.md).
- To be found on Google, say **get me found**. For most local businesses, a [Google Business Profile](https://www.google.com/business/) matters more than the website in the first year. For a fuller list, including getting quoted by AI search, see [the SEO and GEO checklist](docs/seo-geo-checklist.md).

`YOUR-SITE.md` appears when you go live. It is your own page: what you own, where it lives, what it costs, and who to log in as. Nothing in the kit overwrites it.

## What's in this folder

- `AGENTS.md` — the instructions your assistant follows
- `CLAUDE.md` — one line, pointing at `AGENTS.md`
- `.agents/skills/` and `.claude/skills/` — one guide per job: the twelve workflow skills (start, discover, build, review, deploy, update, pages, domain, getting-found, refresh, help, update-kit) and the seven craft skills (art-direction, reference-board, concepts, scroll-story, kinetic-type, motion-preferences, visual-review)
- `tools/` — the checker, a preview on your own laptop, and a build-tool scaffold that stays off unless you ask
- `content/` — your business brief and raw photos. Private. Never published.
- `site/` — your website. Empty until you build it. This is what your host publishes.
- `docs/` — getting set up, hosts, pages, enquiries, getting found, rollback, your own domain
- `templates/` — the ten designs, each with a front page, a second page and a not-found page
- `PROGRESS.md` — where you are up to

## Keep your copy private

**Your working repository should be private.** Choose Private when you create it.

The kit is free to use and to share. Your copy is private because `content/` holds your working notes and the original photographs straight off your phone, which often carry the location they were taken at. The website in `site/` is published either way; there is no reason for the rest of it to be.

## Contributing

Fixes and improvements are welcome. Start with [CONTRIBUTING.md](CONTRIBUTING.md), and please follow the [Code of Conduct](CODE_OF_CONDUCT.md). If you are new here, look at the [good first issues](https://github.com/DirectiveKits/website-kit/labels/good%20first%20issue). Commit with your GitHub noreply email so your personal address stays out of public history.

## Support

This is a best-effort, free project. There is no promised response time.

1. Tell your assistant what is on the screen. Most things it can talk you through.
2. Search [GitHub Discussions](https://github.com/DirectiveKits/website-kit/discussions). If nothing matches, ask in [Q&A](https://github.com/DirectiveKits/website-kit/discussions/categories/q-a). [docs/asking-for-help.md](docs/asking-for-help.md) says how.
3. Check [directivekits.com/stuck](https://directivekits.com/stuck).
4. For anything private, email [support@directivekits.com](mailto:support@directivekits.com) and say which step you were on.

For a bug in the kit or a check that did the wrong thing, open a [GitHub issue](https://github.com/DirectiveKits/website-kit/issues).

Updates: `KIT-VERSION` says which version you have. Say "update the kit" and it takes the new instructions, guides and designs, and leaves your content, your site and your progress alone.

## Licence, fonts and trademarks

MIT, Copyright 2026 Directive Systems Pty Ltd. See [LICENSE](LICENSE) and [NOTICE](NOTICE).

The short version: you may use, change, share and build with this kit, including for client work. The website you build is yours. Display fonts in the designs stay under their own SIL Open Font Licence, shipped beside the font files. The Directive names and logo are not included; you may say a site was built with this kit, but a fork should not call itself Directive Kits.

If this saved you a weekend, [say hello](https://mashprime.dev/contact/).

## Who made it

Directive Website Kit is made by [Mash J Prime](https://mashprime.dev) and [Directive Systems Pty Ltd](https://directivesystems.com.au).

Kit version: see [KIT-VERSION](KIT-VERSION).
