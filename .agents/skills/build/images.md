# Images

Raw files arrive in `content/assets/` from a phone: 3 to 8 MB, sometimes HEIC, sometimes EXIF-rotated. Output goes to `site/images/`, web-sized, lowercase, named for what it shows (`hero-kitchen.jpg`, `logo.png`). The owner's own pictures come first. Where there are none yet, offer the `coming:` note from `discover` and keep the design's starter images or no-photo state, as build says. Anything else the owner brings (image tool, Unsplash, Pexels) comes through `content/assets/` under the `AGENTS.md` hard rule: no generated or stock image is presented as the owner's real premises, team, product or work.

No installs; use what the OS has. Run from the repo root. Both commands print the final `width x height` and size: use them for the `<img>` attributes.

**Every photograph carries its location.** A phone writes latitude and longitude, camera, date and sometimes the owner's name into the file: for a home-run business, the home address, handed to anyone who downloads the photo. The Windows command below draws a new image, which carries nothing; `sips` on macOS keeps everything, so there the strip is not optional. `node tools/strip-exif.mjs <file>` works on both: it removes the metadata blocks, leaves the pixels byte for byte, and is safe to run twice. `node tools/check.mjs` warns (not blocks, a shopfront on a published street is the owner's judgment) about any photograph in `site/` still carrying a location.

## Windows

`tools/resize.ps1` reads JPEG/PNG, applies EXIF rotation, crops centred to a ratio if you give it one, caps the longest side and re-encodes (JPEG quality 82, or PNG when the destination ends in `.png`):

    powershell -ExecutionPolicy Bypass -File tools/resize.ps1 -Source "content/assets/IMG_1234.jpg" -Dest "site/images/hero-kitchen.jpg" -MaxSide 1600 -Aspect 3:2

`-Aspect` takes the slot's `data-aspect` exactly as the template writes it: `3:2`, `1:1`, `4:5`. Leave it off for a logo or anything that is not going into a photo slot.

HEIC on Windows: the built-in library cannot read it. Ask the owner to email the photo to themselves (iPhone Mail converts to JPEG), or set iPhone Settings, Camera, Formats, Most Compatible and re-send.

## macOS

`sips` is built in and reads HEIC, but copies the camera's notes, location included, into the file it writes, so the strip is chained on and the three run as one line:

    sips -s format jpeg -s formatOptions 82 --resampleHeightWidthMax 1600 "content/assets/IMG_1234.HEIC" --out "site/images/hero-kitchen.jpg" && node tools/strip-exif.mjs "site/images/hero-kitchen.jpg" && sips -g pixelWidth -g pixelHeight "site/images/hero-kitchen.jpg"

Run the strip after the last thing that writes the file, the crop below included.

## Photo slots

Slots are the template's `<figure data-photo="…" data-aspect="…">` elements; `data-aspect` is the ratio the design expects. Crop the photo to it; never stretch it or change the ratio to suit the photo.

Both tools crop centred:

- Windows: pass `-Aspect` with the slot's ratio, as above. It takes the biggest centred piece of the photo at that shape, then caps the longest side.
- macOS: resize, then `sips -c <height> <width> "site/images/hero-kitchen.jpg"` with the pixel height and width that give the slot's ratio, then `node tools/strip-exif.mjs "site/images/hero-kitchen.jpg"` last.

Centred is sometimes wrong (a person at one edge, a sign in a corner). Show the owner and ask whether the crop kept what matters; if not, they crop it by hand (Photos, Edit, Crop, the `data-aspect` ratio) and you use their version.

Then put the `<img>` inside the figure with `src`, `width`, `height` and real alt text, and remove `is-empty` from the figure. A slot with no photo keeps `is-empty` and stays exactly as it is; the CSS is built for both states.

## Logos

PNG with transparency stays PNG: give a `.png` destination. Max side 600. SVG logos are copied as they are; their `<img>` width and height come from the viewBox ratio at the size the logo is displayed.

## The picture a shared link shows

`node tools/social-card.mjs` draws `site/images/social-card.png`, 1200 by 630, from the rendered page: the design's ground and display face, the business name, the promise and the way to act. It needs no photograph, logo or key and fetches nothing; it is type on a colour, never mistakable for their premises, team or work. It also draws `site/apple-touch-icon.png` from `favicon.svg`. Rerun it whenever the promise, accent or favicon changes.

**A real photograph of the business beats it.** If the owner has one that reads at the size a phone shows it, use that instead: resize and crop it to 1200 by 630 like any other photo (`-MaxSide 1200 -Aspect 40:21` on Windows, which is 1200 by 630 to the pixel; on macOS resize then `sips -c 630 1200`), save it as `site/images/share.jpg` under 600 KB, and let `deploy` point `og:image` at that. Judge it at thumbnail size: a wide street shot is a smudge, a face, van or plate of food is not. Where a page has a photograph of its own, a card for that page beats the site's one, and `node tools/social-card.mjs --page /hot-water/` draws it.

The checker warns while there is no card and blocks once the site has an address and a page has no `og:image`.

## Check

`ls -l site/images/`. Anything over 400 KB goes again with a smaller `-MaxSide` (1200, then 1000). The hero alone may go to 600 KB.

Then `node tools/strip-exif.mjs site/images/*.jpg site/images/*.png` once over the whole folder, whichever machine this is. It says "nothing to take out" for clean files, so it also covers the Mac path and hand-dropped photos.

Every `<img>` gets width and height attributes matching the file, and alt text that says what is in the picture for someone who cannot see it ("Jane fitting a boiler in a customer's kitchen"), or `alt=""` when the image is purely decorative.
