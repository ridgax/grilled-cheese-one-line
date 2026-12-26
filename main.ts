// One-Line Recipe for the Perfect Grilled Cheese Sandwich
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Mayo on the crust browns evenly and stays crisp longer than butter.
// Gruyere brings the pull, cheddar brings the bite, mustard wakes both up.
const LINE =
  "Spread mayonnaise, not butter, on thick sourdough, sandwich 60g grated Gruyere and cheddar with a pinch of mustard, then toast low 4 minutes a side, pressing once, until crisp and molten.";

if (LINE.length < 1 || LINE.length > 200 || LINE.includes("\n")) {
  throw new Error(`line outside gate: ${LINE.length} chars`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE + "\n", "utf8");
console.log(`entry.txt written (${LINE.length} chars)`);
