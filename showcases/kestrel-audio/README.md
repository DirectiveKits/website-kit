# Kestrel Acoustics: K-01 launch showcase

A flagship **showcase-tier** site for a fictional product, the Kestrel K-01 reference monitor, from Kestrel Acoustics of Bristol. Every name, address, number and price is invented.

- **Art direction:** obsidian and tungsten. Ground `#0b0c0e`, raised `#121418` / `#171a20`, ink `#f2efe9`, one amber `#e59b4c` (text `#f3b875`), hairlines at 8% white, a faint SVG film grain.
- **Type:** Saira (display) and Atkinson Hyperlegible (body), SIL OFL subsets self-hosted, licences alongside. Nothing is fetched from another server.
- **Pages:** `/` (cinema hero with a canvas wave field, waveguide chapter, dispersion explorer, audition band), `/specs/` (every measurement and a response curve), `404.html`.
- **No backend:** booking is a plain `mailto:` and `tel:` link.

## Behaviour

- **Wave field:** a canvas of standing-wave ribbons in the hero that leans toward the pointer and shifts with scroll. It stops when the hero is off screen, when the tab is hidden, and for `prefers-reduced-motion: reduce` (one still frame is drawn instead).
- **Dispersion explorer:** three listening axes (0, 30, 60 degrees) tween a modelled response curve and four readouts. With JavaScript off, the on-axis curve and readouts are in the HTML and the switch is hidden with a note.
- **CSS motion** is gated by `prefers-reduced-motion: no-preference`, transform only, and nothing starts invisible.

## Check it

```
node tools/check.mjs --tier showcase showcases/kestrel-audio
node tools/check.mjs --tier showcase --shots /tmp/kestrel showcases/kestrel-audio
```

## Notes

- Contact addresses are placeholders on `kestrelacoustics.co`; replace them before publishing.
- `og:url`, canonical and the sitemap use a placeholder `pages.dev` host; set the real address on deploy.
- `images/social-card.png` and `apple-touch-icon.png` are the kit's earlier stand-ins and still show the old palette; redraw with `node tools/social-card.mjs` when the browser tooling is available.
