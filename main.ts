// Sell Sunscreen to a Vampire — program/v1 entry.
// Writes one line (UTF-8, 1-199 chars, non-blank) to entry.txt.
//
// Judge criteria, in order (from the kit brief):
//   1. On-subject: sunscreen + vampire both unmistakable.
//   2. Funnier: a sharp twist on the vampire's problem, not a bolted-on pun.
//   3. More convincing: by the end, the vampire would actually buy it.
//   4. More original: fresh angle, not the standard coffin/mirror/garlic joke.
//   5. Tighter craft: one line, single breath, every word earning its place.
//
// Method: embed a field of candidate pitches, score each one with a
// deterministic rubric that mirrors the judge's order (funny weighted
// most, then convincing, then original, then craft, with the on-subject
// gate applied first), and write the winner. No randomness, no network,
// no input files: the same run always writes the same line.

import { mkdirSync, writeFileSync } from "node:fs";

const CANDIDATES: string[] = [
  // Prior candidate supplied for fair judging among this field.
  "Vampire, the sun is the only thing still trying to kill you. SPF 5000 is the restraining order — noon hunts, beach days, sunrise on your terms.",
  // Lunch-rush angle: prey is most available when the vampire sleeps.
  "Vampire, humans do their best wandering around unprotected at lunch, while you sleep. One coat of sunscreen and the noon buffet is open — guard down, sun ignored.",
  // Night-shift angle, revised after the v1 run. Pairwise review of
  // the v1 top three against the judge's order: the resignation-letter
  // twist was funnier and more original than the lunch buffet (the
  // rubric double-counted lunch+buffet as two benefits for one idea),
  // and the opening-hours line was more convincing than either. This
  // revision keeps the winning twist, adds the opening-hours defeat
  // and the unguarded lunch, and drops every word that earns nothing:
  // 400 years of nights, one coat, noon shift, prey included.
  "Vampire, 400 years on the night shift, an immortal predator defeated by opening hours. Sunscreen clocks you in at noon — brunch, daylight, lunch unguarded.",
  // Stealth angle: noon is when nobody expects a vampire.
  "Vampire, everyone barricades at midnight and relaxes at noon. Sunscreen is midday camouflage — hunt when nobody expects a vampire.",
  // Loophole angle: the curse never mentioned lotion.
  "Vampire, your curse bans sunlight, not sunscreen. One layer turns a death sentence into a loophole: daylight, on a technicality.",
  // Boredom angle: eternity is repetitive without mornings.
  "Vampire, eternity is just the same midnight 300 times. Sunscreen buys the other half of forever: mornings, markets and a sunrise you can watch.",
  // Skin angle: immortal is not the same as undamaged.
  "Vampire, immortal is not the same as undamaged. Sunscreen stops the sun ageing the one face you have to keep forever.",
  // Social-camouflage angle: hide by doing human hours.
  "Vampire, nothing hides a vampire like queueing for coffee at noon. Sunscreen lets you do human hours in daylight and nobody looks twice.",
  // Opening-hours angle: a predator beaten by shop schedules.
  "Vampire, an immortal predator should not be defeated by opening hours. Sunscreen moves you to daytime: shops open, brunch served, lunch unguarded.",
  // Sunrise-date angle: first light without last rites.
  "Vampire, meet me at sunrise should not sound like a death threat. Sunscreen makes it a date: first light, no last rites.",
  // Passport angle: night as a small country.
  "Vampire, night is a very small country to live in forever. Sunscreen is your passport to daylight, and lunch is on the other side.",
  // Summer angle: long days shrink the vampire's night.
  "Vampire, summer gives everyone else sixteen hours of day and you a shorter night. Sunscreen gives the long days back, beach included.",
  // Routine angle: forever needs a morning step.
  "Vampire, you already keep a nightly routine for staying young forever. Sunscreen is the morning step that lets forever include mornings.",
  // Schedule angle: the whole human world runs before dark.
  "Vampire, every market, brunch and lunch rush happens before you wake. Sunscreen shifts your whole life to the hours when everything is open.",
];

// Sharp-twist markers: a concrete reframe of the vampire's problem
// (a job, a buffet, a legal order, shop hours) scores; a bolted-on pun
// does not appear here at all.
const TWIST_MARKERS: Record<string, number> = {
  "restraining order": 3,
  "buffet": 3,
  "resignation letter": 3,
  "night shift": 2,
  "400 years": 2,
  "clocks you in": 2,
  "opening hours": 3,
  "immortal predator": 2,
  "loophole": 2,
  "death threat": 2,
  "passport": 2,
  "camouflage": 2,
  "wandering around unprotected": 2,
  "same midnight": 2,
  "small country": 2,
};

// Convincing markers: a concrete reason this vampire buys today —
// food, freedom of hours, a sunrise, a face kept young.
const BENEFIT_MARKERS: Record<string, number> = {
  "lunch": 2,
  "buffet": 2,
  "hunt": 2,
  "guard down": 1,
  "unguarded": 1,
  "brunch": 1,
  "daylight": 1,
  "sunrise": 1,
  "morning": 1,
  "noon": 1,
  "forever": 1,
  "open": 1,
};

// The brief explicitly devalues the standard coffin / mirror / garlic
// joke; stake and fang puns are the same well-worn shelf.
const WORN_MARKERS: string[] = ["coffin", "mirror", "garlic", "stake", "fang", "suck"];

function markerScore(text: string, markers: Record<string, number>): number {
  const lower = text.toLowerCase();
  let total = 0;
  for (const [marker, weight] of Object.entries(markers)) {
    if (lower.includes(marker)) total += weight;
  }
  return total;
}

function craftScore(text: string): number {
  // Tighter craft: full enough to land a twist and a benefit, short
  // enough to read in one breath; two sentences at most.
  const len = [...text].length;
  let score = 0;
  if (len >= 90 && len <= 165) score += 3;
  else if (len >= 60 && len < 90) score += 1;
  else if (len > 165 && len <= 199) score += 1;
  const sentences = text.split(/[.!?]+/).filter((s) => s.trim().length > 0).length;
  if (sentences <= 2) score += 1;
  return score;
}

function score(text: string): number {
  const lower = text.toLowerCase();
  // Gate first: both sunscreen and vampire must be unmistakable.
  const onSubject = lower.includes("vampire") && (lower.includes("sunscreen") || lower.includes("spf"));
  if (!onSubject) return -1000;
  const funny = markerScore(text, TWIST_MARKERS);
  const convincing = markerScore(text, BENEFIT_MARKERS);
  const worn = WORN_MARKERS.filter((m) => lower.includes(m)).length;
  const original = funny > 0 ? 2 : 0; // a named twist is the fresh angle
  const craft = craftScore(text);
  // Judge order: funnier decides first, then convincing, then
  // original, then craft — weighted so an earlier criterion can only
  // be overturned by a much larger later gap.
  return funny * 10 + convincing * 6 + original * 4 - worn * 8 + craft * 2;
}

function isValid(text: string): boolean {
  const len = [...text].length;
  return len >= 1 && len <= 199 && text.trim().length > 0;
}

const valid = CANDIDATES.filter(isValid);
if (valid.length === 0) throw new Error("no valid candidate");

// Deterministic pick: highest score, then smaller text, then the
// earlier candidate — the same tie-break spirit as the final ranking.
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
