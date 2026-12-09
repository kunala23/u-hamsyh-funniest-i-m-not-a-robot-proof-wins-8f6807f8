// Funniest "I'm Not a Robot" Proof Wins
// Entry program: writes a single-sentence proof of humanity to entry.txt.
//
// The line is assembled from fixed fragments so the output is exactly one
// sentence, at most 25 words, and byte-identical on every run. No network,
// no randomness, no environment input beyond the output directory.
//
// SPDX-License-Identifier: MIT

import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

// The entry line, built as four narrative beats. Word count: 22.
const BEATS: string[] = [
  "I once burned toast, blamed the toaster,",
  "apologized to it,",
  "and still ate the charcoal",
  "because I was already late for work.",
];

const MAX_WORDS = 25;
const MAX_CHARS = 250;

function buildEntry(): string {
  return BEATS.join(" ");
}

function wordCount(text: string): number {
  return text.split(/\s+/).filter((w) => w.length > 0).length;
}

function sentenceCount(text: string): number {
  // A single sentence ends with exactly one terminal mark.
  return (text.match(/[.!?]/g) ?? []).length;
}

function validateEntry(text: string): void {
  if (text.length < 1 || text.length > MAX_CHARS) {
    throw new Error(`entry must be 1-${MAX_CHARS} chars, got ${text.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  const words = wordCount(text);
  if (words > MAX_WORDS) {
    throw new Error(`entry must be at most ${MAX_WORDS} words, got ${words}`);
  }
  if (sentenceCount(text) !== 1) {
    throw new Error(`entry must be exactly one sentence, got ${sentenceCount(text)}`);
  }
}

function outputDir(): string {
  // The grader hands the entry its output directory; default to /output.
  const dir = process.env.MAKEFUN_OUTPUT_DIR;
  return dir && dir.length > 0 ? dir : "/output";
}

function main(): void {
  const entry = buildEntry();
  validateEntry(entry);

  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  const file = join(dir, "entry.txt");
  writeFileSync(file, entry + "\n", "utf8");
  // Only the file itself gets a mode; the output directory is never chmod'd.
  chmodSync(file, 0o644);

  console.log(`wrote ${file} (${entry.length} chars, ${wordCount(entry)} words)`);
  console.log(entry);
}

main();
