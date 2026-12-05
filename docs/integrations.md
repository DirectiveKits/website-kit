# Official skills and docs servers

Some of the platforms this kit touches publish something an assistant can install: a skill, a plugin, a documentation server. This page says, per platform, what is official, what it can do, how to install it in Claude Code and in Codex, how to refresh it, how to remove it, and what the kit does with it. Everything was checked against the platform's own pages and repositories on 2026-09-13.

The kit's position first, because it is the same for every row. Fetching the platform's current page, per the docs index in `AGENTS.md`, is the default and is enough for every step the kit ships. An integration is an offer, made in the step where its particular capability helps, never during onboarding, never a prerequisite, and never declared in `.claude/settings.json`. An integration that can act on an account or spend money is not offered at all. Every step finishes without any of them, because third-party skills do not refresh themselves, may contradict this kit, and are never something the kit's promises depend on.

## How installing and refreshing works

- **Claude Code** reads skills from `.claude/skills/` in the project with no install at all, which is how this kit's own skills arrive. Plugins come from marketplaces: `/plugin marketplace add <owner/repo>` then `/plugin install <plugin>@<marketplace>`, or from the shell `claude plugin install <plugin>@<marketplace> --scope project`. Anthropic's `claude-plugins-official` marketplace is registered automatically and has auto-update on. **Third-party and local marketplaces have auto-update disabled by default**, so a plugin from one stays at the version installed. The refresh is `/plugin marketplace update <marketplace>`, and installing with a fully qualified `plugin@marketplace` name refreshes that marketplace first, so re-running the install command is the refresh. Removal is through the `/plugin` menu, which lists what is installed. Anthropic's own warning: plugins and marketplaces can execute arbitrary code on your machine with your privileges, so install only from sources you trust.
- **Codex** reads skills from `.agents/skills/` in the repository with no install, which is the kit's other skills folder. How reliably an assistant *finds* a skill in that folder on its own is the thing that differs between the two, and it is not something the kit should be betting a step on: `AGENTS.md` names the path in full alongside each step, so an assistant that discovers skills by itself and one that has never heard of the convention both end up reading the same file. Nothing here is a fallback for that; it is the mechanism. Plugins: `codex plugin marketplace add <source>`, `codex plugin add <plugin[@marketplace]>`, `codex plugin list`. There is no automatic update; the refresh is `codex plugin marketplace upgrade [marketplace-name]`, which refreshes one marketplace or all of them. Removal is `codex plugin remove <plugin[@marketplace]>` and `codex plugin marketplace remove <marketplace-name>`. A project cannot declare recommended plugins for Codex; the `.agents/skills/` folder is the only project-scoped mechanism.
- **Docs servers** (MCP) are added with `claude mcp add ...` in Claude Code and with a block in `~/.codex/config.toml` in Codex. Removing one is the reverse: the `claude mcp` command family has a remove form (read `claude mcp --help` for the current spelling) and the Codex block is deleted from the file.
- **Cross-agent installers** exist: `npx skills add <owner/repo>` installs a skill into both assistants' folders but records no version and verifies nothing; `gh skill install <repo> <skill> --pin <tag>` is the one that can pin a reviewed version, at the cost of needing `gh`. Neither is used by the kit.
- **The Agent Skills format** these follow is an open standard at `https://agentskills.io/` with no version number and no update mechanism of its own; how a skill is refreshed is up to whatever installed it, which is why the kit says so plainly for each one.

## Cloudflare Pages

**Official:** `cloudflare/skills`, fourteen skills, in Anthropic's official marketplace as `cloudflare`, so it auto-updates once installed. Also a public documentation server at `https://docs.mcp.cloudflare.com/mcp` that needs no account and has one tool, documentation search, and a Cloudflare API server at `https://mcp.cloudflare.com/mcp` that reaches 2,500 or more API endpoints, DNS included, by OAuth or an API token. The complete Pages documentation is at `https://developers.cloudflare.com/pages/llms.txt`, and any page is plain text with `/index.md` appended.

**What it can do:** the skills cover Workers, Durable Objects, the Agents SDK, Wrangler and web performance. There is no Pages skill and no static-site skill, and the router skill recommends Workers "for all new projects", which is the opposite of the kit's written walkthrough. The plugin also installs Cloudflare's main account-capable server as a side effect.

**Install:** Claude Code `/plugin install cloudflare@claude-plugins-official`; or from Cloudflare's own repository `/plugin marketplace add cloudflare/skills` then `/plugin install cloudflare@cloudflare`. Codex `codex plugin marketplace add cloudflare/skills` then `codex plugin add cloudflare@cloudflare`. **Refresh:** automatic from the official marketplace; from `cloudflare/skills` directly, re-run the install or `codex plugin marketplace upgrade cloudflare`. The repository has no tags or releases, so installing means tracking its main branch. **Remove:** the `/plugin` menu; `codex plugin remove cloudflare@cloudflare`.

**The kit's position:** fetch the Pages page; the plugin is not offered during a Pages walkthrough, because its skills do not cover Pages, it would argue with the walkthrough inside the same session, and it bundles a server that can change DNS. It is documented here for an owner who moves to Workers, where it is the right tool. The documentation-only server can do nothing to an account and is harmless if an owner wants it; the fetched page is enough without it.

## Netlify

**Official:** `netlify/context-and-tools`, twelve skills, in Anthropic's official marketplace as `netlify-skills`, and the one platform artefact here with tagged releases (v1.3.2 on 2026-09-10). Also `https://docs.netlify.com/llms.txt` as the index of every docs page, each readable as text with `.md` appended; and a deploy-capable server at `https://netlify-mcp.netlify.app/mcp` that signs in by OAuth and can create and manage projects, deploys and environment variables.

**What it can do:** the skills cover functions, edge functions, blobs, database, image CDN, forms, configuration, frameworks, caching, identity and deploy. No plain-static-HTML skill; the nearest are `netlify-config` and `netlify-deploy`. The deploy skill carries Netlify's own warnings, which the kit repeats in `docs/deploy-netlify.md`: keep `.netlify` out of git, never commit CLI config or tokens, and a hand-shipped production deploy is silently replaced by the next push.

**Install:** Claude Code `/plugin install netlify-skills@claude-plugins-official` (auto-updates), or `/plugin marketplace add netlify/context-and-tools` then `/plugin install netlify-skills@netlify-context-and-tools`. Codex, by Netlify's own documented method: `git clone --depth 1 https://github.com/netlify/context-and-tools.git /tmp/netlify-skills && cp -r /tmp/netlify-skills/codex . && rm -rf /tmp/netlify-skills`, which copies a `codex` folder into the project; Netlify says the Codex skills are generated and not to be edited. **Refresh:** re-run the install; from Netlify's repository, `/plugin marketplace update netlify-context-and-tools`; for the Codex copy, run the clone again. **Remove:** the `/plugin` menu; delete the `codex` folder.

**The kit's position:** work from `https://docs.netlify.com/llms.txt`, Netlify's own documentation index. The skill is offered in the Netlify deploy step for an owner who wants more than the docs give. The account server is not offered: it deploys and changes settings on the owner's account, and the kit deploys through GitHub only.

## GitHub and GitHub Pages

**Official:** the GitHub MCP server (`github/github-mcp-server`, tagged, v1.12.1 on 2026-09-08) and Anthropic's `github@claude-plugins-official` wrapper around it, whose configuration reads `Authorization: Bearer ${GITHUB_PERSONAL_ACCESS_TOKEN}`; `github/awesome-copilot`, some 450 skills; `gh skill install`. For Pages specifically: nothing, no skill, no plugin, no toolset in the server, no `llms-full.txt`. The Pages guidance is the ordinary documentation at `https://docs.github.com/en/pages`.

**The kit's position:** not offered. The plugin needs a personal access token in the environment, which is exactly the class of work the kit exists to spare the owner, and the default server endpoint is not read-only. Plain `git` and the browser co-pilot remain the path, and the fallback workflow's facts are in `docs/hosts.md`.

## Astro

**Official:** a documentation server, `withastro/docs-mcp`, at `https://mcp.docs.astro.build/mcp`: no account, no authentication, documentation retrieval only, "free, open-source, and runs remotely with nothing to install locally". Queries go through a third party (kapa.ai). There is no Astro skill for site builders (`withastro/skills` is an empty reserved repository) and no `llms.txt` at any address tried. Astro's own page for building with assistants is `https://docs.astro.build/en/guides/build-with-ai/`.

**Install:** Claude Code `claude mcp add --transport http astro-docs https://mcp.docs.astro.build/mcp`. Codex, in `~/.codex/config.toml`:

```toml
[mcp_servers.astro-docs]
command = "npx"
args = ["-y", "mcp-remote", "https://mcp.docs.astro.build/mcp"]
```

**Refresh:** nothing to refresh; it answers from current documentation. **Remove:** the `claude mcp` remove form; delete the block.

**The kit's position:** offered at generator activation, if the owner agrees, because it answers questions and can do nothing else. The agent still fetches `docs.astro.build` per the docs index and reads everything against the version pinned in `package.json`, since the documentation describes the current release.

## Eleventy

**Official:** nothing, in any category, confirmed by organisation-wide search and by 404s on every documentation address tried. A directory listing at `mcpserverfinder.com` presents an "Eleventy MCP Server" credited to the 11ty organisation; it is a scraped listing of the ordinary repository, not a server. The documentation is `https://www.11ty.dev/docs/` for v3 and `https://build.awesome.me/` for v4, because the project is renaming to Build Awesome and v4 raises the Node floor to 22.15.

**The kit's position:** documented addresses for an owner who chooses Eleventy under `docs/generators.md`; nothing to install.

## Playwright

**Official:** skills bundled in the `playwright` package the kit already pins, written into the house layout by `npx playwright init-skills --loop=agents` and `--loop=claude`; the standalone `@playwright/cli`; and the Playwright MCP server. Microsoft's own README recommends the CLI-plus-skills route over the server for coding agents.

**The kit's position:** not needed. The checker drives Playwright; the agent does not. If it ever is needed, the bundled skills are the right copy, versioned with the pinned dependency and refreshed by `npm update playwright` followed by re-running the command, and the browser install is always `npx playwright install chromium`, never the bare form, which downloads three browsers.

## Vercel

**Official:** `vercel-labs/agent-skills` and the `vercel/vercel-plugin` plugin, in Anthropic's official marketplace as `vercel`; a server at `https://mcp.vercel.com` whose documentation search is public and whose other tools act on the account; and the most complete `llms.txt` set of any platform here, at `https://vercel.com/llms.txt`.

**The kit's position:** fetch the page if the owner is on Vercel. The server is not offered: Vercel's own tools page says its payment tools "charge a team directly. Charges go to the team's payment method immediately and are non-refundable." One thing worth knowing from Vercel's own evaluations, because it is the reason this page is short: a compressed documentation index in `AGENTS.md` pointing at retrievable pages outscored installed skills on their own tests, which is the approach this kit takes.
