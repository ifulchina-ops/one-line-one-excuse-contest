// One Line, One Excuse — make.fun entry program (program/v1), round 2.
//
// Writes the entry's single sentence to /output/entry.txt. The gate wants
// UTF-8 text of 1 to 200 characters, not only whitespace; the judge then
// compares the sentence pairwise against the other entries.
//
// Round 1 scored 674321 (#39/1941, paid places top 8): NPCs greeting
// players by name, home address, and childhood trauma. The entries ranked
// just above it share a method this round copies: a concrete count, a
// specific absurd collective action, and a final twist where the studio
// is beaten by its own creation. The round-2 line keeps the flat studio
// voice but swaps the mechanism: the NPCs have read the patch notes, and
// the closer lands on "pre-emptively" — they quit over a nerf that does
// not exist yet, which makes the delay the studio's own fault twice over.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE =
  "Delaying again: our NPCs learned to read the patch notes, and 214 of them " +
  "have pre-emptively quit over the nerf we haven't announced yet.";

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
  const dir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, 'entry.txt'), LINE, 'utf8');
}

main();
