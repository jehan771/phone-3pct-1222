// Your Phone at 3%: A One-Line Comedy Contest — make.fun entry.
// Writes one original line, spoken by a phone whose battery just hit 3%,
// to $OUTPUT_DIR/entry.txt (UTF-8, single sentence, no trailing newline).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const opening = "At 3%, I finally understand your ex — ";
const finish = "I've warned you I'm leaving all day, and you've done nothing.";

const line = opening + finish;
const outputDir = process.env.OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
