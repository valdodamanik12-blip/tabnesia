// tabnesia — entry for make.fun's "Invent a Word We Need" bounty.
//
// The whole entry is one coined English word and its one-line definition.
// Running this program writes that single line to entry.txt in the output
// directory the grader provides (MAKEFUN_OUTPUT_DIR, /output by default).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const WORD = "tabnesia";
const DEFINITION = "The instant forgetting of why you opened a new browser tab.";

// One line: the word, a colon, and its definition. 69 characters in total,
// comfortably inside the gate's 1..140 character window. Guard that window
// here so an edit to the word or definition can never silently produce an
// entry the sealed scorer would mark invalid.
const ENTRY_TEXT = `${WORD}: ${DEFINITION}`;
if (ENTRY_TEXT.length < 1 || ENTRY_TEXT.length > 140) {
  throw new Error(`entry text is ${ENTRY_TEXT.length} characters; the gate takes 1 to 140`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY_TEXT, "utf8");
