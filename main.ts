// One Line: The Funniest Excuse for Being Late to Work
// Writes a single funny excuse line to entry.txt in the output directory.

import { chmodSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const line =
  "Sorry I'm late - my Roomba unionized with the cat, barricaded the hall with shoes, and demanded snacks before releasing the door.";

// Gate: a single line of 1-140 characters.
if (line.length < 1 || line.length > 140 || line.includes("\n")) {
  throw new Error(`entry line out of bounds: ${line.length} characters`);
}

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || join(here, "output");

mkdirSync(outDir, { recursive: true });

// Clear only the contents, never the directory itself (it may be a mount).
for (const name of readdirSync(outDir)) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}

const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, line + "\n", "utf8");
chmodSync(outFile, 0o644);

console.log(`Wrote ${line.length} characters to ${outFile}`);
