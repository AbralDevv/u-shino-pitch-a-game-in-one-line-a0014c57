import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY: string =
  "SKETCHY: Pose as a witness to your own heist, steering a sketch artist feature by feature until the portrait matches the cop beside you.";

function resolveOutputDir(): string {
  const configured = process.env.MAKEFUN_OUTPUT_DIR?.trim();
  return configured && configured.length > 0 ? configured : "/output";
}

function main(): void {
  const charCount = [...ENTRY].length;
  if (ENTRY.trim().length === 0 || charCount < 1 || charCount > 140) {
    throw new Error(`Entry violates 1-140 character gate (got ${charCount})`);
  }

  const outputDir = resolveOutputDir();
  const outputPath = join(outputDir, "entry.txt");

  mkdirSync(outputDir, { recursive: true });
  writeFileSync(outputPath, ENTRY, { encoding: "utf8", mode: 0o644 });
  chmodSync(outputPath, 0o644);
}

main();
