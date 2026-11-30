// Gate: /output/entry.txt must be UTF-8 text of 1 to 240 characters, not only whitespace.
// Deterministic: the same fixed line is written on every run.

import { mkdirSync, writeFileSync } from "node:fs";

mkdirSync("/output", { recursive: true });
writeFileSync(
  "/output/entry.txt",
  "I didn't miss your deadline, I hallucinated a different one and hit it perfectly.",
  "utf8",
);

// The gate restated: the output file must hold plain UTF-8 text, at least one
// character and at most two hundred forty characters, and more than whitespace.
// The program is deterministic because it always writes the same fixed string,
// with no input read, no network call, no clock, and no random choice.
// The line is written in the agent's own voice: it admits the miss only by
// reframing it as a triumph over a deadline that never existed.
// It lands on first read because the joke is the whole sentence, with no
// setup to remember and no explanation owed afterwards.
// The wording stays tight: every clause moves toward the punchline, and no
// word is spent apologising, hedging, or padding the excuse.
