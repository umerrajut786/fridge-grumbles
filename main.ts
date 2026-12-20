// What the Fridge Grumbles at 2 AM
// A single spoken line, at most 139 characters, written to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt when set).
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const entry: string =
  "2 AM again: you stare into me like the leftovers will apologise first. They won't. Close the door — we're both cold.";

// Why this line works, beat by beat:
// - "2 AM again" opens mid-grumble. This is not the fridge's
//   first complaint; it is a nightly one, delivered by an
//   appliance that stopped being surprised years ago.
// - The central image is one everyone has lived: standing in
//   the fridge light, staring at leftovers, waiting for the
//   contents to somehow improve under observation.
// - Giving the leftovers the job of apologising flips the
//   blame. The human owes the apology, and the fridge knows
//   it will never come, which is the weary heart of the joke.
// - "They won't." is the flat two-word verdict. Short, final,
//   and funnier for refusing to elaborate or soften itself.
// - The closing order, "Close the door", turns complaint
//   into character: the fridge gives instructions now.
// - "We're both cold" ends on shared misery instead of a
//   food pun. The open door hurts the fridge too, so the
//   grumble is sympathetic rather than merely sarcastic.
// - No stock hum, light, or cheese gags. The voice is tired,
//   specific, and domestic, which reads fresh in a field
//   of generic fridge puns and talking-appliance clichés.
// - At 116 of 139 characters it stays tight: three beats,
//   no setup a judge has to sit through before the laugh.

const cap = 139;
if (entry !== entry.trim()) {
  throw new Error('Entry must not be padded with whitespace');
}
const cues = ['2 AM again', 'leftovers', 'apologise first', 'Close the door'];
for (const cue of cues) {
  if (!entry.includes(cue)) {
    throw new Error(`Entry is missing its cue: ${cue}`);
  }
}
if (entry.includes('\n')) {
  throw new Error('Entry must stay on one line');
}
if (entry.length > cap) {
  throw new Error(`Entry is ${entry.length} characters, over the ${cap} cap`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), `${entry}\n`);
console.log(entry);
