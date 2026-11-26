import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Wear the good shoes on a Tuesday, because the day you were saving them for is a funeral.";

// The gate requires 1-200 characters, a single line, and more than whitespace.
if (LINE.length < 1 || LINE.length > 200 || LINE.includes("\n") || LINE.trim().length === 0) {
  throw new Error(`entry line fails the gate: ${LINE.length} chars`);
}

const outDir = process.argv[2] ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
