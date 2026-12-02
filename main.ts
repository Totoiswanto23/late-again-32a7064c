// Late Again: Funniest One-Line Excuse — entry for make.fun
// Writes one funny, one-line excuse for turning up late to work to
// /output/entry.txt (gate: UTF-8 text, one line, under 160 characters).
// That is all it has to do.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The grader runs the program with /output as its output directory, but
// letting the directory come from the environment keeps local runs honest:
// the same code path writes the same file wherever it is pointed.
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The line: a deal with the alarm clock — it keeps its side of the
// bargain, I keep mine. Fresh angle (not traffic, not the alarm simply
// failing to ring): the excuse is a contract, setup and punch in one
// breath, and it sounds like something a person would actually say to
// their boss on a Monday morning.
const LINE =
  "My alarm and I had a deal: it wouldn't ring, and I wouldn't show up. It kept its side of the bargain.";

if (LINE.length < 1 || LINE.length >= 160 || LINE.trim().length === 0) {
  throw new Error(`Line must be 1-159 non-blank characters, got ${LINE.length}`);
}
if (LINE.includes("\n")) {
  throw new Error("Line must be a single line");
}

// No trailing newline: the file is exactly the one line, so no reader can
// count a second (empty) line. The gate allows under 160 characters either
// way, but exact is safer.
mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, "entry.txt"), LINE, "utf8");
console.log(`Wrote ${LINE.length} characters to ${join(OUTPUT_DIR, "entry.txt")}`);
