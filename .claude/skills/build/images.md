# Images

Raw files arrive in `content/assets/` straight from a phone: 3 to 8 MB, sometimes HEIC, sometimes rotated by EXIF. Output goes to `site/images/`, web-sized, lowercase, named for what it shows (`hero-kitchen.jpg`, `logo.png`, `portrait-jane.jpg`). The owner's own pictures come first and win every time: a real photo of the business is theirs to publish and says more than anything else could. Where there are none yet, say so once, offer the `coming:` note from `discover`, and meanwhile keep the starter images the design ships with, if it has any, with the standing line `placeholder images in use, replace with your own` in `PROGRESS.md`; a design without them stays in its no-photo state, which is drawn and finished. Anything else the owner brings — a picture from their own image tool, a photo they found on Unsplash or Pexels for their own site — comes through `content/assets/` like their own photos, under the image step in the build skill and the hard rule in `AGENTS.md`: no generated or stock image is ever presented as the owner's real premises, team, product or work.

No installs. Use what the OS already has. Both commands print the final `width x height` and size; use those for the `<img>` width and height attributes. Run them from the repo root.

**Every photograph loses its location on the way in.** A phone writes the latitude and longitude of the spot it was standing on into the file, along with the camera, the date and sometimes the owner's name, and none of it is visible in the picture. For a business run out of a house, that coordinate is the home address: the one thing `discover` asks about under **Never publish**, published to anyone who downloads the photo and reads it. The Windows command below deals with it on the way past, because it draws the photo into a new image and a new image has nothing to carry; `sips` on macOS keeps everything it is given, so on that side it is a second command and it is not optional. `node tools/strip-exif.mjs <file>` is that command, and it works on both: it copies the file out again without the metadata blocks, leaves the pixels alone byte for byte, and can be run twice or on a file that was already clean without costing anything. `node tools/check.mjs` warns about any photograph in `site/` that still carries a location, so a missed one is caught before the site goes live; it warns rather than blocks, because a photo of a shopfront on a published street is nobody's secret and that is the owner's judgment, not the program's.

## Windows

`tools/resize.ps1` reads JPEG/PNG, applies EXIF rotation, crops centred to a ratio if you give it one, caps the longest side and re-encodes (JPEG quality 82, or PNG when the destination ends in `.png`):

    powershell -ExecutionPolicy Bypass -File tools/resize.ps1 -Source "content/assets/IMG_1234.jpg" -Dest "site/images/hero-kitchen.jpg" -MaxSide 1600 -Aspect 3:2

`-Aspect` takes the slot's `data-aspect` exactly as the template writes it: `3:2`, `1:1`, `4:5`. Leave it off for a logo or anything that is not going into a photo slot.

HEIC on Windows: the built-in library cannot read it. Ask the owner to email the photo to themselves (iPhone Mail converts to JPEG), or set iPhone Settings, Camera, Formats, Most Compatible and re-send.

## macOS

`sips` is built in and reads HEIC. It also copies the camera's notes, the location among them, straight into the file it writes, so the strip is chained onto the end and the three run as one line:

    sips -s format jpeg -s formatOptions 82 --resampleHeightWidthMax 1600 "content/assets/IMG_1234.HEIC" --out "site/images/hero-kitchen.jpg" && node tools/strip-exif.mjs "site/images/hero-kitchen.jpg" && sips -g pixelWidth -g pixelHeight "site/images/hero-kitchen.jpg"

`sips` has no option for this, which is why it is a separate program. Run it after the last thing that writes the file, the crop below included, so nothing carried forward from the original survives the final write.

## Photo slots

The template's photo slots are its `<figure data-photo="…" data-aspect="…">` elements. `data-aspect` is the ratio the design expects (`3:2`, `1:1`, `4:5`). Crop the photo to that ratio; never stretch it, and never change the ratio to suit the photo.

Both tools crop centred, in the same pass as the resize, so no photo slot needs the owner to open an image editor:

- Windows: pass `-Aspect` with the slot's ratio, as above. It takes the biggest centred piece of the photo at that shape, then caps the longest side.
- macOS: resize, then `sips -c <height> <width> "site/images/hero-kitchen.jpg"` with the pixel height and width that give the slot's ratio, then `node tools/strip-exif.mjs "site/images/hero-kitchen.jpg"` last.

Centred is right most of the time and wrong sometimes: a person standing at one edge, a sign in the top corner. Show the owner the result and ask whether the crop kept what matters. If it did not, they crop that one by hand (Photos, Edit, Crop, the ratio from `data-aspect`) and you use their version. Say which of you cropped it and to what ratio, either way.

Then put the `<img>` inside the figure with `src`, `width`, `height` and real alt text, and remove `is-empty` from the figure. A slot with no photo keeps `is-empty` and stays exactly as it is; the CSS is built for both states.

## Logos

PNG with transparency stays PNG: give a `.png` destination. Max side 600. SVG logos are copied as they are; their `<img>` width and height come from the viewBox ratio at the size the logo is displayed.

## The picture a shared link shows

Every design here is drawn to look finished with no photographs, and a page with no `og:image` shares to WhatsApp, Facebook and LinkedIn as a grey box with the address under it. So the site always has one. `node tools/social-card.mjs` draws `site/images/social-card.png`, 1200 by 630, from the rendered page: the design's own ground, its display face, the business name, the promise and the way to act. It needs no photograph, no logo and no key, it asks the internet for nothing, and it is type on a colour, never anything a person could mistake for a picture of their premises, their team or their work. It draws `site/apple-touch-icon.png` in the same run, from `favicon.svg`. Run it again whenever the promise, the accent or the favicon changes.

**A real photograph of the business beats it.** If the owner has one that reads at the size a phone shows it, use that instead: resize and crop it to 1200 by 630 like any other photo (`-MaxSide 1200 -Aspect 40:21` on Windows, which is 1200 by 630 to the pixel; on macOS resize then `sips -c 630 1200`), save it as `site/images/share.jpg` under 600 KB, and let `deploy` point `og:image` at that. Judge it at thumbnail size: a wide shot of a street reads as a grey smudge in a message, a face, a van or a plate of food does not. Where a page has a photograph of its own, a card for that page beats the site's one, and `node tools/social-card.mjs --page /hot-water/` draws it.

The checker warns while there is no card and blocks once the site has an address and a page has no `og:image`, because from that moment it is one command and one line.

## Check

`ls -l site/images/`. Anything over 400 KB goes again with a smaller `-MaxSide` (1200, then 1000). The hero alone may go to 600 KB.

Then `node tools/strip-exif.mjs site/images/*.jpg site/images/*.png` once over the whole folder, whichever machine this is. It says "nothing to take out" for every file that is already clean, so it costs nothing to run and it is the cheapest way to be sure the Mac path and a photo the owner dropped in by hand both got it. `node tools/check.mjs` asks the same question again at review and warns if anything is still carrying a location.

Every `<img>` gets width and height attributes matching the file, and alt text that says what is in the picture for someone who cannot see it ("Jane fitting a boiler in a customer's kitchen"), or `alt=""` when the image is purely decorative.
