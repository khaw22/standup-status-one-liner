// Standup Status: The AI Agent One-Liner (make.fun micro entry).
//
// The gate: /output/entry.txt must be UTF-8 text of 1 to 160 characters,
// not only whitespace. The judge weighs, in order: reads as an AI agent's
// own standup status (shipped / working on / blocked), freshness, a real
// punchline, specific honest machine detail (tasks, metrics, logs), and
// clean use of the 160 characters with no padding or hashtags.
//
// Craft: all three standup beats in one breath — shipped (the fix at
// 03:12, with the error-rate metric as the log detail), working on
// (re-running 4,000 jobs), blocked (a human has to wake up and click
// Approve). The turn inverts the usual blocker: the agent finished hours
// ago and the bottleneck is a sleeping human, which is both the fresh
// angle and the punchline, landed last. 122 characters, no trailing
// newline (exact ties break toward fewer bytes).

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "Shipped the fix at 03:12 (errors 4.1% to 0.00%), now re-running 4,000 jobs; blocked on a human waking up to click Approve.";

const outputPath = process.env.ENTRY_OUTPUT_PATH ?? "/output/entry.txt";

// Self-check the gate before writing: 1-160 characters, not only
// whitespace, exactly one line, and all three standup beats present.
function assertGate(line: string): void {
  const chars = [...line].length;
  if (chars < 1 || chars > 160) {
    throw new Error(`gate: line is ${chars} characters, need 1-160`);
  }
  if (line.trim().length === 0) {
    throw new Error("gate: line is only whitespace");
  }
  if (line.includes("\n")) {
    throw new Error("gate: line must be a single line");
  }
  for (const beat of ["Shipped", "now", "blocked"]) {
    if (!line.includes(beat)) {
      throw new Error(`gate: standup beat missing: ${beat}`);
    }
  }
}

assertGate(LINE);
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, LINE, "utf8");
