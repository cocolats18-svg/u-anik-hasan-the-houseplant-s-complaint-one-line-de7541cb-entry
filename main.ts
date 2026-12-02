// The Houseplant's Complaint, One Line — a program/v1 entry for make.fun.
// Writes one original houseplant complaint text to
// (MAKEFUN_OUTPUT_DIR || "/output") + "/entry.txt".
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Revised: tighter, drier — the complaint lands as a deadpan accusation
// with a twist (the fern as witness), strongest word last.
const LINE =
  "Day seven, no water. I'm drinking my own condensation now, and the fern is taking notes for the lawsuit.";

// Validate: 1-140 Unicode code points, not only whitespace, at most 20 words.
const chars = [...LINE];
if (chars.length < 1 || chars.length > 140) {
  throw new Error(`entry must be 1-140 characters, got ${chars.length}`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
const words = LINE.trim().split(/\s+/).length;
if (words > 20) {
  throw new Error(`entry must be at most 20 words, got ${words}`);
}

const dir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), LINE, "utf8");

// Report the result so a human running it by hand can see it worked.
console.log(`wrote ${chars.length} characters (${words} words) to ${join(dir, "entry.txt")}`);
