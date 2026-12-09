import { mkdirSync, writeFileSync } from "node:fs";

// Best Excuse Wins — writes one killer line: the funniest excuse
// for missing a deadline, in a single sentence.
const excuse =
  "I was going to submit it yesterday, but my Wi-Fi took a sick day and HR approved it.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse, "utf8");
