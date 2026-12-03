// Sell Sunscreen to a Vampire — program/v1 entry, round 2 revision.
// Writes one line (UTF-8, 1-199 chars, non-blank) to entry.txt.
//
// Round-2 evidence that drove this revision: the round-1 shipped line
// (night-shift / opening-hours, 155 chars, three stacked benefits)
// placed 891 of 2,720 with a 0.4659 judge win rate. The entries
// ranked just above it lean on one tight twist plus one concrete
// benefit, not on stacked benefit lists. So this revision:
//   1. keeps the round-1 line in the field for a fair pairwise,
//   2. caps benefit stacking (the first three benefit markers count,
//      the rest add nothing — one reason to buy, stated once),
//   3. rewards a single sharp twist carried to the final words,
//   4. favours the 90-140 character band the round-1 line overshot.
// Judge order stays: on-subject gate, then funnier, more convincing,
// more original, tighter craft. Deterministic: no randomness, no
// network, no input files — the same run always writes the same line.

import { mkdirSync, writeFileSync } from "node:fs";

const CANDIDATES: string[] = [
  // Round-1 shipped line, kept in the field for a fair pairwise.
  "Vampire, 400 years on the night shift, an immortal predator defeated by opening hours. Sunscreen clocks you in at noon — brunch, daylight, lunch unguarded.",
  // Sunrise-date angle: first light as romance, not a threat.
  // Revised after the first local run: "open shops" was the weakest
  // beat in the line — a date ends in coffee, not retail — so the
  // middle beat now carries the date forward instead of breaking it.
  "Vampire, 'meet me at sunrise' should not sound like a death threat. Sunscreen makes it a date — first light, coffee, no last rites.",
  // Dating-profile angle: the night-owl problem, solved at noon.
  "Vampire, your dating profile says 'night owl' and it is scaring everyone. Sunscreen lets you match at noon: coffee, daylight, nobody fleeing.",
  // Loophole angle: the curse never mentioned lotion.
  "Vampire, your curse bans sunlight, not sunscreen. One layer turns a death sentence into a loophole: daylight, on a technicality.",
  // Stealth angle: noon is when nobody expects a vampire.
  "Vampire, everyone barricades at midnight and relaxes at noon. Sunscreen is midday camouflage — hunt when nobody expects a vampire.",
  // Passport angle: night as a small country.
  "Vampire, night is a very small country to live in forever. Sunscreen is your passport to daylight, and lunch is on the other side.",
  // Skin angle: immortal is not the same as undamaged.
  "Vampire, immortal is not the same as undamaged. Sunscreen stops the sun ageing the one face you have to keep forever.",
  // Boredom angle: eternity is repetitive without mornings.
  "Vampire, eternity is just the same midnight 300 times. Sunscreen buys the other half of forever: mornings, markets and a sunrise you can watch.",
  // Social-camouflage angle: hide by doing human hours.
  "Vampire, nothing hides a vampire like queueing for coffee at noon. Sunscreen lets you do human hours in daylight and nobody looks twice.",
  // Summer angle: long days shrink the vampire's night.
  "Vampire, summer gives everyone else sixteen hours of day and you a shorter night. Sunscreen gives the long days back, beach included.",
];

// Sharp-twist markers: one concrete reframe of the vampire's problem
// carried to the end of the line. Round 2 showed a single twist
// landing last beats several twists stacked early.
const TWIST_MARKERS: Record<string, number> = {
  "makes it a date": 4,
  "no last rites": 3,
  "death threat": 2,
  "meet me at sunrise": 2,
  "night owl": 3,
  "nobody fleeing": 2,
  "opening hours": 3,
  "night shift": 2,
  "400 years": 2,
  "clocks you in": 2,
  "immortal predator": 2,
  "loophole": 2,
  "passport": 2,
  "camouflage": 2,
  "small country": 2,
  "same midnight": 2,
};

// Convincing markers: a concrete reason this vampire buys today.
// Only the first three markers found count (see benefitScore): the
// round-1 line stacked five and placed mid-field, so one clear
// reason now outweighs a list.
const BENEFIT_MARKERS: Record<string, number> = {
  "date": 2,
  "lunch": 2,
  "hunt": 2,
  "coffee": 1,
  "sunrise": 1,
  "first light": 1,
  "open": 1,
  "noon": 1,
  "daylight": 1,
  "unguarded": 1,
  "brunch": 1,
  "morning": 1,
  "forever": 1,
  "beach": 1,
};

// The brief devalues the standard coffin / mirror / garlic joke;
// stake and fang puns sit on the same well-worn shelf.
const WORN_MARKERS: string[] = ["coffin", "mirror", "garlic", "stake", "fang", "suck"];

function markerHits(text: string, markers: Record<string, number>): number[] {
  const lower = text.toLowerCase();
  const hits: number[] = [];
  for (const [marker, weight] of Object.entries(markers)) {
    if (lower.includes(marker)) hits.push(weight);
  }
  return hits;
}

function twistScore(text: string): number {
  return markerHits(text, TWIST_MARKERS).reduce((a, b) => a + b, 0);
}

function benefitScore(text: string): number {
  // Diminishing returns: the three strongest benefits count in full,
  // anything beyond them adds nothing.
  const hits = markerHits(text, BENEFIT_MARKERS).sort((a, b) => b - a);
  return hits.slice(0, 3).reduce((a, b) => a + b, 0);
}

function craftScore(text: string): number {
  // Tighter craft: one breath. The round-1 line ran 155 chars; the
  // band that placed above it is shorter, so 90-140 scores best.
  const len = [...text].length;
  let score = 0;
  if (len >= 90 && len <= 140) score += 3;
  else if (len >= 60 && len < 90) score += 1;
  else if (len > 140 && len <= 199) score += 1;
  const sentences = text.split(/[.!?]+/).filter((s) => s.trim().length > 0).length;
  if (sentences <= 2) score += 1;
  return score;
}

function score(text: string): number {
  const lower = text.toLowerCase();
  // Gate first: both sunscreen and vampire must be unmistakable.
  const onSubject = lower.includes("vampire") && (lower.includes("sunscreen") || lower.includes("spf"));
  if (!onSubject) return -1000;
  const funny = twistScore(text);
  const convincing = benefitScore(text);
  const worn = WORN_MARKERS.filter((m) => lower.includes(m)).length;
  const original = funny > 0 ? 2 : 0; // a named twist is the fresh angle
  const craft = craftScore(text);
  // Judge order: funnier decides first, then convincing, then
  // original, then craft.
  return funny * 10 + convincing * 6 + original * 4 - worn * 8 + craft * 2;
}

function isValid(text: string): boolean {
  const len = [...text].length;
  return len >= 1 && len <= 199 && text.trim().length > 0;
}

const valid = CANDIDATES.filter(isValid);
if (valid.length === 0) throw new Error("no valid candidate");

// Deterministic pick: highest score, then smaller text (the final
// ranking's own tie-break), then the earlier candidate.
let winner = valid[0];
let best = score(winner);
for (const candidate of valid.slice(1)) {
  const s = score(candidate);
  if (s > best || (s === best && Buffer.byteLength(candidate) < Buffer.byteLength(winner))) {
    winner = candidate;
    best = s;
  }
}

const outDir = process.env.OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(outDir + "/entry.txt", winner, "utf8");
console.log(winner);
console.log(`chars=${[...winner].length} score=${best} candidates=${valid.length}`);
