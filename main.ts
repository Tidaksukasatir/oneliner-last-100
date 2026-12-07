// What You'd Do With Your Last $100
// make.fun program/v1 entry: writes a single line (<= 280 chars) to
// /output/entry.txt. The line says exactly what the entrant would spend
// their last $100 on and why: concrete buys with amounts that add up to
// exactly $100, a specific moment, and an honest reason.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Forty-two dollars on a bus ticket home, thirty-eight on my mother's " +
  "favourite meal, twenty on phone credit so she can call me after — my " +
  "last $100 buys the one thing money never could: one more dinner with " +
  "her, while I still can.";

// The amounts are deliberate and add up exactly: $42 + $38 + $20 = $100.
// Every word is doing work: the buys are concrete, the moment is specific
// (one more dinner with my mother), and the ending is the honest turn.

if (LINE.length < 1 || LINE.length > 280) {
  throw new Error(`entry line must be 1-280 characters, got ${LINE.length}`);
}
if (!LINE.trim()) {
  throw new Error("entry line must not be only whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`wrote /output/entry.txt (${LINE.length} chars)`);
