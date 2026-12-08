// Funniest CAPTCHA One-Liner — entry program.
// Writes one line, in the CAPTCHA's own voice, to stdout and,
// when the grading directory exists, to /output/entry.txt.

import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE: string =
  "Your puzzle piece fit on the first try. Please drag it again with a little more fear.";

const OUTPUT_DIR: string = "/output";
const OUTPUT_FILE: string = "entry.txt";

function emit(line: string): void {
  const payload: string = line + "\n";
  process.stdout.write(payload);
  if (existsSync(OUTPUT_DIR)) {
    mkdirSync(OUTPUT_DIR, { recursive: true });
    writeFileSync(join(OUTPUT_DIR, OUTPUT_FILE), payload, "utf8");
  }
}

emit(LINE);
