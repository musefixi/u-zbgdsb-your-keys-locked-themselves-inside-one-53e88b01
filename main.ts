import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse, spoken by the keys themselves (one sentence, hiding inside).
const line =
  "We only hid behind the fruit bowl for one evening because we're tired of being sat on in your back pocket next to a warm phone and crumpled receipts.";

console.log(line);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR;
try {
  if (outputDir) {
    mkdirSync(outputDir, { recursive: true });
    writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
  } else {
    mkdirSync("/output", { recursive: true });
    writeFileSync("/output/entry.txt", line + "\n", "utf8");
  }
} catch {
  // Entry file is best-effort when no output directory is available;
  // the printed line above remains the entry.
}
