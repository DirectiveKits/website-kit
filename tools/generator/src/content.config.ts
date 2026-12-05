// A repeating shape, defined once. This is the example collection: services,
// one Markdown file per service in src/content/services/, each one checked
// against the schema below before the build runs. Get a field name wrong and
// the build says which file and which field, which is the point.
//
// This file, the two under src/pages/services/ and the two entries under
// src/content/services/ are the collection example. activate.mjs leaves them
// here in tools/generator/ unless it is run with --with-collection, because an
// owner adding a second page does not want two invented services in their
// site. Bring them in the day a repeating shape is real: locations, team, case
// studies, a news page.
//
// Read against the installed version in package.json. Collections have changed
// shape three times in three years, and this is written for Astro 7:
// https://docs.astro.build/en/guides/content-collections/
import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const services = defineCollection({
  // Every .md file in that folder is one entry. The file name is the address:
  // src/content/services/hot-water.md becomes /services/hot-water/.
  loader: glob({ pattern: "**/*.md", base: "./src/content/services" }),
  schema: z.object({
    // The <h1> and the nav label.
    title: z.string(),
    // The meta description. The checker wants one on every page, and a
    // different one on each.
    description: z.string(),
    // The order the services are listed in. Lowest first.
    order: z.number().default(50),
    // Optional, and only ever a photograph the owner actually has.
    image: z.string().optional(),
    imageAlt: z.string().optional(),
  }),
});

export const collections = { services };
