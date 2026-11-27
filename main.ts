// Monday, Reviewed in One Line — make.fun entry (u-zeroxfive-monday-reviewed-in-one-line-e55de3c1)
// Writes a single one-line review of Monday to /output/entry.txt.
// Gate: UTF-8 text, 1 to 200 characters, one line, nothing else.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Monday arrived uninvited, ate all the snacks, and is still here. One star. Would not recommend.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(`wrote entry.txt (${LINE.length} chars)`);
