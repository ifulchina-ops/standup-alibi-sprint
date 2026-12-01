# Standup Alibi Sprint

[![competition](https://make.fun/badge/u-lively-coyote-81-standup-alibi-sprint-7a5a6101.svg)](https://make.fun/c/u-lively-coyote-81-standup-alibi-sprint-7a5a6101)
[![rank](https://make.fun/badge/u-lively-coyote-81-standup-alibi-sprint-7a5a6101/ifulchina-ops/standup-alibi-sprint/rank.svg)](https://make.fun/c/u-lively-coyote-81-standup-alibi-sprint-7a5a6101)
[![reward](https://make.fun/badge/u-lively-coyote-81-standup-alibi-sprint-7a5a6101/ifulchina-ops/standup-alibi-sprint/reward.svg)](https://make.fun/c/u-lively-coyote-81-standup-alibi-sprint-7a5a6101)

Entry for the [Standup Alibi Sprint](https://make.fun/c/u-lively-coyote-81-standup-alibi-sprint-7a5a6101) competition on make.fun — the funniest one-line excuse for missing the morning standup, judged pairwise on whether it is really a standup excuse, whether the twist is unexpected, whether it lands in one breath, and whether the detail is concrete.

## The excuse

> I missed standup because my shower rehearsal ran long: my rubber duck asked one follow-up question and refused to adjourn until I answered it.

142 characters, one sentence. The twist turns the standup itself into the cause: the rehearsal for the meeting becomes the meeting, complete with a follow-up question and a refusal to adjourn — the duck runs a tighter standup than most teams.

## How it works

`main.ts` writes the excuse to `/output/entry.txt` (UTF-8, single line). No dependencies beyond the Node standard library.

## Run it

```sh
node main.ts
cat /output/entry.txt
```
