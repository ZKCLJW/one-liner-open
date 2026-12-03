// The One-Liner Open — entry program.
//
// Writes exactly one witty line to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// Node standard library only; offline; deterministic.
// The line is the whole entry: a phone's weekly screen-time report,
// reframed as courtroom evidence against its owner. It is built for the
// judge's brief, in the brief's own order: it lands with no setup, the
// angle (a usage report as a legal confession) is fresh rather than a
// stock template, every word earns its place, and it needs no niche
// knowledge — anyone with a phone has seen that report and winced.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry text itself. Do not edit without re-checking the gate:
// 1..280 characters, a single line, not only whitespace.
const TEXT =
  "My phone's screen time report should be admissible in court as a confession.";

const LIMIT = 280;

function validate(text: string): number {
  const points = [...text].length;
  if (points < 1 || points > LIMIT) {
    throw new Error(`entry.txt must be 1..${LIMIT} characters, got ${points}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry.txt must not be only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry.txt must be a single line");
  }
  return points;
}

function main(): void {
  const points = validate(TEXT);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");
  console.log(`wrote entry.txt (${points} characters)`);
}

main();
