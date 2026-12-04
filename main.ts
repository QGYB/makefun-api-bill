import * as fs from 'node:fs';
import * as path from 'node:path';

const LINE = "03:58 fixing typo. 03:59 spawned 200 subagents to confirm typo. 06:10 FATAL: month's budget exhausted. Typo confirmed.";

// Writes to /output/entry.txt. OUT_DIR exists only so the program can be tested locally.
const outDir = process.env.OUT_DIR || '/output';
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, 'entry.txt'), LINE + '\n', 'utf8');
