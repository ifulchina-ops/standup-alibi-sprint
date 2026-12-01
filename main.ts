// Standup Alibi Sprint — one-line excuse for missing the morning standup.
// Gate: /output/entry.txt must be UTF-8, 1-180 characters, not only whitespace.

import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "I missed standup because my shower rehearsal ran long: my rubber duck " +
  "asked one follow-up question and refused to adjourn until I answered it.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse, "utf8");
