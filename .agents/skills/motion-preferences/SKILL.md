---
name: motion-preferences
description: "Craft skill: ship motion that feels expensive, runs smoothly and respects every visitor. Composited properties only, calibrated easing and durations, a mandatory prefers-reduced-motion path that keeps meaning, nothing flashing above three times a second, canvas and animation-frame loops that pause off screen and in background tabs, and verification with node tools/check.mjs --tier showcase or --tier interactive. Fires whenever any animation, transition or canvas is added to a site."
---

# Motion preferences

Motion that works is short, purposeful and invisible until it is missing. Motion that fails stutters, shifts the layout, makes some visitors ill, or hides the content. Run this skill whenever animation is added, on any tier, and alongside `scroll-story` and `kinetic-type`.

## 1. What may move

Only properties the browser can composite on the graphics card:

- `transform` (translate, scale, rotate), `opacity`, and `clip-path` for wipes.
- Never animate `width`, `height`, `top`, `left`, `margin`, `padding`, `border`, `font-size` or `box-shadow`; they force layout on every frame. For a growing bar use `transform: scaleX()` with `transform-origin: left`; for a shadow, fade a pseudo-element's `opacity`.
- `will-change: transform` only on an element that is moving right now, removed after; applied to many things it uses memory and slows the page down.
- Reserve space for anything that appears so the layout does not jump (Cumulative Layout Shift stays at zero).

## 2. Timing and easing

| Job | Duration | Curve |
|---|---|---|
| Hover, focus, press | 150–250 ms | `cubic-bezier(0.2, 0, 0, 1)` |
| Small panel, menu, toggle | 200–300 ms | `cubic-bezier(0.2, 0, 0, 1)` |
| Entrance, reveal | 400–700 ms | `cubic-bezier(0.16, 1, 0.3, 1)` |
| Exit | 150–250 ms | `cubic-bezier(0.4, 0, 1, 1)` |

Put them in custom properties (`--ease-out`, `--dur-quick`, `--dur-enter`) so the whole site speaks with one voice. Default `ease` and `linear` on UI are the mark of an unconsidered page; `linear` is right only for a scroll-linked scrub. Stagger by 40–80 ms, with at most six staggered items. Distances are small: 8–32px, scale 0.96–1.04. Big movement reads as a mistake.

## 3. The reduced-motion path is not optional

Every site with CSS animation, transition or script-driven movement carries this:

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

That is the floor, not the design. Then make each effect do the right thing:

- Reveals: the content is simply present. Nothing is left at `opacity: 0`.
- Parallax and scrubbing: the element sits at its resting position.
- Auto-playing canvas, video or ticker: a still frame or a play button, not an animation running anyway.
- State changes that carry meaning (an item added, an error, a selected tab) keep a non-motion cue: colour, a mark, a text change. Taking the motion away must not take the information away.

Prefer writing the effect inside `@media (prefers-reduced-motion: no-preference)` so it is opt-in. In script, read `matchMedia("(prefers-reduced-motion: reduce)").matches` and listen for changes.

## 4. Nothing flashes

No element, background or image may flash more than three times in any second, and none may flash a large area at high contrast at all. Infinite animations get a period of at least 0.34 s; a pulse is 1.5 s or slower. The checker blocks quick loops; do not rely on it for strobing inside a canvas or video, which it cannot see.

## 5. Loops that stop when nobody is looking

A `requestAnimationFrame` loop or a `<canvas>` scene left running in a background tab, or below the fold, drains batteries and holds the page back. Every one needs both:

```js
let running = false, frame = 0;
const tick = (t) => { draw(t); frame = requestAnimationFrame(tick); };
const start = () => { if (!running) { running = true; frame = requestAnimationFrame(tick); } };
const stop = () => { running = false; cancelAnimationFrame(frame); };

new IntersectionObserver(([e]) => (e.isIntersecting ? start() : stop())).observe(canvas);
document.addEventListener("visibilitychange", () => (document.hidden ? stop() : visible && start()));
```

(Keep a `visible` flag from the observer so returning to the tab does not restart an off-screen scene.) Cap the canvas to its displayed size times `Math.min(devicePixelRatio, 2)`, draw a single still frame under reduced motion, and give the canvas an accessible name and a text alternative for anything it conveys.

All script is the site's own file, no library from another server, and a handful of lines unless the tier says otherwise.

## 6. Verify

```
node tools/check.mjs --tier showcase --fixes      # CSS motion sites
node tools/check.mjs --tier interactive --fixes   # canvas, loops, controls
```

The checker blocks animation with no reduced-motion block, blocks rapid loops, holds script and CSS to the tier budgets, and on the interactive tier warns when a canvas or animation loop has no `IntersectionObserver` or `visibilitychange` handling. Then by hand: emulate reduced motion and reload; switch tabs and confirm the loop stops; throttle the CPU four times and scroll. Anything that drops frames loses its animation; it does not get more code.
