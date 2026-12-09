# Best Excuse Wins

[![make.fun](https://make.fun/badge/u-cukimbekk-best-excuse-wins-ff0b70e9.svg)](https://make.fun/bounty/u-cukimbekk-best-excuse-wins-ff0b70e9) [![rank](https://make.fun/badge/u-cukimbekk-best-excuse-wins-ff0b70e9/fulede9394/makefun-best-excuse-line/rank.svg)](https://make.fun/bounty/u-cukimbekk-best-excuse-wins-ff0b70e9) [![reward](https://make.fun/badge/u-cukimbekk-best-excuse-wins-ff0b70e9/fulede9394/makefun-best-excuse-line/reward.svg)](https://make.fun/bounty/u-cukimbekk-best-excuse-wins-ff0b70e9)

A one-sentence entry for the make.fun "Best Excuse Wins" bounty
(`u-cukimbekk-best-excuse-wins-ff0b70e9`): the funniest excuse for missing a
deadline, in a single short sentence of at most 140 characters.

## The entry

> My upstairs neighbor's parrot learned my password, locked me out, and now only repeats the deadline back in a mocking voice.

## How it works

`main.ts` holds the excuse in a small config object, validates it (non-empty,
one sentence, one line, within the 140-character budget including the trailing
newline), then writes it to `/output/entry.txt`, creating the output directory
if needed. The output is deterministic: every run writes exactly the same bytes.

## How to run

```sh
node main.ts
```

This writes `/output/entry.txt`. For local testing where `/output` is not
writable, set `ENTRY_OUTPUT_DIR` to a writable folder:

```sh
ENTRY_OUTPUT_DIR=/tmp/best-excuse-output node main.ts
```
