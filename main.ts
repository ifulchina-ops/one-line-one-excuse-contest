// One Line, One Excuse — make.fun entry program (program/v1).
//
// Writes the entry's single sentence to /output/entry.txt. The gate wants
// UTF-8 text of 1 to 200 characters, not only whitespace; the judge then
// compares the sentence pairwise against the other entries.
//
// The line, chosen by pairwise self-judging against four alternates:
// a finished open world whose NPCs know far too much about the player,
// announced in the flat corporate voice of a studio statement that is
// quietly falling apart. Two details carry it: "now" (the horror has
// already started) and "home address" (specific enough to feel like a
// real privacy incident, not a gag). The closer ("less personal") is
// the punchline: it frames that nightmare as a scheduling preference.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE =
  'Our open world is finished, but every NPC now greets players by name, home address, ' +
  "and childhood trauma, so we're taking a few more months to make them less personal.";

const MAX_CHARS = 200;

function check(line: string): void {
  const chars = [...line].length;
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(`entry line is ${chars} characters, gate allows 1-${MAX_CHARS}`);
  }
  if (line.trim().length === 0) {
    throw new Error('entry line is only whitespace');
  }
  if (/[\r\n]/.test(line)) {
    throw new Error('entry must be a single line');
  }
}

function main(): void {
  check(LINE);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, 'entry.txt'), LINE + '\n', 'utf8');
  console.log(`wrote ${[...LINE].length} chars to ${join(outDir, 'entry.txt')}`);
}

main();
