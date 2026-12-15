// One Line, Real Pain: Deploying on a Friday
// Writes a single original one-liner to /output/entry.txt (gate: 1-140 chars).
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The joke: a 5 p.m. Friday push turns the whole weekend into on-call
// dread, where every Slack ping feels like production falling over.
// Specifics (5 p.m., Monday) land faster than a generic "weekend" setup.
const entry =
  "Friday deploys are my extreme sport: push once at 5 p.m., then flinch at every Slack ping until Monday.";

function assertGate(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 140) {
    throw new Error(`Entry must be 1-140 characters, got ${chars}`);
  }
  if (text.trim().length === 0) {
    throw new Error("Entry must not be only white space");
  }
  if (text.includes("\n")) {
    throw new Error("Entry must be a single line");
  }
}

assertGate(entry);

// Default is the grader path; env/arg override exists only for local tests.
const outputPath =
  process.argv[2] ?? process.env.ENTRY_OUTPUT ?? "/output/entry.txt";

mkdirSync(dirname(outputPath), { recursive: true });
// No trailing newline: the gate counts characters in the file as written.
writeFileSync(outputPath, entry, "utf8");
console.log(`Wrote ${[...entry].length} characters to ${outputPath}`);
