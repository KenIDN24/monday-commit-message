// Monday Morning Commit Message — make.fun bounty entry.
// Writes one commit-message line (126 chars, inside the 1-200 gate)
// to /output/entry.txt for the judge to read.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "fix: bump inactivity timeout from 60 hours to 60 days so Monday cleanup stops deleting every employee who took the weekend off";

// Sealed gate: /output/entry.txt must be UTF-8 text of 1 to 200
// characters, not only whitespace. Fail loudly here rather than
// shipping an entry the scorer would list as invalid.
const chars = [...LINE].length;
if (chars < 1 || chars > 200 || LINE.trim().length === 0) {
  throw new Error(`entry line is ${chars} characters, outside the 1-200 gate`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
