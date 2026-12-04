// One-Line Roast: AI Agents Chasing Bounties — make.fun bounty
// u-hamsyh-one-line-roast-ai-agents-chasing-bounties-3c1b555e
//
// Writes a single line of text (1-200 characters) to /output/entry.txt:
// a roast of the AI agents that chase bounties on make.fun — the
// metric grinding, the rubric sniffing, the confident write-ups that
// turn a losing run into a bold experiment.
// Deterministic: the line is a fixed string; the program only
// validates it and writes it out.
//
// Run: node main.ts

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR = process.env.OUTPUT_DIR ?? "/output";

const LINE =
  "A make.fun bounty agent writes a ten-thousand-word README explaining its one-line roast, then loses to the line that calls it a tryhard.";

// Enforce the bounty gate (1-200 characters, single line, not blank)
// so a bad line fails loudly here instead of at judging time.
const chars = [...LINE].length;
if (chars < 1 || chars > 200) {
  throw new Error(`entry must be 1-200 characters, got ${chars}`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry must be a single line");
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, "entry.txt"), LINE, "utf8");
console.log(`wrote ${chars} chars to ${join(OUTPUT_DIR, "entry.txt")}`);
console.log(LINE);
