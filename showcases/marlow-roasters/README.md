# Marlow Coffee Roasters: seasonal roastery showcase

A flagship **interactive-tier** site for a fictional specialty roastery in Melbourne. Every name, address, price and tasting note is invented.

- **Art direction:** warm editorial print. Unbleached paper `#F6F1E7`, espresso ink `#1E1815`, stone `#5A5049`, terracotta `#B34220`, forest `#2E4A3D`.
- **Type:** Fraunces (display) and Atkinson Hyperlegible (body), SIL OFL subsets self-hosted from `templates/`, licences alongside. No request leaves the site.
- **Pages:** `/` (hero with a roast-profile SVG, harvest bar, five lots, flavour wheel, brew calculator, wholesale estimator, tasting room), `/wholesale/` (price list and equipment support), `404.html`.
- **No backend:** contact is `mailto:` and `tel:`.

## Tools (all in `app.js`, about 5 KB, no libraries)

1. **Lot explorer.** All five lots are plain HTML. With JavaScript on, `<button aria-pressed>` filters (All, Filter, Espresso, Decaf) hide some and announce the count.
2. **Wholesale estimator.** A range slider and a number box (5 to 80 kg a week), bean format and delivery radios. Price per kilo, monthly total and the roast-day schedule are written into an `aria-live="polite"` region. The HTML already shows the default answer.
3. **Brew calculator.** Method (pour-over, espresso, AeroPress, batch) and cups give dose, water, temperature and time, also in a live region.

Every control has a `<label>`, a legend or an `aria-label`. Figures use `tabular-nums`.

## Motion

Three declarations, all off under `prefers-reduced-motion: reduce`:

1. The roast curve draws once on load.
2. The dotted ring round the flavour wheel turns once every 90 seconds.
3. A lot card lifts 3 px on hover.

No canvas, no animation-frame loop, nothing flashes.

## Check it

```
node tools/check.mjs --tier interactive showcases/marlow-roasters
node tools/check.mjs --tier interactive --shots /tmp/marlow showcases/marlow-roasters
```

## Notes

- Contact addresses are placeholders on `marlowroasters.co`; replace them with the real ones before publishing.
- `og:url`, canonical and the sitemap use a placeholder `pages.dev` host; set the real address on deploy.
- `images/social-card.png` and `apple-touch-icon.png` are the kit's stand-ins; redraw with `node tools/social-card.mjs` when the browser tooling is available.
