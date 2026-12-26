// Whitespace Squeezer v4: run-based in-place byte loops, one state
// variable (0 = line start, 1 = in content, 2 = blank pending).
// Blank = space/tab only, line end = LF only, every other byte is
// content. Write index never passes read index: no extra allocation,
// no lookup table. Header kept short: Node re-parses this file on
// every timed run, so source size is part of the cost.
import fs from 'node:fs';

const inDir = process.env.MAKEFUN_INPUT_DIR || '/input';
const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const name = fs.readdirSync(inDir)[0];
const b = fs.readFileSync(inDir + '/' + name);
const n = b.length;
let w = 0;
let i = 0;
let st = 0;
while (i < n) {
  let c = b[i];
  if (c > 32) {
    // Content run: most bytes are here. Emit the owed single space
    // first, then copy the run byte by byte until a byte that could
    // be blank or LF.
    if (st === 2) b[w++] = 32;
    st = 1;
    do {
      b[w++] = c;
      i++;
      if (i >= n) break;
      c = b[i];
    } while (c > 32);
    continue;
  }
  if (c === 10) {
    b[w++] = 10;
    st = 0;
    i++;
    continue;
  }
  if (c === 32 || c === 9) {
    // Blank run: skip it whole. It becomes one space only if content
    // follows on the same line, which the content branch decides.
    do {
      i++;
      if (i >= n) break;
      c = b[i];
    } while (c === 32 || c === 9);
    if (st === 1) st = 2;
    continue;
  }
  // Rare content byte at or below 32 (VT, FF, other controls): it is
  // ordinary text, so it also collects the owed space.
  if (st === 2) b[w++] = 32;
  b[w++] = c;
  st = 1;
  i++;
}
fs.writeFileSync(outDir + '/' + name.replace(/\.in$/, '.out'), b.subarray(0, w));
process.exit(0);
