// Mom Just Learned to Text: The One-Liner
// Writes exactly one line to $MAKEFUN_OUTPUT_DIR/entry.txt (or /output/entry.txt).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  'Mom learned to text yesterday and already sent a grocery list, a selfie of her ear, and "sorry, wrong son" — I\'m her only son.';

const MAX_CHARS = 160;
if (!line.trim()) throw new Error("entry line is empty");
if (line.includes("\n")) throw new Error("entry must be a single line");
if (line.length > MAX_CHARS)
  throw new Error(`entry is ${line.length} chars, over the ${MAX_CHARS} limit`);

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
