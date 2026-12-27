# See three sites before you choose

Ask your assistant to show three ways your business could look on a phone and a computer. The [working example](https://directivekits.com/concepts/) uses a fictional landscape practice.

- **Tide** gives a short promise room to breathe beside a coastal print. It works particularly well for a place, a practice or a craft.
- **Orbit** sets big lettering against folded paper. The story leads into the offers. Keep the opening words short.
- **Axis** leads with an isometric landscape and sets offerings in a numbered index. It suits a business whose visitors compare services.

Each direction draws its own artwork from the business name, so the same brief produces the same files offline. The plate is decorative. It makes no claim about the business or the geography of its location. If a customer needs to see real work, use the owner's approved photograph and a useful description instead.

## Try the example

From the extracted kit folder run `node tools/concepts.mjs demo`. Open the printed HTML path. Scroll inside each preview or open it full size. Choose **Phone** to compare the narrow layouts. No account, install or web server is needed once you have Node. The demo disables contact links. It never writes to `site/`.

## Use your own words

During Build, use the public facts in the approved brief. Save only the words intended for publication in `content/directions.local.json`. Use [the example](../tools/editions/example.json) for its field names. Keep the private brief, credentials, unverified copy and notes out of this file.

| Field | What belongs there | Limit |
| --- | --- | --- |
| `brand`, `practice`, `place` | Public name, line of work and service area | 42, 50, 48 characters |
| `headline` | What a visitor comes for | 70 characters |
| `intro` | One short paragraph, also the search description | 50–155 characters |
| `action`, `contact` | An invitation and one email or phone number | 32, 90 characters |
| `listTitle`, `items` | A heading and two to six pairs of title and description | Heading 52, pairs 50 and 240 |
| `storyTitle`, `story` | A heading and one real detail about the work | 64, 450 characters |

Use one line per value. For Australian numbers in international format, drop the leading zero after +61. The generated links use the actual number or email. Inspect the destination without calling or sending a message. Choose an existing template or a tailored build if the facts or required actions do not fit.

Run `node tools/concepts.mjs preview` and open the printed file. Each run gets its own folder under `content/concepts/`. Keep those copies private. They contain the actual contact details. A preview is for comparing designs, never an upload folder.

## Keep your pick

Once the owner chooses, run one command such as `node tools/concepts.mjs init tide`. Substitute `orbit` or `axis` as needed. The command renders the current JSON again. Preview again after changing the file. The command refuses an existing site. For an existing project use the chosen drawing and layout as references for intentional edits.

Only the selected static files go into `site/`. They include matching home and 404 pages, a local font and its licence, a vector print, icon, stylesheet, site settings and robots file. The website uses no JavaScript. Edit the files in place from here.

Record `Template: editions` and the direction under Decisions. Draw the social card and home-screen icon with `node tools/social-card.mjs`, link the icon on both pages, complete normal review and run `node tools/check.mjs`. View the 404 via the preview server because its links resolve from the site root. Check names, wording, artwork and contact destinations with the owner before deploying. Only the finished `site/` goes online.
