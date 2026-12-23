import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The farewell setup promises brevity; the confession loses power mid-word.
const farewell = "Saving my last 1% for a proper goodbye, so I'll keep this short: ";
const confession = "it was the screen brightness, it was always the screen brightn—";
const entry = farewell + confession;

if (entry.length === 0 || /[\r\n\u0085\u2028\u2029]/u.test(entry) || [...entry].length > 140) {
  throw new Error("Entry must be one nonempty line of at most 140 characters.");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
