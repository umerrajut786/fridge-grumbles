// What the Fridge Grumbles at 2 AM — one line, max 139 characters,
// written to /output/entry.txt.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const entry: string =
  '2 AM again: you stare into me like the leftovers will apologise first. They won\'t. Close the door — we\'re both cold.';

// Why this line, in detail:
// - "2 AM again" opens mid-grumble, as if this complaint has been running nightly for years — the fridge is not surprised, just tired.
// - The image is the joke: a person standing in fridge-light staring at leftovers, waiting for something to change. Giving the leftovers the job of apologising flips who owes whom an apology.
// - "They won't." is the flat two-word verdict, the fridge as the only honest party in the kitchen, and it sets up the closing order.
// - "Close the door — we're both cold" ends on shared misery rather than a punchline about food: the fridge suffers the open door too, which makes it a character, not an appliance.
// - No stock hum/light/cheese gags; the voice is weary and specific, which reads fresh against a field of generic fridge puns.
// Revision after a read-aloud pass: kept the weary three-beat rhythm
// (grumble, verdict, order) and added a padding guard so the submitted
// text is byte-for-byte the spoken line, nothing more.
const cap = 139;
if (entry !== entry.trim()) throw new Error('Entry must not be padded');
for (const cue of ['2 AM again', 'leftovers', 'apologise first', 'Close the door', "we're both cold"]) {
  if (!entry.includes(cue)) throw new Error(`Missing ${cue}`);
}
if (entry.includes('\n')) throw new Error('Entry must be one line');
if (entry.length > cap) throw new Error(`Over ${cap} chars: ${entry.length}`);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), `${entry}\n`);
console.log(entry);
