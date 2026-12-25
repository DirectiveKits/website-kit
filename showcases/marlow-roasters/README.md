# Marlow Coffee Roasters: seasonal roastery showcase

A flagship **interactive-tier** site for a fictional specialty roastery in Fitzroy, Melbourne. Every name, address, price and tasting note is invented.

- **Art direction:** warm editorial print. Linen `#F6F1E9`, toasted parchment `#EDE5D8`, espresso `#1C1917`, roast ink `#4D453E`, terracotta `#B84A27` (`#96381B` for small text), forest `#1F3A2E`. A faint inline-SVG paper grain at 2.5% opacity.
- **Type:** Fraunces (display) and Atkinson Hyperlegible (body), SIL OFL subsets self-hosted alongside, licences included. No request leaves the site.
- **Images:** `hero-pour.webp`, `roaster-drum.webp` and `tasting-bar.webp`, all local, all with width, height and alt text.
- **Pages:** `/` (hero, current lots, roaster drum band, brew studio, wholesale estimator beside the tasting bar), `/wholesale/` (price list and equipment support), `404.html`.
- **No backend:** contact is `mailto:` and `tel:`.

## Tools (all in `app.js`, no libraries)

Every control is a styled button, a range input or a stepper. There is no `<select>` and no bare text box. Each section is complete HTML before the script runs; the controls are hidden until it does.

1. **Lot explorer.** Pill filters for process (All, Washed, Natural, Honey) and brew style (All, Filter, Espresso). Both must match; the live count is announced. Sensory bars fill as a card scrolls into view where the browser supports scroll-driven animation.
2. **Brew studio.** Method pills, a circular cup stepper (1 to 8) and a roast toggle give dose, water, ratio, grind clicks, temperature and total time. A proportional pour-schedule bar (bloom, first pour, second pour, drawdown) and its gram and time markers update on every change.
3. **Wholesale estimator.** A terracotta range slider (5 to 80 kg a week) and bag-format pills give the pricing tier, rate per kilo, weekly total and roast-and-dispatch schedule.

## Motion

Scroll-driven bar fills, 0.25 to 0.5 second transitions on pills, cards and the timeline, and a brief fade on changed numbers. All of it is off under `prefers-reduced-motion: reduce`, in the CSS and in the script. No canvas, no animation loop, nothing flashes.

## Check it

```
node tools/check.mjs --tier interactive showcases/marlow-roasters
node tools/check.mjs --tier interactive --shots /tmp/marlow showcases/marlow-roasters
```

## Notes

- Contact addresses are placeholders on `marlowroasters.co`; replace them with the real ones before publishing.
- `og:url`, canonical and the sitemap use a placeholder `pages.dev` host; set the real address on deploy.
- `images/social-card.png` and `apple-touch-icon.png` are the kit's stand-ins; redraw with `node tools/social-card.mjs` when the browser tooling is available.
