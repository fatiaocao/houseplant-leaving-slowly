// Entry for make.fun: "One Line From a Houseplant That Has Given Up"
// Limit: 160 characters, written to /output/entry.txt.
// Judge brief: clearly the plant speaking, a specific grievance only
// a houseplant would have, deadpan and resigned, no winking.
//
// Candidates drafted:
// A. "Eleven days since water, and the new fern gets a misting
//    schedule. Fine. I'll just photosynthesize on spite until the
//    spider mites finish the job."
//    Rejected: "on spite" winks; brief wants quiet resignation.
// B. "Please stop turning me toward the window. I've seen the light.
//    I've made my peace with the corner."
//    Rejected: clean, but no dated grievance, less accusation.
// C. Chosen below. Two dated grievances (March watering, April move
//    to the dark hallway), then the lean reinterpreted as leaving.
//    Revision: kept "twice in March" — the counted grievance is what
//    makes any plant-killer feel accused on first read.
const line =
  "You watered me twice in March, moved me to the dark hallway in April, and now you ask why I'm leaning. I'm not leaning. I'm leaving, slowly.";

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(line);
console.log(`(${line.length} characters)`);
