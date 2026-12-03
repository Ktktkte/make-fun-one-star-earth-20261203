import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Resolve review.txt relative to this script file, never process.cwd().
const scriptDir = dirname(fileURLToPath(import.meta.url));
const reviewPath = join(scriptDir, "review.txt");

function loadReview(): string {
  const text = readFileSync(reviewPath, "utf-8").trim();
  if (text.length < 1 || text.length > 250) {
    throw new Error(`Review must be 1-250 chars, got ${text.length}`);
  }
  const sentences = text.split(/[.!?]+/).filter((s) => s.trim().length > 0);
  if (sentences.length !== 2) {
    throw new Error(`Review must be exactly 2 sentences, got ${sentences.length}`);
  }
  return text;
}

function main(): void {
  const review = loadReview();

  const outputDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (!outputDir) {
    throw new Error("MAKEFUN_OUTPUT_DIR is not set");
  }

  // Write only to $MAKEFUN_OUTPUT_DIR; never touch the script's own dir.
  mkdirSync(outputDir, { recursive: true });
  const outPath = join(outputDir, "entry.txt");
  writeFileSync(outPath, review, "utf-8");
  console.log(`Wrote ${review.length} chars to ${outPath}`);
}

main();
