// Five Stars, Would Bite Again — entry for u-jackxyz72-the-mosquito-that-found-you-at-3-a-m-one-9beb0c46
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The mosquito reviews the night like a hotel guest who
// waited for the room to go quiet: one concrete detail
// (the left ear, the window) and then the verdict. Nothing
// is set up twice, so the line lands in a single read.
const entry = '3 a.m., your left ear, by the window: I waited till you finally slept. Five stars. Would bite again.';

// The cap check mirrors the bounty gate: a local run fails
// loudly here instead of handing in an over-long entry.
const cap = 100;
if ([...entry].length > cap || entry.includes('\n')) {
  throw new Error(`entry breaks the ${cap}-character one-line cap`);
}

// Local runs can redirect output; the grader uses /output.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), entry, 'utf8');
