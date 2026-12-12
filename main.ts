// A robot walks into a bar... — one-line joke entry.
// Writes a single line (at most 140 characters) to entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The turn: "opens a tab" is both a bar tab and a browser tab, and
// "crashes" lands in both worlds at once.
const line =
  "A robot walks into a bar, opens a tab, and immediately crashes — he already had 47 open, and not one of them was for drinks.";

const outputDir = process.env.OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
