// The One-Sentence Office Joke-Off — make.fun entry.
//
// The program writes one original office-life joke in a single sentence to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt). The judge weighs,
// in order: plainly about office life, a genuine laugh from a setup that
// pays off in a surprising turn, originality, clarity on one read, and
// brevity — every word pulling toward the laugh.
//
// The joke: IT support answers a laptop repair with a ticket, then a
// survey about the ticket, then a ticket about the survey. The help system
// itself becomes the problem, escalating exactly one step further than the
// reader expects — a help-desk ouroboros in one breath. 125 characters,
// one sentence, no stock setup, no meeting / inbox / printer cliche.
//
// Run it:  MAKEFUN_OUTPUT_DIR=out node main.ts   (writes out/entry.txt)
// In the grader's sandbox the output directory is /output by default.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I asked IT to fix my laptop, and they replied with a ticket number, a survey about the ticket, and a ticket about the survey.";

// The gate only accepts 1 to 199 characters on a single line, so refuse
// to write anything else.
if ([...LINE].length < 1 || [...LINE].length > 199) {
  throw new Error(`line is ${[...LINE].length} characters, not 1-199`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("line must be a single line, no line breaks");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
