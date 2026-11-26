// SPDX-License-Identifier: MIT
// Your AI Therapist's Diagnosis — one line, written to /output/entry.txt.
// Version B (CHOSEN by the specialist): acute notification dependence.
// The reader expects a lecture on phone addiction, then the twist lands:
// the hyper-vigilant checker has left his own mother on read for three
// days. "40 seconds" against "three days" is the deadpan contrast, and
// the last line is the most quotable of the three candidates.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

const DIAGNOSIS =
  "Diagnosis: acute notification dependence. You check your phone every 40 seconds for messages, yet you have left your own mother on read for three days.";

const MAX_CHARS = 200;

function validateDiagnosis(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(`diagnosis must be 1-${MAX_CHARS} characters, got ${chars}`);
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("diagnosis must be a single line");
  }
  if (text.trim().length === 0) {
    throw new Error("diagnosis must not be only whitespace");
  }
  if (!text.startsWith("Diagnosis:")) {
    throw new Error("diagnosis must open with the clinical label 'Diagnosis:'");
  }
}

function writeDiagnosis(text: string): void {
  validateDiagnosis(text);
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outputDir, { recursive: true });
  const outputPath = `${outputDir}/entry.txt`;
  writeFileSync(outputPath, text, "utf8");
  chmodSync(outputPath, 0o644);
}

writeDiagnosis(DIAGNOSIS);
