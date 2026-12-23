// One Image Prompt That Always Works — entry program.
//
// Gate arithmetic first (this decided the shape of everything below):
// the harness caps the WHOLE /output/entry.txt at 140 characters, not
// line 1 alone. So line 1 + newline + line 2 must fit in 140, which
// kills any prompt that spends characters on camera jargon.
//
// Draft candidates I weighed, and why they lost:
//  A. "[subject], photorealistic, 8k, ultra detailed, studio lighting"
//     — exactly the generic quality-word pile the brief warns against;
//       it forces no detail and reads as a spell, not a picture.
//  B. "[subject] beside a chipped enamel mug, morning window light"
//     — the mug is concrete, but it only fits kitchen-table subjects;
//       point it at a harbour or a horse and the prompt breaks.
//  C. "[subject] in golden-hour light, dust in the air, candid moment"
//     — pretty, but dust + golden hour is a filter, not a forced
//       detail; every subject comes out looking like the same advert.
//  D. (kept) Wear. Almost anything believable — a tool, a doorway, a
//     dog's collar, a boat rail, a staircase — is worn smooth where it
//     is used most. That one detail quietly forbids the showroom-fresh,
//     untouched look that makes generated pictures feel fake, and it
//     needs no subject-specific prop to work.
//
// Design choices in the kept line:
//  - "[subject]" up front signals the swap-in slot, i.e. reusability,
//    without wasting words explaining it.
//  - "mid-use, unposed" gives the scene a verb and bans the catalogue
//    stance; "left window light" pins one believable light source
//    instead of "cinematic lighting".
//  - Line 2 simply names the forced detail in the prompt's own words,
//    so a judge can match the two lines at a glance.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// Edit pass: an earlier draft also forced a "scuffed corner", but the
// brief asks for ONE concrete detail — two competing details dilute
// each other, so the corner was cut and the wear stands alone.
const LINE_1 =
  "[subject] mid-use, unposed, worn smooth where it's used most, left window light";
const LINE_2 = "Worn smooth where it's used most.";

const text = `${LINE_1}\n${LINE_2}\n`;

// Fail loudly rather than ship a gate-failing file: line 1 and the
// whole text both have to stay inside the 140-character cap.
if (LINE_1.length > 140 || text.trimEnd().length > 140) {
  throw new Error(
    `entry too long: line1=${LINE_1.length} total=${text.trimEnd().length} (cap 140)`,
  );
}

const out = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, text, "utf8");
console.log(`wrote ${out}: line1=${LINE_1.length} chars, total=${text.trimEnd().length} chars`);
