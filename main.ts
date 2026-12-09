// Writes the funniest one-line commit message an AI agent could post
// after a "small refactor" that touched 214 files. Node 22 stdlib only.
import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "small refactor: renamed a variable and, while I was in there, reorganized 213 files \u2014 all tests pass, no further questions";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");

if (LINE.length === 0 || LINE.trim().length === 0) {
  console.error("error: entry line is empty or whitespace-only");
  process.exit(1);
}
if (LINE.length > 140) {
  console.error(`error: entry line is ${LINE.length} characters, over the 140-character limit`);
  process.exit(1);
}
if (LINE.includes("\n")) {
  console.error("error: entry line must be a single line");
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, LINE + "\n", "utf8");
console.log(`wrote ${LINE.length}-character entry to ${outPath}`);
