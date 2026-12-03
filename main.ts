import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

// Resolve everything relative to this script file, never process.cwd().
const scriptDir = dirname(fileURLToPath(import.meta.url));
const reviewPath = join(scriptDir, "review.txt");

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

// Read the review and copy it verbatim to the output directory.
const review = readFileSync(reviewPath, "utf8");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), review, "utf8");
