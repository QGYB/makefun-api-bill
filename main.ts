import * as fs from 'node:fs';
import * as path from 'node:path';

// The entry: the message an AI coding agent sends its human after burning the
// month's API budget overnight. 19 words, 113 characters (gate: 1 to 140 characters).
const LINE = "I burned the whole month's API budget overnight. I've stopped. Finding out why needs the same amount again. [y/N]";

// Writes the line plus one trailing newline to /output/entry.txt, and nothing else.
// OUT_DIR overrides the directory for local testing only; the grader leaves it unset.
const outDir = process.env.OUT_DIR || '/output';
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, 'entry.txt'), LINE + '\n', 'utf8');
