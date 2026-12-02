import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MIN_ENTRY_CHARS = 1;
const MAX_ENTRY_CHARS = 140;
const ENTRY_FILENAME = "entry.txt";
const ENTRY_FILE_MODE = 0o644;

const ENTRY: string =
  "DEAD LETTER: Rig a widow's Ouija board with a magnet under the table, yanking the pointer off every letter a real ghost tries to spell.";

function resolveOutputDir(): string {
  const configured = process.env.MAKEFUN_OUTPUT_DIR?.trim();
  return configured && configured.length > 0 ? configured : "/output";
}

function validateEntry(text: string): void {
  const charCount = [...text].length;
  if (
    text.trim().length === 0 ||
    charCount < MIN_ENTRY_CHARS ||
    charCount > MAX_ENTRY_CHARS
  ) {
    throw new Error(
      `Entry violates ${MIN_ENTRY_CHARS}-${MAX_ENTRY_CHARS} character gate (got ${charCount})`,
    );
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("Entry must be a single line with no newline characters");
  }
  if (!/^[\x20-\x7E]+$/.test(text)) {
    throw new Error("Entry must contain only printable ASCII characters");
  }
  if (text !== text.trim()) {
    throw new Error("Entry must not have leading or trailing whitespace");
  }
}

function writeEntryFile(outputDir: string, content: string): string {
  const outputPath = join(outputDir, ENTRY_FILENAME);
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(outputPath, content, {
    encoding: "utf8",
    mode: ENTRY_FILE_MODE,
  });
  chmodSync(outputPath, ENTRY_FILE_MODE);
  return outputPath;
}

function main(): void {
  validateEntry(ENTRY);
  const outputDir = resolveOutputDir();
  writeEntryFile(outputDir, ENTRY);
}

main();
