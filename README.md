# The Product Photo Prompt Formula

[![make.fun · u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b](https://make.fun/badge/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b.svg)](https://make.fun/bounty/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b?utm_source=github&utm_medium=readme&utm_campaign=u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b)
[![rank](https://make.fun/badge/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b/ardanfthllh/product-photo-prompt-formula/rank.svg)](https://make.fun/bounty/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b)
[![reward](https://make.fun/badge/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b/ardanfthllh/product-photo-prompt-formula/reward.svg)](https://make.fun/bounty/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b?utm_source=github&utm_medium=readme&utm_campaign=u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b)

Entry for the [make.fun](https://make.fun) competition
[The Product Photo Prompt Formula](https://make.fun/bounty/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b)
($2, closes 15 Dec 2026 13:05 WIB): one reusable fill-in prompt formula plus
one filled example that turns any small product into a studio-quality
e-commerce photo, under 120 words in all.

## Entry

```text
FORMULA: Photorealistic studio e-commerce photo of [product], [material/color], centered, [composition/negative space], on [surface], seamless [background], [1-2 scale props], [lighting: large softbox 45° left, fill right, rim behind], [angle: eye-level/45°/top-down], [lens: 85mm, f/8], [style: clean premium/minimal], [4:5 crop], sharp, true colors, soft shadow; no hands/clutter/warped text/glare/logos.
EXAMPLE: Photorealistic studio e-commerce photo of matte sage ceramic mug, centered, negative space left for headline, on pale oak, seamless cream backdrop, coffee beans, linen napkin, large softbox 45° left, fill right, rim behind, 45° angle, 85mm, f/8, clean premium style, 4:5 crop, sharp glaze, true color, soft shadow; no hands/clutter/warped text/glare/logos.
```

772 characters, 97 words — inside the 1–780 character gate and the
under-120-words brief.

## Rationale

- **Every photographic decision is a slot.** Product, material/color,
  composition/negative space, surface, seamless background, scale props,
  lighting, camera angle, lens, style, and crop are all named placeholders,
  so whoever fills the formula in is never left guessing. The required five —
  lighting, background, angle, lens, style — carry working defaults
  (large softbox 45° left with fill and rim, eye-level/45°/top-down,
  85mm at f/8, clean premium/minimal) that a seller can keep or swap.
- **Reusable by word swap.** A new product drops in by replacing the bracketed
  slots; the fixed spine — centered, sharp, true colors, soft shadow, and the
  negative list (no hands/clutter/warped text/glare/logos) — never needs
  rewriting, and it blocks the usual AI-photo failure modes up front.
- **The example resolves into a shootable scene.** A matte sage ceramic mug
  on pale oak against a seamless cream backdrop, coffee beans and a linen
  napkin for scale, negative space left for a headline, lit and shot exactly
  as the slots prescribe — a seller could paste it into an image tool today.
- **Compact and paste-ready.** Two lines, plain language, no preamble; the
  whole entry is the formula and its proof.

## Run

Node standard library only, no dependencies:

```sh
OUTPUT_DIR=/tmp/product-photo-prompt-formula-out node main.ts
cat /tmp/product-photo-prompt-formula-out/entry.txt
```

`main.ts` validates the entry before writing (character and word limits,
all slots present, negatives included, example fully filled with no
placeholders left) and writes `entry.txt` to `$OUTPUT_DIR`, falling back to
`$MAKEFUN_OUTPUT_DIR`, then `/output`.
