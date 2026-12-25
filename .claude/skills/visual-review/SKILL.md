---
name: visual-review
description: "Craft skill: an honest, ruthless visual critique before the owner sees the site. Captures 1440 and 390 screenshots, audits the first screen, alignment, whitespace, contrast, type rhythm, crops, phone overflow, JavaScript-off and reduced-motion states, then fixes the top real flaws in at most two rounds. Fires at the end of build on any tier, and before showing the owner a changed look."
---

# Visual review

You built the page, so you cannot see it. This skill reads it as a stranger would, finds the flaws that matter, fixes them, and stops. It sits between `build` and `review`: it is taste, where `review` is the gate. It never replaces the checker, and the checker never replaces it.

Read `content/art-direction.md` (the banned list especially) and the design's own README first.

## 1. Capture

```
node tools/check.mjs --shots /tmp/shots
node tools/check.mjs --tier showcase --shots /tmp/shots-showcase    # showcase sites
node tools/check.mjs --tier interactive --shots /tmp/shots-interactive  # interactive sites
```

Use the tier the site is actually on. You get `<page>-1440.png`, `<page>-390.png` and the same with a stand-in photograph in every slot. Open every image, every page. For motion, also capture the page with JavaScript disabled and with `prefers-reduced-motion: reduce` emulated, and look at both. In narrated mode, with no image reading, ask the owner to open the page at a wide window and a narrow one and describe the first screen, then lean on the checker's measurements.

## 2. Audit in this order

Work top to bottom, one pass per page, and write each finding as a short line with the page, the width and the fix.

1. **First screen, 1440 and 390.** Cover the page but the first screen. Can a stranger say what this is, who it is for and what to do, in five seconds? Is the primary action visible without scrolling at 390? Is there one clear focal point, or three things competing?
2. **Hierarchy.** Squint. The order the eye lands should be headline, action, support. If the loudest thing is decoration, fix it.
3. **Alignment and grid.** Left edges line up down the page. Gutters are equal. Nothing is two pixels off. Icons sit on the text baseline.
4. **Whitespace.** Sections breathe by the same amount. Dense next to dense is a wall; one crowded block among airy ones is a mistake. Phone padding is smaller, not absent.
5. **Type rhythm.** Measure 55–70 characters. Line height consistent. No orphan word on its own line in a heading. No more than two faces and three sizes per screen. Numbers line up where compared.
6. **Contrast.** Text over images and on the accent colour is the usual failure. The checker reports ratios; confirm them with your eyes in the screenshot.
7. **Images.** Crops keep the subject (faces and hands not sliced), one aspect ratio per row, sharp at 1440, no stretched pixels, honest alt text, nothing presented as the owner's premises that is not.
8. **Phone.** No sideways scroll, tap targets at least 44px, nothing clipped, the sticky bar not covering the action, the menu reachable.
9. **JavaScript off.** Every heading, paragraph and link is readable and in order; nothing waits at `opacity: 0`.
10. **Reduced motion.** Nothing moves, nothing is missing, meaning intact.
11. **The banned list.** Hold the page against it, line by line: generic gradients, glass cards, three equal icon boxes, stock-photo overlays, pills everywhere, centred everything, filler copy.

## 3. Rank, then fix the few

List findings and sort by how much a stranger would notice: broken or unreadable first, then hierarchy and alignment, then polish. Fix the top five to eight, not all of them. A finding that is a matter of taste against the art direction goes to the owner as a question, not a change.

Fix at source (the CSS or HTML, not a patch on top), then rerun the capture and look again. That is round one. Make a second round for what the first revealed. **Two rounds is the limit.** After that, tell the owner in plain words what is left and why you stopped, rather than tweaking forever. Subtle shifts of two or three pixels are not worth a third round.

## 4. Then the gate

When the pass is done, run:

```
node tools/check.mjs --fixes
```

(with `--tier` when the site is not brochure) and fix every blocker. Then hand to `review`.

## 5. Tell the owner the truth

Report in four or five lines: what was wrong that you fixed, what you left and why, and anything that needs their decision. Show the 1440 and 390 first screens. Do not praise your own work; describe it. If the page leans on a stand-in photograph, say so, and say what it needs from them. Never write that the page will rank, convert or impress anyone; say what it does and what the checks measured.
