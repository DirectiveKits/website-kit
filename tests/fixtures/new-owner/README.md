# New-owner fixtures

Each folder is one invented business for `tests/new-owner.e2e.mjs`, which fills a design with it and walks the first-time-owner journey. Run it with `npm run test:e2e`.

**Everything here is made up.** The businesses, towns, people, streets, phone numbers (`08 0000 01xx`), emails and social handles do not exist. Emails use `.com.au` addresses nobody is sent mail at, because the checker blocks `.example`, `.test` and `.invalid` as sample leftovers. Do not put a real business, person or contact detail in a fixture.

A `fixture.json` holds: `design`, `approach`, `accent`, the facts the brief needs (`brief`), the `neverPublish` values written to the gitignored private file, `replacements` (`[from, to]`, applied in order to every copied page, so longer strings go first), `dropSections`, the expected `title`, `h1` and `h1404`, `sample` strings the negative cases put back, `sampleWords` that must not survive, `allowedWarnings`, and `upstreamTweak` for the fake update.

To add one, copy a folder, change the design and the words, and make `replacements` cover every row of that design's "Replace these" table for `index.html` and `404.html`. A `from` that matches nothing fails the run as "fixture is stale". See CONTRIBUTING.md.
