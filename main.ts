// Funniest Sign on a Haunted Server Room Door — entry validator.
// Reads the one-liner from entry.txt (resolved absolutely from this file),
// checks the 120-char bounty limit, and writes it to the output directory.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const ENTRY_PATH = join(HERE, "entry.txt");
const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR || "/output";

const line = readFileSync(ENTRY_PATH, "utf8").trim();

if (line.length < 1 || line.length > 120 || line.includes("\n")) {
  throw new Error(`entry line invalid: ${line.length} chars (limit 120, single line)`);
}

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(join(OUT_DIR, "entry.txt"), line, "utf8");
console.log(`entry: ${line.length} chars -> ${join(OUT_DIR, "entry.txt")}`);
