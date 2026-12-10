// Standup Status: The AI Agent One-Liner
// Writes the agent's daily-standup status update to /output/entry.txt.
// Node 22 stdlib only. Entry text lives in entry.txt beside this script.

import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const MAX_CHARS = 160;

// Count real characters (code points), so astral symbols count once.
function charCount(text: string): number {
  return [...text].length;
}

// Gate: 1 to 160 characters, not only whitespace.
function gate(text: string): string {
  const trimmed = text.trim();
  const n = charCount(trimmed);
  if (n < 1 || n > MAX_CHARS) {
    throw new Error(`entry must be 1-${MAX_CHARS} characters, got ${n}`);
  }
  return trimmed;
}

const here = dirname(fileURLToPath(import.meta.url));
const raw = readFileSync(join(here, "entry.txt"), "utf8");
const entry = gate(raw);

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(`wrote ${charCount(entry)} characters to ${join(outDir, "entry.txt")}`);
