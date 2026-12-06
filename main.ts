// One Line, One Excuse — writes the entry line to /output/entry.txt.
// Node 22, no dependencies. Validates the 1-200 character gate itself.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "We are delaying the game again because the final boss has filed a third HR complaint against the hero, and frankly, after reading it, so have we.";

const outDir = "/output";
const outFile = `${outDir}/entry.txt`;

if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`entry line must be 1-200 characters, got ${LINE.length}`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry line must not be only whitespace");
}
if (LINE.includes("\n")) {
  throw new Error("entry must be a single line");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, LINE, "utf8");
console.log(`wrote ${LINE.length} chars to ${outFile}`);
