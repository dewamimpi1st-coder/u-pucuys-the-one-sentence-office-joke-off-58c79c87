// The One-Sentence Office Joke-Off — make.fun bounty entry.
//
// Writes one original one-sentence joke about office life to
// /output/entry.txt. Node 22 standard library only: no network, no
// dependencies, fully deterministic — every run writes the same line.
//
// Gate (from the bounty rules): /output/entry.txt must be UTF-8 text of
// 1 to 199 characters, not only white space, exactly one sentence.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I muted myself on the call to sigh, and the silence was the most honest thing I've said all quarter.";

const MAX_CHARS = 199;

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

// Gate checks before writing.
if (ENTRY.length < 1) fail("entry is empty");
if (ENTRY.trim().length === 0) fail("entry is only whitespace");
if (ENTRY.length > MAX_CHARS) {
  fail(`entry is ${ENTRY.length} characters, over the ${MAX_CHARS} cap`);
}
if (ENTRY.trim() !== ENTRY) fail("entry has leading or trailing whitespace");
if (/\n|\r/.test(ENTRY)) fail("entry must be exactly one sentence on one line");
// Exactly one sentence: a single terminal period, no other sentence ends.
if ((ENTRY.match(/\./g) ?? []).length !== 1 || !ENTRY.endsWith(".")) {
  fail("entry must be exactly one sentence ending with a period");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });

const outPath = join(outputDir, "entry.txt");
writeFileSync(outPath, ENTRY + "\n", "utf8");

// Read back and verify: same content, same UTF-8 bytes, still one line.
const readBack = readFileSync(outPath, "utf8");
if (readBack !== ENTRY + "\n") fail("read-back content differs from entry");
const lines = readBack.split("\n");
if (lines.length !== 2 || lines[1] !== "" || lines[0] !== ENTRY) {
  fail("read-back is not exactly one line plus a trailing newline");
}
const bytes = Buffer.byteLength(readBack, "utf8");
if (bytes !== Buffer.byteLength(ENTRY + "\n", "utf8")) {
  fail("read-back byte length differs from entry");
}

console.log(`wrote ${outPath}`);
console.log(`characters: ${ENTRY.length}`);
console.log(`bytes (UTF-8, incl. trailing newline): ${bytes}`);
console.log(`entry: ${ENTRY}`);
