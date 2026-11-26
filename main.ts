// SPDX-License-Identifier: MIT
// Your AI Therapist's Diagnosis — one line, written to /output/entry.txt.
// Version A (initial): chronic tab-hoarding. A calm clinical label for a
// very specific digital habit, and the laugh lands on the last clause:
// the "future self" who was definitely going to read that article.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Diagnosis: chronic tab-hoarding. You keep 47 tabs open because closing one feels like abandoning the future self who was definitely going to read that article.";

function validateDiagnosis(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 200) {
    throw new Error(`diagnosis must be 1-200 characters, got ${chars}`);
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("diagnosis must be a single line");
  }
  if (text.trim().length === 0) {
    throw new Error("diagnosis must not be only whitespace");
  }
}

validateDiagnosis(ENTRY);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const outputPath = `${outputDir}/entry.txt`;
writeFileSync(outputPath, ENTRY, "utf8");
chmodSync(outputPath, 0o644);
