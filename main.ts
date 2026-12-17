// Just One More Dependency — one line, gate 1-200 characters.
// Twist: the package hired to delete the bloat restarts the exact
// need it was hired to end, through its own transitive chain.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I need one more package to delete the other 847; it has 12 dependencies of its own, so that's 13 more — starting with one that deletes packages.";

// Gate guard: one line only, never blank, never over the cap.
if (ENTRY.trim().length < 1 || ENTRY.length > 200 || ENTRY.includes("\n")) {
  throw new Error(`entry length ${ENTRY.length} outside gate 1-200`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
