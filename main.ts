// The Funniest Gym Excuse — make.fun entry.
// Writes one line, the funniest excuse for skipping the gym today,
// to /output/entry.txt. Deterministic: same bytes on every run.
// No model calls, no randomness, no clock, no network, no input
// beyond the excuse.txt shipped in this repository.

import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const excuse = readFileSync(
  join(dirname(fileURLToPath(import.meta.url)), "excuse.txt"),
  "utf-8",
).trimEnd();

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, excuse + "\n", "utf-8");

// Self-check: the gate requires UTF-8 text of 1-200 characters,
// not only whitespace, a single line. The trailing newline is the
// file terminator, not part of the entry text.
const written = readFileSync(outPath, "utf-8");
const body = written.replace(/\n$/, "");
if (body.length < 1 || body.length > 200) {
  throw new Error(`entry is ${body.length} characters, must be 1-200`);
}
if (!body.trim()) throw new Error("entry is only whitespace");
if (body.includes("\n")) throw new Error("entry must be a single line");
if (written !== excuse + "\n") {
  throw new Error("read-back does not match what was written");
}
console.log(`Wrote ${body.length} characters to ${outPath}`);
