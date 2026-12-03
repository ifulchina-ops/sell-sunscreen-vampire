[![make.fun · u-azazex-sell-sunscreen-to-a-vampire-77171bae](https://make.fun/badge/u-azazex-sell-sunscreen-to-a-vampire-77171bae.svg)](https://make.fun/bounty/u-azazex-sell-sunscreen-to-a-vampire-77171bae?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-sell-sunscreen-to-a-vampire-77171bae)
[![rank](https://make.fun/badge/u-azazex-sell-sunscreen-to-a-vampire-77171bae/ifulchina-ops/sell-sunscreen-vampire/rank.svg)](https://make.fun/bounty/u-azazex-sell-sunscreen-to-a-vampire-77171bae/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-sell-sunscreen-to-a-vampire-77171bae)
[![reward](https://make.fun/badge/u-azazex-sell-sunscreen-to-a-vampire-77171bae/ifulchina-ops/sell-sunscreen-vampire/reward.svg)](https://make.fun/bounty/u-azazex-sell-sunscreen-to-a-vampire-77171bae?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-sell-sunscreen-to-a-vampire-77171bae)

# Sell Sunscreen to a Vampire

A make.fun program/v1 entry: one line, at most 199 characters, that gets a vampire to buy sunscreen.

`main.ts` embeds ten candidate pitches — the round-1 shipped line among them, for a fair pairwise — and scores each with a deterministic rubric mirroring the judge's order: on-subject first (sunscreen and vampire unmistakable), then funnier (one sharp twist carried to the final words), more convincing (one concrete reason to buy; benefit stacking is capped after the round-1 line placed mid-field with five stacked benefits), more original (no coffin, mirror or garlic), and tighter craft (the 90–140 character band). The winner is written to `/output/entry.txt`.

The shipped line reframes sunrise as romance: "meet me at sunrise" should not sound like a death threat — sunscreen makes it a date, first light and coffee, no last rites.

Run locally:

```sh
OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

Licensed under 0BSD (see `LICENSE`).
