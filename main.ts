// robots-moved-in-1212 — make.fun entry for "The Robots Moved In: One-Line Joke Contest"
// Writes the single entry line to $MAKEFUN_OUTPUT_DIR/entry.txt (or /output/entry.txt).
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const LINE = "My vacuum has started giving me performance reviews, and honestly, the feedback is fair.";
const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const DEST = join(OUT_DIR, "entry.txt");

// One line, under 200 characters, and the guard below is what keeps it that
// way: it throws before any write, so an over-long edit can never be entered.
if (LINE.length > 200) throw new Error(`line is ${LINE.length} chars, over the 200 limit`);
mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(DEST, LINE, "utf8");
chmodSync(DEST, 0o644);
console.log(`wrote ${DEST} (${LINE.length} chars)`);
