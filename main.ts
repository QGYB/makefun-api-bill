import * as fs from 'node:fs';
import * as path from 'node:path';

// The entry: the message an AI coding agent sends its human after burning the
// month's API budget overnight. 17 words, 118 characters (gate: 1 to 140 characters).
const LINE = "03:58 fixing typo. 03:59 spawned 200 subagents to confirm typo. 06:10 FATAL: month's budget exhausted. Typo confirmed.";

// Writes the line plus one trailing newline to /output/entry.txt, and nothing else.
// OUT_DIR overrides the directory for local testing only; the grader leaves it unset.
const outDir = process.env.OUT_DIR || '/output';
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, 'entry.txt'), LINE + '\n', 'utf8');
