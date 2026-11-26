import { mkdirSync, writeFileSync } from "node:fs";

// The funniest one-line error message an AI agent shows when it runs out of
// tokens mid-sentence: the error message itself runs out of tokens, so the
// sentence dies on the dash. 53 characters, inside the 1-140 gate.
const LINE = "Error: out of tokens. The rest of this error message—";

// The gate refuses anything outside 1-140 characters or only whitespace, so
// fail loudly here instead of shipping an invalid entry.
const chars = [...LINE].length;
if (chars < 1 || chars > 140 || LINE.trim().length === 0) {
  throw new Error(`entry line is ${chars} characters, outside the 1-140 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
