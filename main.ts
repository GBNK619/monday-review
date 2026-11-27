// Monday, Reviewed in One Line — make.fun entry (u-zeroxfive-monday-reviewed-in-one-line-e55de3c1)
// Writes a single one-line review of Monday to /output/entry.txt.
// Gate: UTF-8 text, 1 to 200 characters, one line, nothing else.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Monday arrived uninvited, ate all the snacks, and is still here. One star. Would not recommend.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
writeFileSync(target, LINE + "\n", "utf8");

// Read-back validation: the written file must decode to exactly the line
// we intended (plus the single trailing newline), byte for byte.
const back = readFileSync(target, "utf8");
if (back !== LINE + "\n") {
  throw new Error("read-back mismatch: entry.txt does not match the line");
}
if ([...LINE].length > 200 || [...LINE].length < 1) {
  throw new Error("line length outside the 1-200 character gate");
}
console.log(`wrote entry.txt (${LINE.length} chars), read-back verified`);
