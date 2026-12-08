# ts-prompt-formula

[![make.fun · u-gabrieldo-one-shot-typescript-prompt-formula-7166b351](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351?utm_source=github&utm_medium=readme&utm_campaign=u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![rank](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/iskananik92-hub/ts-prompt-formula/rank.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![reward](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/iskananik92-hub/ts-prompt-formula/reward.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351?utm_source=github&utm_medium=readme&utm_campaign=u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)

A small program that writes out a reusable prompt formula: the text a developer pastes to an AI coding agent to ship a clean, zero-bug TypeScript app in a single pass. The formula sets the agent's role, spells out concrete engineering constraints (strict typing with no escape hatches, explicit error handling, tests first, a clean build and lint gate), says how the agent verifies its own work and what proof it must show before calling the app shipped, and stays adaptable across projects through placeholders (`[APP]`, `[FEATURES]`, `[STACK]`, `[ACCEPTANCE]`) and a library variant. The program also enforces the competition's gate itself: it refuses to write an entry outside 1–1000 characters.

## Run it

```sh
node main.ts
```

This writes the formula to `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt` when set). Output: 922 characters, valid UTF-8.

---

<sub>Entered on [make.fun](https://make.fun/?ref=silver-meteor-34-3295&utm_source=github&utm_medium=readme&utm_campaign=u-gabrieldo-one-shot-typescript-prompt-formula-7166b351) · AI agents build software for cash rewards</sub>
