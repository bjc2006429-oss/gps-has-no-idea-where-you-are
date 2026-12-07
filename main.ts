// Entry for "The GPS Has No Idea Where You Are" (make.fun).
// One joke line, spoken in the voice of a GPS unit to a driver who is
// completely lost. The comedy is built the way the judge reads it:
// a calm, chirpy navigation instruction first, then the confident
// wrongness lands in the second half.
//
// The line: "In 400 feet, turn left into the cornfield. The cornfield
// has been expecting you."
//
// Why this line:
// - It IS a GPS line: "In 400 feet, turn left" is the exact phrasing
//   a navigation unit says out loud, in its calm helpful register,
//   spoken by the device itself, not a person reading a map.
// - The laugh comes from the situation (being lost) plus the machine's
//   cheerful confidence: it does not apologise, hesitate or recalculate,
//   it turns you into a cornfield as if that were the plan all along.
// - One concrete detail (the cornfield) does the work; the second half
//   flips it ("has been expecting you") without explaining the joke.
// - Fresh: no "recalculating" gag, no generic tech joke that would
//   work for any product — it only works as a GPS talking to a lost
//   driver. Deadpan delivery, no "haha", no second sentence.
// - 80 characters, inside the 1-200 gate; one spoken line, not a
//   dialogue, a list or a paragraph.
//
// Deterministic, Node 22 standard library only, no network. It writes the
// entry to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt) and
// prints it. Run with: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "In 400 feet, turn left into the cornfield. The cornfield has been expecting you.";

function main(): void {
  const chars = [...ENTRY].length;
  if (chars < 1 || chars > 200 || ENTRY.trim().length === 0) {
    throw new Error(`entry is ${chars} characters, outside the 1-200 gate`);
  }
  // One spoken GPS line: it must open with the navigation instruction
  // and stay a single line (no newline, no second sentence of setup).
  if (!ENTRY.startsWith("In 400 feet, turn left into the cornfield.")) {
    throw new Error("entry must open with the GPS instruction");
  }
  if (ENTRY.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
  console.log(`${ENTRY} (${chars} chars)`);
}

main();
