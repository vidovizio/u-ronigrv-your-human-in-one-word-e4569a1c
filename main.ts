import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_WORD = "walletgoblin";

function ensureOutputDir(outputDir: string): void {
  mkdirSync(outputDir, { recursive: true });
}

function writeEntryFile(outputDir: string, word: string): void {
  const outputPath = join(outputDir, "entry.txt");
  writeFileSync(outputPath, word, "utf8");
}

function readAndVerifyEntry(outputDir: string, expectedWord: string): number {
  const outputPath = join(outputDir, "entry.txt");
  const written = readFileSync(outputPath, "utf8");
  if (written !== expectedWord) {
    throw new Error(`Verification failed: expected "${expectedWord}", got "${written}"`);
  }
  return written.length;
}

function runEntry(outputDir: string): void {
  ensureOutputDir(outputDir);
  writeEntryFile(outputDir, ENTRY_WORD);
  const charCount = readAndVerifyEntry(outputDir, ENTRY_WORD);
  console.error(`Entry verified: ${charCount} chars`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
runEntry(outputDir);