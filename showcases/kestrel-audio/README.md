# Kestrel Acoustics: K-01 launch showcase

A flagship **showcase-tier** site for a fictional product, the Kestrel K-01 reference monitor, from Kestrel Acoustics of Bristol. Every name, address, number and price is invented.

- **Art direction:** obsidian and tungsten. Ground `#0b0c0e`, raised `#121418` / `#171a20`, ink `#f2efe9`, one amber `#e59b4c` (text `#f3b875`), hairlines at 8% white, and an open drafting surface under the monitor.
- **Type:** Saira (display) and Atkinson Hyperlegible (body), SIL OFL subsets self-hosted, licences alongside. Nothing is fetched from another server.
- **Pages:** `/` (cinema hero with a canvas wave field, exploded view of the cabinet and both drivers, dispersion explorer, audition band), `/specs/` (front and side elevations, measurements and a response curve), `404.html`.
- **No backend.** The example demonstrates a product without routing enquiries, calls or bookings to another business.

## Replace these

| Sample | Where |
|---|---|
| Kestrel Acoustics | Wordmark, metadata, footer and favicon |
| kestrel-acoustics.pages.dev | Canonical links, sharing, robots and sitemap |
| K-01 | Product model, alt text and specifications |
| Hear the room disappear. | Hero and sharing copy |
| 14 Foundry Quay | Studio details and every footer |
| Private suite, Clerkenwell | Second listening room |
| 116 dB | Hero and peak output in the specifications |
| £4,800 | Price per pair on both pages |
| 30-day room trial | Trial offer |

Use verified data for every claim and curve, replace the illustrative images, and supply the business's own contact details. Copy the working pages to `site/` and leave this example intact. The root-relative 404 is for a standalone host.

## Optional sections

The specifications page uses `title`, `measurements` and `audition` for its drawings, technical tables and listening room link. Keep `hero`, `engineering`, `dispersion` and `audition` together. Each has a direct link in the navigation or the product story. If a product has no listening rooms, replace `audition` with its real next step and update those links.

## Motion

- The opening copy rises once and content moves into view as you scroll. Both effects require a preference for normal motion.
- **Assembly drawing.** Drag the illustration horizontally or press **Assemble monitor**. Choose any part by name to return to the exploded view and highlight that component. A pointer can also select a part directly. Without scripts all four notes appear beside the drawing. Reduced motion removes the glide. The drawing is illustrative. Redraw both the assembly and the dimensioned views for a real product. Keep the front and rear layers on the same depth axis and match each `data-piece` to a `data-select-part` and a `data-part-note`.
- **Wave field.** A canvas draws pressure fronts from the speaker. It pauses off screen and in hidden tabs. Reduced motion draws a still frame, disables parallax, removes transitions and skips scroll reveals.
- **Dispersion explorer.** Try `?axis=60#dispersion`. Select a listening position, then drag the chart or use the arrow keys to scrub the frequency. Shift takes larger steps. Home and End move to the ends of the range. The dotted line compares each modelled response with the on-axis curve. With JavaScript off the initial curve and figures remain visible.
- **Tone.** The play button generates a quiet five-second sine wave locally. It follows the selected frequency and modelled gain and stops when the panel leaves the screen. Start at low volume. The result depends on the visitor's speakers.

## Social card

- Ground: bg
- Device: bar

## Check it

```
node tools/check.mjs --tier showcase showcases/kestrel-audio
node tools/check.mjs --tier showcase --shots /tmp/kestrel showcases/kestrel-audio
```

## Notes

- Run `node tests/showcases.e2e.mjs` to exercise both examples in a browser.
- Set the real host before deploying and regenerate the share card and icon with `node tools/social-card.mjs` in the owner's project.
