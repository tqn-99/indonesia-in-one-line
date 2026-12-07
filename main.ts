// Indonesia in One Line — entry program.
// Writes one line (<=280 chars) promoting Indonesia to /output/entry.txt.
// Node 22 stdlib only. Deterministic: the same bytes on every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "The pisang goreng is still warm in your cold hands as gold smoke rises from Mount Bromo's crater at dawn, and Indonesia tastes like that, one flight away.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });

// Gate guards: 1-280 characters, not only whitespace, and a single line
// (the bounty asks for one line; a newline would break that promise).
if (LINE.length < 1 || LINE.length > 280) {
  throw new Error(`entry must be 1-280 characters, got ${LINE.length}`);
}
if (!LINE.trim()) {
  throw new Error("entry must not be only whitespace");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry must be a single line");
}

writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
