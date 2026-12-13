# Contributing

The kit is free under the MIT licence. A change that helps the next person keep their site working is welcome. A change that makes the kit depend on a build step, a hosted font, or a service the owner has to pay for is a conversation first: say what it costs to keep working in a year.

Everyone taking part is expected to follow the [Code of Conduct](CODE_OF_CONDUCT.md).

## Before you open a pull request

From the kit folder:

```bash
node tools/check.test.mjs
node tools/update-kit.test.mjs
node tools/hook-gate.test.mjs
```

Nothing in `site/` should need Node. The checker uses it. The published page does not.

`.agents/skills/` and `.claude/skills/` are the same guides for two assistants. A change to one is a change to both.

## Opening a pull request

1. Fork the repository and make a branch for your change.
2. Keep the change small and about one thing.
3. Run the checks above.
4. Open the pull request and fill in the template.
5. On a first pull request from a fork, the automatic checks (kit, site) wait for a maintainer to approve them. That is normal, and nothing is wrong with your change.

## Use your GitHub noreply email

A commit carries its author's email address, and it stays in public history for good. To keep your personal address out of it, use the one GitHub gives you.

Find it in GitHub under Settings > Emails. Tick "Keep my email addresses private" and GitHub shows an address that looks like `12345678+username@users.noreply.github.com`. Then tell git to use it:

```bash
git config user.name "Your Name"
git config user.email "<id>+<username>@users.noreply.github.com"
```

If you have already made a commit with the wrong address, fix the last one with:

```bash
git commit --amend --reset-author --no-edit
git push --force-with-lease
```

Only force-push to your own pull request branch, never to anyone else's.

## Issues and questions

A bug, or a check that did the wrong thing: open an issue and say which step you were on.

A security vulnerability: do not open an issue. See [SECURITY.md](SECURITY.md) and report it privately from the repository's Security tab.

A question about using the kit: [Discussions](https://github.com/DirectiveKits/website-kit/discussions).

Do not put a home address, a personal phone number, a private email, or a photograph that still carries a location into an issue, a pull request, or a fixture. Sample businesses in `templates/` use made-up details on purpose.

## What not to send

`content/` in someone's copy of the kit is their notes. Do not ask them to commit it, and do not commit a filled-in brief of your own here. This repository is the kit, not a website.

## New-owner end-to-end test

`npm run test:e2e` walks the road a brand-new owner walks, for two invented businesses (a cafe on `warm-local`, a plumber on `bold-trade`), in throwaway folders: a fresh copy of the kit, its own git history, a brief, the design filled in, the checker, html-validate, five cases the checker must refuse, a real browser at 1280 and 375 pixels, a commit, and `update-kit` against a local fake upstream. No accounts and no network, except `npx` fetching html-validate. It is not part of `npm test`, which stays fast. CI runs it in `.github/workflows/new-owner-e2e.yml`, in this repository only.

```bash
npm install && npx playwright install chromium   # once
npm run test:e2e                                  # about 30 seconds for both
npm run test:e2e -- --fixture testville-coffee --out /tmp/shots
```

Flags: `--fixture <slug>` (repeatable), `--out <dir>` for the screenshots, `--keep` to keep the temp folder, `--skip-html-validate` (or `E2E_SKIP_HTML_VALIDATE=1`) when offline, `--strict-warnings`, `--help`. Exit 0 passed, 1 a test failed, 2 this machine cannot run it.

**Adding a fixture:** copy a folder under `tests/fixtures/new-owner/`, change `design` and the facts, and write a `replacements` pair for every row of the design's "Replace these" table, in `index.html` and `404.html`. Everything in a fixture is made up: see its README.

**"fixture is stale: design X no longer contains ..."** means a design's sample text changed. Open `templates/<design>/README.md`, find the new wording, and update the matching `from` string in the fixture's `replacements`. If the checker then reports a sample detail left, add a pair for it.
