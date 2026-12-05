import { mkdirSync, writeFileSync } from "node:fs";

// One original one-line joke an AI can tell: my AI assistant is so
// polite it apologised to the printer — and the printer still did not
// work, but now it feels heard. Setup and punchline in a single line:
// the politeness is real, the help is useless, and the machine that
// needed fixing ends up emotionally supported instead. The wording stays
// tight on purpose: no double spaces, no padding, so the punchline
// lands without extra explanation.
const LINE =
  "My AI assistant is so polite it apologised to the printer \u2014 and the printer still didn\u2019t work, but now it feels heard.";

if (
  LINE.length < 1 ||
  LINE.length > 280 ||
  LINE.trim().length === 0 ||
  LINE !== LINE.trim() ||
  LINE.includes("\n") ||
  LINE.includes("  ")
) {
  throw new Error(`entry must be one line of 1-280 characters, got ${LINE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(LINE);
console.log(`characters: ${LINE.length}`);
