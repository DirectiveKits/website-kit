# Contributing

The kit is free under the MIT licence. A change that helps the next person keep their site working is welcome. A change that makes the kit depend on a build step, a hosted font, or a service the owner has to pay for is a conversation first: say what it costs to keep working in a year.

## Before you open a pull request

From the kit folder:

```bash
node tools/check.test.mjs
node tools/update-kit.test.mjs
node tools/hook-gate.test.mjs
```

Nothing in `site/` should need Node. The checker uses it. The published page does not.

`.agents/skills/` and `.claude/skills/` are the same guides for two assistants. A change to one is a change to both.

## Issues and questions

A bug, or a check that did the wrong thing: open an issue and say which step you were on.

A security vulnerability: do not open an issue. See [SECURITY.md](SECURITY.md) and report it privately from the repository's Security tab.

A question about using the kit: [Discussions](https://github.com/DirectiveKits/website-kit/discussions).

Do not put a home address, a personal phone number, a private email, or a photograph that still carries a location into an issue, a pull request, or a fixture. Sample businesses in `templates/` use made-up details on purpose.

## What not to send

`content/` in someone's copy of the kit is their notes. Do not ask them to commit it, and do not commit a filled-in brief of your own here. This repository is the kit, not a website.
