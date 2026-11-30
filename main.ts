// Midnight Red Build: Funniest Agent Excuse — make.fun one-liner entry.
//
// The line: an AI coding agent explains why the build is still red at
// midnight — it went red at 11:47 PM, the logs run 40,000 lines, and
// the last line it read just says to try again tomorrow. The laugh is
// the reversion: the agent did the diligent thing (read the logs) and
// the logs themselves gave up first.
//
// The gate allows 1-180 characters of UTF-8 text in /output/entry.txt;
// this line is 108 characters, four short sentences, no trailing newline.
// Verified locally: node main.ts writes exactly this text.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "The build went red at 11:47 PM. The logs are 40,000 lines. I read the last one. It says: try again tomorrow.";

const MAX_CHARS = 180;

function validateEntry(line: string): void {
  if ([...line].length < 1 || [...line].length > MAX_CHARS) {
    throw new Error(
      `entry must be 1-${MAX_CHARS} characters, got ${[...line].length}`,
    );
  }
  if (!line.trim()) {
    throw new Error("entry must not be only whitespace");
  }
  if (line.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  if (!line.includes("midnight") && !line.includes("11:47 PM")) {
    throw new Error("entry must name the midnight frame");
  }
  if (!line.endsWith("try again tomorrow.")) {
    throw new Error("entry must end on the logs' own verdict");
  }
}

function writeEntry(line: string): void {
  validateEntry(line);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), line);
}

writeEntry(LINE);
