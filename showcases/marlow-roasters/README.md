# Marlow Coffee Roasters: seasonal roastery showcase

A flagship **interactive-tier** site for a fictional specialty roastery in Fitzroy, Melbourne. Every name, address, price and tasting note is invented.

- **Art direction** pairs linen paper and close-up photographs. Botanical line drawings connect the coffee cherry in the masthead to the four flavours on the wheel. The cup handle points to the active choice. Forest and deep terracotta keep the type legible across the light surfaces.
- **Type:** Fraunces (display) and Atkinson Hyperlegible (body), SIL OFL subsets self-hosted alongside, licences included. No request leaves the site.
- **Images:** `hero-pour.webp`, `roaster-drum.webp` and `tasting-bar.webp`, all local, all with width, height and alt text.
- **Pages:** `/` (hero, current lots, roaster drum band, brew studio, wholesale estimator beside the tasting bar), `/wholesale/` (price list and equipment support), `404.html`.
- **No backend.** Both downloads are local text files. There is no order, enquiry, email or call to a real business.

## Replace these

| Sample | Where |
|---|---|
| Marlow | Wordmark, metadata, footer, favicon, download names and text |
| marlow-roasters.pages.dev | Canonical links, sharing, robots and sitemap |
| 28 Millwright Lane | Visit block and every footer |
| Fitzroy VIC 3065 | Address and postcode |
| Small-lot coffee, roasted for clarity. | Hero and sharing copy |
| Worka Sakaro | Ethiopian lot and tasting profile |
| El Paraiso | Colombian lot and tasting profile |
| Nyeri AA | Kenyan lot and tasting profile |
| Huehuetenango | Guatemalan lot and tasting profile |
| Loring and Probat drum | Equipment and production details |
| Coffee for a counter that opens at seven | Estimator and wholesale page |
| $390.00 | Initial weekly estimate in HTML. Update the rates in the script and the wholesale table as well. |

Replace the illustrative images. Check every lot, roast date, opening time, price and recipe with the business. Decide how visitors should contact the business, then add its verified details on all three pages. Copy the working pages to `site/` and leave this example intact. The root-relative 404 is for a standalone host.

## Optional sections

The drum photograph and equipment facts in `roast` are optional and carry `data-optional`. Keep `hero`, `lots`, `brew` and `estimate` together so the links to the tools still work.

## Tools (all in `app.js`, no libraries)

Every control is a text button, a range input or a stepper. There is no `<select>` and no bare text box. Each section is complete HTML before the script runs; the controls are hidden until it does.

1. **Tasting wheel and lots.** Try `?flavour=cocoa#lots`. Each flavour matches one harvest row by `data-flavour`. The lot name, origin, price and tasting notes come straight from that row. Match the methods, roast levels and tips in `pairings` to the owner's actual coffees. Browsing flavours leaves the timer alone. **Brew this lot** resets it, applies the suggested settings and carries the selected lot into the saved recipe. The URL remembers the committed choice as `bean`, separately from the wheel and the process filter (`lot`). Each lot carries a five-axis tasting profile drawn as inline SVG.
2. **Brew studio.** Try `?method=aeropress&cups=3&roast=medium#brew`. The SVG vessel matches the selected method and fills as the timer runs. Espresso shows yield per shot. The other methods show cumulative water. The timer pauses off screen and in a hidden tab. Choose **Save recipe** for the dose, grind, temperature and schedule.
3. **Wholesale estimator.** Try `wholesale/?daily=150&days=6#prices`. At 18 g a cup, 900 cups need 16.2 kg before waste. The table highlights the rate for 17 whole bags and the link brings that volume to the estimator. Adjust the volume or format and save the estimate with the dispatch schedule. The `format` value is the surcharge per kilo. Check the dose and bag sizes with the owner and keep the table in sync with the rates in the estimator.

## Social card

- Ground: bg
- Device: bar

## Motion

The cup turns when the visitor chooses a flavour. Buttons and links change colour and underline on hover. A dashed drip line moves down the vessel during the timer. The script fills the vessel and schedule bar. Under `prefers-reduced-motion: reduce` the transitions and drip are off and the timer repaints four times a second. The loop stops when paused, off screen or in a hidden tab.

## Check it

```
node tools/check.mjs --tier interactive showcases/marlow-roasters
node tools/check.mjs --tier interactive --shots /tmp/marlow showcases/marlow-roasters
```

## Notes

- Run `node tests/showcases.e2e.mjs` to exercise both examples in a browser.
- Set the real host before deploying and regenerate the share card and icon with `node tools/social-card.mjs` in the owner's project.
