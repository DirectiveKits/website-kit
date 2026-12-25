---
name: art-direction
description: "Craft skill: settle a visual thesis before any CSS is written. Picks a real aesthetic territory, a two or three colour ink/paper/accent palette with measured contrast, a type pairing, a spacing rhythm and a banned list, and writes it to content/art-direction.md for the owner to approve. Fires when the owner wants something distinctive, a brand showcase or 'not another template', and before build on any showcase-tier site."
---

# Art direction

A page looks designed when every choice answers to one idea, and generic when each choice was the default. This skill produces that idea in writing, before `build` touches a stylesheet. It reads `content/brief.md` first and never re-asks what is recorded there. Pair it with `reference-board` (what the owner admires) and `concepts` (two or three ways to realise the thesis).

Output: `content/art-direction.md`, under one screen, which the owner approves. Record `Art direction: approved <date>` under `## Decisions` in the brief.

## 1. The thesis, in one sentence

Write: "This site feels like **X** because the business is **Y**." X is a territory with edges, not an adjective. "Modern, clean and professional" is not a territory; every site claims it.

Real territories to choose from or combine: printed programme and ticket stub; hardware-store signage; botanical field guide; shipping manifest; gallery wall label; record sleeve; workshop blueprint; menu card under a lamp; newspaper classifieds; swatch book. Take it from the business's actual materials, the owner's references and the place, never from a trend. If you cannot say which object on the owner's bench the page resembles, keep looking.

Add one **tension**: a single deliberate contrast that gives the page a pulse (huge type against a tiny caption; warm paper against one hard black rule; plain grid with one broken-out image). One tension, not four.

## 2. Palette: ink, paper, accent

Two or three colours, each with a job. More colours means the job is undefined.

- **Paper**: the page background. Rarely pure white; pick a temperature (cream, bone, cool grey, near-black).
- **Ink**: all body text and rules. Contrast against paper at least 7:1 for body, never below 4.5:1.
- **Accent**: used for the primary action and at most two other things. Contrast against paper at least 4.5:1 if it carries text, 3:1 if it is a shape or large type.

Write each as a hex and as a CSS custom property, and state the measured ratio, not an estimate. Compute it:

```
node -e "const l=h=>{const c=[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255).map(v=>v<=.03928?v/12.92:((v+.055)/1.055)**2.4);return .2126*c[0]+.7152*c[1]+.0722*c[2]};const[a,b]=process.argv.slice(1).map(l);console.log(((Math.max(a,b)+.05)/(Math.min(a,b)+.05)).toFixed(2))" "#1a1714" "#f4efe6"
```

If the owner has a logo, the accent comes from it; the ink and paper still get chosen on purpose.

## 3. Type pairing

One display face with character, one quiet body face. The kit's rule holds: no font from anyone else's server. The display face is a self-hosted WOFF2 subset under 40 KB in the design's own folder, under an open licence shipped beside it; body is the system stack unless a second subset earns its weight.

State the pairing and what each does: "Display: <face>, set large, tight, one weight. Body: system serif at 18px, 1.55 line height, 62ch." Say which characters the subset needs (Latin, the punctuation and figures the page uses). Fall-back stacks are part of the spec, with `font-display: swap` and `size-adjust` so the swap does not shift the layout.

## 4. Rhythm and surface

- **Spacing scale**: pick a base and a ratio (8px, with steps 8, 16, 24, 40, 64, 104). Every gap on the page is one of those. Write the section padding as one value on desktop and one on phone.
- **Grid**: a column count and a gutter. State what is allowed to break it (usually one thing per section).
- **Surface**: flat paper, a visible rule, a grain, a hard offset shadow, or nothing. Choose one. Radii are one value or none; a mix of 4, 12, 24 and 999 is the sign nobody chose.
- **Imagery**: the owner's own photographs, cropped to one ratio, or type alone. Never a stock photo dressed as their premises (hard rule in `AGENTS.md`).

## 5. The banned list

Write this into the spec so `build` and `visual-review` can hold the page against it. Start from these and add what the territory rules out:

- purple, indigo or blue-to-pink gradients, and gradient text
- glassmorphic floating cards with blurred backdrops
- three equal icon-in-a-circle boxes under a centred heading
- a stock-photo hero with a dark overlay and centred white text
- rounded pills on every button, tag and badge
- emoji as icons; identical drop shadows on everything
- centred everything; a centred H1 over a centred paragraph over two centred buttons
- "Welcome to", "Your trusted partner", "We pride ourselves", and invented stats

## 6. Write it and get a yes

`content/art-direction.md` holds: thesis and tension; palette with hex, variable name and ratio; type pairing with sizes and measure; spacing scale and grid; surface; image treatment; the banned list. Read it back in four or five plain sentences, not as a table of values, and wait for a yes. Change it only when the owner asks, and say what else moves when it does.

Then hand on: `reference-board` if there is none yet, `concepts` to see the thesis in two or three shapes, `build` when one is chosen.
