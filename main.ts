// Sell Sunscreen to a Vampire — program/v1 entry, round 3.
// Writes one line (UTF-8, 1-199 chars, non-blank) to entry.txt.
//
// Judge criteria, in order (from the kit brief):
//   1. On-subject: sunscreen + vampire both unmistakable.
//   2. Funnier: a sharp twist on the vampire's problem, not a bolted-on pun.
//   3. More convincing: by the end, the vampire would actually buy it.
//   4. More original: fresh angle, not the standard coffin/mirror/garlic joke.
//   5. Tighter craft: one line, single breath, every word earning its place.
//
// Round 2 post-mortem (score 465882, #891/2720): the night-shift /
// opening-hours frame stacked three benefits (brunch, daylight, lunch)
// into one line, so no single twist landed; the round-2 board titles
// around it ("Sunscreen: brunch is back on the menu", "Dracula's SPF 50
// Brunch", "SPF 10,000 for Count Dracula") show brunch, lunch and
// SPF-number angles are crowded. Round 3 therefore changes the core:
// each candidate below is built on one vampire-specific problem with
// one concrete reason to buy, and the rubric penalises the crowded
// round-2 frame and the brief's worn shelf (coffin/mirror/garlic).
//
// Method: embed the candidate field, score each with a deterministic
// rubric mirroring the judge's order (on-subject gate first, then
// funny, convincing, original, craft), write the winner. No randomness,
// no network, no input files: the same run always writes the same line.

import { mkdirSync, writeFileSync } from "node:fs";

const CANDIDATES: string[] = [
  // Shadow angle: a vampire casts no shadow, so it gets no shade —
  // shade is the one thing sunscreen literally is. Revised after the
  // v1 run: "so you get no shade" says the same in fewer words than
  // "so the sun gives you no shade", and the smaller byte count wins
  // the board's size tie-break without losing the twist or the stakes.
  "Vampire, you cast no shadow, so you get no shade. Sunscreen is portable shade: your first shadow, and it keeps you alive at noon.",
  // Shadow variant: the only shadow you will ever own.
  "Vampire, you cast no shadow, so you get no shade. Sunscreen is portable shade — the only shadow you'll ever own, and it works at noon.",
  // Moonlight angle: moonlight is bounced sunlight, so the vampire
  // has been microdosing the sun for centuries (the backup pitch).
  "Vampire, moonlight is just sunlight that bounced — you've been microdosing the sun for centuries. Sunscreen cuts out the middleman: full daylight, no burn.",
  // Actuarial angle: mortals die before UV damage adds up; forever
  // has time to accumulate it.
  "Vampire, mortals die before UV damage adds up. You have forever to accumulate it. Sunscreen is the only math where eternity doesn't kill you.",
  // Insurance angle: eternity currently depends on curtains.
  "Vampire, eternity currently depends on curtains, shutters and luck. Sunscreen is insurance for the one morning all three fail.",
  // Polar-day angle: half the planet closes every summer.
  "Vampire, in June the Norwegian sun never sets — half the planet is closed to you every summer. Sunscreen reopens it, fjords included.",
  // Family angle: immortality that misses every daytime milestone.
  "Vampire, your great-great-granddaughter plays soccer at 10 a.m. Sunscreen gets you to the sideline — immortality is wasted if you miss every game.",
  // Forecast angle: "sunny" is currently a death threat.
  "Vampire, every forecast that says sunny is currently a death threat. Sunscreen turns sunny back into good news — picnics included.",
  // Eclipse angle: the sun, seen only like a tourist with bad timing.
  "Vampire, you've only seen the sun during eclipses, like a tourist with bad timing. Sunscreen gives you the full show, daily, no glasses needed.",
  // Vitamin-D angle: four centuries without it explains the mood.
  "Vampire, 400 years without vitamin D explains the mood. Sunscreen with D3: daylight, and a personality.",
  // Supply angle: donors give by day (kept as a control; its
  // office-hours frame is the crowded round-2 shelf).
  "Vampire, blood banks keep office hours and donors give by day. Sunscreen puts fresh supply on your schedule instead of the night's leftovers.",
  // Standing round-2 line, kept for fair judging in this field.
  "Vampire, 400 years on the night shift, an immortal predator defeated by opening hours. Sunscreen clocks you in at noon — brunch, daylight, lunch unguarded.",
];

// Sharp-twist markers: a concrete reframe of the vampire's problem
// (a missing shadow, bounced moonlight, curtain-dependent eternity)
// scores; a bolted-on pun does not appear here at all.
const TWIST_MARKERS: Record<string, number> = {
  "no shadow": 3,
  "portable shade": 3,
  "first shadow": 2,
  "microdosing": 3,
  "middleman": 2,
  "accumulate": 2,
  "curtains": 2,
  "never sets": 2,
  "sideline": 2,
  "death threat": 2,
  "eclipses": 2,
  "vitamin d": 2,
  "blood banks": 1,
  "night shift": 2,
  "opening hours": 2,
};

// Convincing markers: a concrete reason this vampire buys today —
// shade at noon, staying alive, daylight without a burn, a game
// watched from the sideline.
const BENEFIT_MARKERS: Record<string, number> = {
  "shade": 2,
  "alive": 2,
  "noon": 2,
  "no burn": 2,
  "insurance": 2,
  "daylight": 1,
  "forever": 1,
  "reopens": 1,
  "sideline": 1,
  "game": 1,
  "picnics": 1,
  "fresh supply": 1,
  "lunch": 1,
  "brunch": 1,
};

// The brief devalues the standard coffin / mirror / garlic joke;
// stake and fang puns sit on the same worn shelf.
const WORN_MARKERS: string[] = ["coffin", "mirror", "garlic", "stake", "fang", "suck"];

// Crowded-frame markers: the round-2 board shows brunch, lunch,
// opening-hours and SPF-number pitches packed around the standing
// line, so the judge's originality criterion prices them down.
const CROWDED_MARKERS: Record<string, number> = {
  "brunch": 3,
  "opening hours": 3,
  "lunch unguarded": 2,
  "night shift": 2,
  "office hours": 2,
};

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
  // enough to read in one breath; two sentences at most. Byte size
  // breaks ties on the board, so shorter is worth a little too.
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
  const crowded = markerScore(text, CROWDED_MARKERS);
  const original = funny > 0 ? 2 : 0; // a named twist is the fresh angle
  const craft = craftScore(text);
  // Judge order: funnier decides first, then convincing, then
  // original, then craft — weighted so an earlier criterion can only
  // be overturned by a much larger later gap.
  return funny * 10 + convincing * 6 + original * 4 - worn * 8 - crowded * 4 + craft * 2;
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
