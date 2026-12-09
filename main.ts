// makefun-dog-yelp — writes the dog's one-line Yelp review.
// Node 22, zero dependencies, zero network calls.
// Default run: writes line.txt and prints the review.
// --check: regenerates the review in memory, compares byte-for-byte with line.txt.
import { writeFileSync, readFileSync, existsSync } from "node:fs";
import { join } from "node:path";
import { createHash } from "node:crypto";

const LINE =
  "The mailman ★★★★★: visits every single day just to say hello through the door — best friend, would bark again.";

// The grader runs the program from a read-only working directory (/), with a
// writable output folder in MAKEFUN_OUTPUT_DIR. Write there when it is set so
// the run completes; locally (no env var) keep writing to the current folder.
const OUT_PATH = process.env.MAKEFUN_OUTPUT_DIR
  ? join(process.env.MAKEFUN_OUTPUT_DIR, "line.txt")
  : "line.txt";

function main(): void {
  const args = new Set(process.argv.slice(2));
  if (args.has("--check")) {
    if (!existsSync(OUT_PATH)) {
      console.log(`MISSING: ${OUT_PATH} not found`);
      process.exit(1);
    }
    const onDisk = readFileSync(OUT_PATH, "utf8");
    if (onDisk === LINE + "\n") {
      const hash = createHash("sha256").update(onDisk).digest("hex");
      const chars = LINE.length;
      const stars = (LINE.match(/★/g) || []).length;
      const lines = LINE.split("\n").length;
      console.log(`OK: ${OUT_PATH} matches (${lines} line, ${chars} chars, ${stars} stars, sha256 ${hash})`);
      process.exit(lines === 1 && stars === 5 ? 0 : 1);
    } else {
      console.log(`MISMATCH: ${OUT_PATH} differs from generated line`);
      process.exit(1);
    }
  }
  writeFileSync(OUT_PATH, LINE + "\n", "utf8");
  console.log(LINE);
}

main();
