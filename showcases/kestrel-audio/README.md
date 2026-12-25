# Kestrel Acoustics: M2 launch showcase

A flagship **showcase-tier** site for a fictional product, the Kestrel M2 nearfield studio monitor, from Kestrel Acoustics of Bristol. Every name, address, number and price is invented.

- **Art direction:** precision industrial design, in the manner of a Braun spec sheet. Charcoal `#111316`, bone `#F3EFE6`, slate `#A7A49C`, one signal vermilion `#E8522E`, hairline rules.
- **Type:** Saira (display) and Atkinson Hyperlegible (body), both SIL OFL subsets self-hosted from the kit's `templates/`, licences alongside. Nothing is fetched from another server.
- **Pages:** `/` (hero with a hand-drawn SVG cross-section, a telemetry strip, a three-chapter scroll story, spec summary, listening room), `/specs/` (every measurement and a response curve), `404.html`.
- **No backend:** booking is a plain `mailto:` and `tel:` link.

## Motion

Three animation declarations, all gated by `prefers-reduced-motion: no-preference`, all `transform` only, and none starts invisible:

1. The hero headline lines rise 0.3em on load.
2. Chapters, quiet lines and telemetry cells lift into place with `animation-timeline: view()` where the browser supports it.
3. A hairline progress bar at the top fills with `animation-timeline: scroll()`.

`app.js` (under 1 KB) only marks the chapter on screen in the side rail. With JavaScript off, or `prefers-reduced-motion: reduce`, every element is present and static.

## Check it

```
node tools/check.mjs --tier showcase showcases/kestrel-audio
node tools/check.mjs --tier showcase --shots /tmp/kestrel showcases/kestrel-audio
```

## Notes

- Contact addresses are placeholders on `kestrelacoustics.co`; replace them with the real ones before publishing.
- `og:url`, canonical and the sitemap use a placeholder `pages.dev` host; set the real address on deploy.
- `images/social-card.png` and `apple-touch-icon.png` are the kit's stand-ins; redraw with `node tools/social-card.mjs` when the browser tooling is available.
