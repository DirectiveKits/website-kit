# Marlow Coffee Roasters: seasonal roastery showcase

A flagship **interactive-tier** site for a fictional specialty roastery in Fitzroy, Melbourne. Every name, address, price and tasting note is invented.

- **Art direction:** warm editorial print. Linen `#F6F1E9`, toasted parchment `#EDE5D8`, espresso `#1C1917`, roast ink `#4D453E`, terracotta `#B84A27` (`#96381B` for small text), forest `#1F3A2E`. A faint inline-SVG paper grain at 2.5% opacity.
- **Type:** Fraunces (display) and Atkinson Hyperlegible (body), SIL OFL subsets self-hosted alongside, licences included. No request leaves the site.
- **Images:** `hero-pour.webp`, `roaster-drum.webp` and `tasting-bar.webp`, all local, all with width, height and alt text.
- **Pages:** `/` (hero, current lots, roaster drum band, brew studio, wholesale estimator beside the tasting bar), `/wholesale/` (price list and equipment support), `404.html`.
- **No backend:** contact is `mailto:` and `tel:`.

## Tools (all in `app.js`, no libraries)

Every control is a text button, a range input or a stepper. There is no `<select>` and no bare text box. Each section is complete HTML before the script runs; the controls are hidden until it does.

1. **Lot explorer.** Process filter (All, Washed, Natural, Honey), kept in `?lot=`. Each lot carries a five-axis tasting profile (sweetness, acidity, body, floral, clarity) drawn as inline SVG.
2. **Brew studio.** Method (kept in `?method=pourover|espresso|aeropress|batch`), cups and roast give dose, water, ratio, grind, temperature and total time. A method-matched SVG vessel shows the finished level until the timer starts, then fills as water is poured. A segmented schedule bar lists each stage with its start time and running water total. The timer starts, pauses, resumes and resets; it pauses on its own when the panel scrolls out of view or the tab is hidden.
3. **Wholesale estimator.** A range slider (5 to 80 kg a week) and bag-format buttons give the pricing tier, rate per kilo, weekly total and roast-and-dispatch schedule.

## Motion

Three declared motions: colour and underline transitions on buttons and links, the dashed drip line on the brew vessel while the timer runs, and the timer-driven fills (vessel, schedule bar), which are set from script each frame. Under `prefers-reduced-motion: reduce` the transitions and drip are off and the timer repaints four times a second. The loop stops when paused, off screen or in a hidden tab. Nothing flashes.

## Check it

```
node tools/check.mjs --tier interactive showcases/marlow-roasters
node tools/check.mjs --tier interactive --shots /tmp/marlow showcases/marlow-roasters
```

## Notes

- Contact addresses are placeholders on `marlowroasters.co`; replace them with the real ones before publishing.
- `og:url`, canonical and the sitemap use a placeholder `pages.dev` host; set the real address on deploy.
- `images/social-card.png` and `apple-touch-icon.png` are the kit's stand-ins; redraw with `node tools/social-card.mjs` when the browser tooling is available.
