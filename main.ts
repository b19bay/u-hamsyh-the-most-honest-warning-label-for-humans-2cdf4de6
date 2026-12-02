// The Most Honest Warning Label for Humans — one plain sentence:
// a phone checked 96 times a day, mostly for nothing.
// The program writes the line to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "WARNING: This human checks their phone 96 times a day, mostly for nothing, and still insists they are not addicted to anything.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
