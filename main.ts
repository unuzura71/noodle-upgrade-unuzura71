// One Pack, One Seriously Upgraded Bowl
// Writes the recipe text to $MAKEFUN_OUTPUT_DIR/entry.txt (or /output/entry.txt).
// Gate: UTF-8 text, 1-1000 characters, not only whitespace.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE = [
  "MISO-BUTTER BLACK GARLIC NOODLES",
  "",
  "Broth boost: 1 tsp white miso, 10 g butter, 1 tsp black-garlic oil, 1 tsp vinegar, 1/2 tsp sugar.",
  "Protein: 1 egg, 60 g chicken thigh, sliced thin.",
  "Veg: 1 spring onion, 40 g sprouts, a handful of spinach.",
  "Toppings: 1 tsp sesame, chilli flakes, 1/2 lime.",
  "",
  "1. Boil 500 ml water; cook noodles 2 min, medium-high.",
  "2. Whisk miso, butter, oil, vinegar, sugar in bowl with 2 tbsp hot water.",
  "3. Poach the egg in the pot, last 2 min (or fry 2 min, sunny-side up).",
  "4. Drain, keep 120 ml water. Toss noodles in the bowl with miso butter and water, 20 sec, until glossy.",
  "5. Top with chicken (fried 3 min a side), spinach (wilts 30 sec), sprouts, spring onion, sesame, chilli, lime.",
  "",
  "Variations: (1) Spicy peanut — swap miso for 1 tbsp peanut butter + 1 tsp chilli crisp. (2) Breakfast ramen — swap chicken for crispy bacon.",
  "",
  "Tips: (1) Use half the sachet — rich, not salty. (2) Toss off the heat — springy, never soggy. (3) Lime last — acid lifts the butter, broth stays rich.",
  "",
].join("\n");

const text = RECIPE.trimEnd() + "\n";
const chars = [...text].length;
if (chars < 1 || chars > 1000) {
  throw new Error(`entry.txt must be 1-1000 characters, got ${chars}`);
}
if (!text.trim()) throw new Error("entry.txt must not be only whitespace");

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
console.log(`wrote entry.txt (${chars} chars) to ${outDir}`);
