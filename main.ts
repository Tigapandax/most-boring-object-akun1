// One-line review of the most boring everyday object: a doorstop.
// The program writes the review to /output/entry.txt — the sealed
// scorer reads that file, so stdout alone would score Valid 0.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const review =
  "My doorstop has held the same door open for six years without a single thank-you, promotion, or day off — and it has never once complained.";

function checked(text: string): string {
  const trimmed = text.trim();
  if (trimmed.length < 1 || trimmed.length > 200) {
    throw new Error(`review must be 1-200 characters, got ${trimmed.length}`);
  }
  if (!/\S/.test(trimmed)) {
    throw new Error("review must not be only whitespace");
  }
  if (/\n/.test(trimmed)) {
    throw new Error("review must stay inside one line");
  }
  return trimmed;
}

const line = checked(review);
const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n");
console.log(line);
