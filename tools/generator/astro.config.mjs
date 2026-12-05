// The generator's configuration, copied to the project root by activate.mjs.
// Every value here is chosen so the built site keeps the addresses, the shape
// and the readability the kit's checker and both hosts already expect. Read it
// against the installed version: the pin is in package.json, the current
// reference is https://docs.astro.build/en/reference/configuration-reference/
// (option names confirmed there on 2026-09-13 against Astro 7.3.2).
import { defineConfig } from "astro/config";

export default defineConfig({
  // The live address, used for the sitemap and for canonical links. Activation
  // fills this in from the Live URL line in PROGRESS.md when the site is
  // already live; until then it reads SITE_URL, and an empty value is fine
  // because deploy writes the canonical and og:url into the pages themselves.
  site: process.env.SITE_URL || undefined,

  // Prerender everything. No adapter, no server, no islands: dist/ is plain
  // HTML any host takes. Adding an adapter or a client: component changes that,
  // which is the one line worth reading before anyone adds either.
  output: "static",

  // /about/, never /about.html. The same addresses the static site already has.
  trailingSlash: "always",
  build: {
    format: "directory",
  },

  // Keep the built HTML readable, because the built HTML is the reverse path:
  // deactivate.mjs copies dist/ back over site/, and an owner going back should
  // get files they can read. 'jsx', the default since Astro 7, also closes up
  // whitespace between inline elements by JSX rules, which can join words in
  // hand-written prose.
  compressHTML: false,
});
