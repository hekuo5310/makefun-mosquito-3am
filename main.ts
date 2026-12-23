// Five Stars, Would Bite Again — entry for u-jackxyz72-the-mosquito-that-found-you-at-3-a-m-one-9beb0c46
//
// The brief asks for one line from the mosquito that found you
// at 3 a.m. The joke I went with is the hotel-review voice: the
// mosquito is not apologetic, it is a satisfied guest rating
// the stay. That framing needs three beats and nothing else —
// where it struck (the left ear, by the window), how patiently
// it waited, and the verdict. Anything more would dilute a
// line that has to land in a single read.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// Kept as one literal so the exact submitted text is obvious
// at a glance and cannot drift through string concatenation.
const entry = '3 a.m., your left ear, by the window: I waited till you finally slept. Five stars. Would bite again.';

// Mirror the bounty gate locally: if a future edit pushes the
// line over the cap or sneaks in a newline, fail here with a
// clear message instead of submitting something ineligible.
// Spreading the string counts Unicode code points, which is
// how the cap is most sensibly measured.
const cap = 100;
if ([...entry].length > cap || entry.includes('\n')) {
  throw new Error(`entry breaks the ${cap}-character one-line cap`);
}

// The grader reads /output; MAKEFUN_OUTPUT_DIR lets me run the
// same file locally and inspect entry.txt without touching
// the real output path. recursive mkdir makes repeat runs
// idempotent whether or not the directory already exists.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), entry, 'utf8');
