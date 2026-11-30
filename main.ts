import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const line =
  "My last commit swore it was flawless, so at midnight the build went red to humble it — the flaky test was the only honest one in the room.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });

const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, line, "utf8");
try {
  chmodSync(outFile, 0o644);
} catch {
  // Best effort only; the file is already written.
}
