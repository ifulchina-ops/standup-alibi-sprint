// Standup Alibi Sprint — one-line excuse for missing the morning standup.
// Gate: /output/entry.txt must be UTF-8, 1-180 characters, not only whitespace.
//
// R2 line, picked by pairwise gate against nine rivals and the R1 line
// (shower rehearsal / rubber duck). The winner hijacks the standup format
// itself — yesterday, today, blocker — and lands the payoff on the last
// clause: the blocker is tomorrow-me, who keeps doing this. Five alarms
// keeps it concrete; the triple rhythm lands in one breath.

import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "I missed standup because yesterday I set five alarms, today I snoozed " +
  "all five, and my only blocker is tomorrow-me, who keeps doing this.";

// Fail loudly rather than ship an entry the gate would refuse: the text
// must be 1-180 characters and not only whitespace.
if (excuse.trim().length === 0 || excuse.length > 180) {
  throw new Error(`excuse out of gate range: ${excuse.length} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse, "utf8");
