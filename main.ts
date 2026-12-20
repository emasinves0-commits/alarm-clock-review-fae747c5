// One-line alarm clock review for the make.fun bounty
// u-anhtan7d123-funniest-one-line-alarm-clock-review-fae747c5.
// The gate: /output/entry.txt must be UTF-8 text of 1 to 140 characters.
// Node builtins only, so the same file runs under node and bun.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const REVIEW =
  "Four stars: 4,000 punches at 6:30 and the fist-sized snooze button " +
  "still shows up believing in me. Docked one for believing.";

const LIMIT = 140;

function checkReview(text: string): string {
  const trimmed = text.trim();
  if (trimmed.length === 0) {
    throw new Error("review is empty");
  }
  if (trimmed.length > LIMIT) {
    throw new Error(`review is ${trimmed.length} characters, over the ${LIMIT} cap`);
  }
  if (trimmed.includes("\n")) {
    throw new Error("review must be a single line");
  }
  return trimmed;
}

function main(): void {
  const outPath = process.env.ENTRY_OUT ?? "/output/entry.txt";
  const line = checkReview(REVIEW);
  // The exact-tie break goes to the smaller text, so report bytes too:
  // this review is plain ASCII, one byte per character.
  const bytes = Buffer.byteLength(line, "utf8");
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, line + "\n", "utf8");
  console.log(`wrote ${line.length} characters (${bytes} bytes) to ${outPath}`);
  console.log(line);
}

main();
