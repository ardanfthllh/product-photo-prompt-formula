// The Product Photo Prompt Formula — make.fun entry generator.
// Writes one reusable fill-in prompt template plus one filled example
// to entry.txt in the output directory. Node standard library only.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEMPLATE =
  "FORMULA: Photorealistic studio e-commerce photo of [product], " +
  "[material/color], centered, [composition/negative space], on [surface], " +
  "seamless [background], [1-2 scale props], " +
  "[lighting: large softbox 45° left, fill right, rim behind], " +
  "[angle: eye-level/45°/top-down], [lens: 85mm, f/8], " +
  "[style: clean premium/minimal], [4:5 crop], sharp, true colors, soft shadow; " +
  "no hands/clutter/warped text/glare/logos.";

const EXAMPLE =
  "EXAMPLE: Photorealistic studio e-commerce photo of matte sage ceramic " +
  "mug, centered, negative space left for headline, on pale oak, seamless " +
  "cream backdrop, coffee beans, linen napkin, large softbox 45° left, fill " +
  "right, rim behind, 45° angle, 85mm, f/8, clean premium style, 4:5 crop, sharp " +
  "glaze, true color, soft shadow; no hands/clutter/warped text/glare/logos.";

const entry = `${TEMPLATE}\n${EXAMPLE}`;

// --- Validation: fail loudly rather than emit an entry the gate rejects. ---

const MAX_CHARS = 780;
const MAX_WORDS = 119; // brief: under 120 words in all

function countWords(text: string): number {
  return text.split(/\s+/).filter((w) => w.length > 0).length;
}

function assert(condition: boolean, message: string): void {
  if (!condition) throw new Error(`entry validation failed: ${message}`);
}

const charCount = [...entry].length;
const wordCount = countWords(entry);

assert(entry.trim().length > 0, "entry is empty");
assert(!/\t| {2}/.test(entry), "entry must use single spaces, no tabs");
assert(charCount >= 1 && charCount <= MAX_CHARS, `${charCount} chars, gate allows 1-${MAX_CHARS}`);
assert(wordCount <= MAX_WORDS, `${wordCount} words, brief allows under 120`);

// Every photographic decision must be locked as a named slot in the template.
const requiredSlots = [
  "[product]",
  "[material/color]",
  "[composition/negative space]",
  "[surface]",
  "[background]",
  "[1-2 scale props]",
  "[lighting:",
  "[angle:",
  "[lens:",
  "[style:",
  "[4:5 crop]",
];
for (const slot of requiredSlots) {
  assert(TEMPLATE.includes(slot), `template is missing slot ${slot}`);
}

// Negative constraints ride along so sellers do not have to invent them.
assert(TEMPLATE.includes("no hands/clutter/warped text/glare/logos"), "template missing negatives");

// The example must be fully filled: no placeholders left, one specific product.
assert(!EXAMPLE.includes("[") && !EXAMPLE.includes("]"), "example still has placeholders");
assert(EXAMPLE.includes("matte sage ceramic mug"), "example product missing");
for (const resolved of ["softbox", "45° angle", "85mm", "f/8", "premium style", "seamless cream backdrop"]) {
  assert(EXAMPLE.includes(resolved), `example does not resolve: ${resolved}`);
}

// --- Output -----------------------------------------------------------------

const outDir =
  process.env.OUTPUT_DIR ?? process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, entry, "utf8");

console.log(`wrote ${outPath}: ${charCount} chars, ${wordCount} words`);
