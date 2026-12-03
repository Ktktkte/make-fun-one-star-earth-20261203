import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

function main(): void {
  const scriptDir = dirname(fileURLToPath(import.meta.url));
  const reviewPath = join(scriptDir, "review.txt");
  const review = readFileSync(reviewPath, "utf-8");

  if (review.trim().length === 0) {
    throw new Error("review.txt is empty");
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (!outDir) {
    throw new Error("MAKEFUN_OUTPUT_DIR is not set");
  }

  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), review, "utf-8");
}

main();
