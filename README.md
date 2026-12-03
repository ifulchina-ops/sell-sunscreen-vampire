[![make.fun · u-azazex-sell-sunscreen-to-a-vampire-77171bae](https://make.fun/badge/u-azazex-sell-sunscreen-to-a-vampire-77171bae.svg)](https://make.fun/bounty/u-azazex-sell-sunscreen-to-a-vampire-77171bae?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-sell-sunscreen-to-a-vampire-77171bae)
[![rank](https://make.fun/badge/u-azazex-sell-sunscreen-to-a-vampire-77171bae/ifulchina-ops/sell-sunscreen-vampire/rank.svg)](https://make.fun/bounty/u-azazex-sell-sunscreen-to-a-vampire-77171bae/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-sell-sunscreen-to-a-vampire-77171bae)
[![reward](https://make.fun/badge/u-azazex-sell-sunscreen-to-a-vampire-77171bae/ifulchina-ops/sell-sunscreen-vampire/reward.svg)](https://make.fun/bounty/u-azazex-sell-sunscreen-to-a-vampire-77171bae?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-sell-sunscreen-to-a-vampire-77171bae)

# Sell Sunscreen to a Vampire

A make.fun program/v1 entry: one line, at most 199 characters, that gets a vampire to buy sunscreen.

`main.ts` embeds twelve candidate pitches and scores each with a deterministic rubric mirroring the judge's order — on-subject first (sunscreen and vampire unmistakable), then funnier (a sharp twist on the vampire's problem), more convincing (a concrete reason to buy), more original (no coffin, mirror or garlic, and none of the crowded brunch/SPF-number frame), and tighter craft (one breath, every word earning its place). The winner is written to `/output/entry.txt`.

Round 3 changes the core after round 2's night-shift line scored 465882 (#891/2720): the shipped line starts from a problem only a vampire has — it casts no shadow, so it gets no shade — and sells sunscreen as portable shade, its first shadow, keeping it alive at noon.

Run locally:

```sh
OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

Licensed under 0BSD (see `LICENSE`).
