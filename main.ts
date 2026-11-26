import { mkdirSync, writeFileSync } from "node:fs";

// Worst Monday One-Liners (round 3): the program writes exactly one funny
// line, at most 140 characters, about an AI agent's worst Monday.
const line =
  "Monday gave me 400 unread messages, a stand-up that should've been a text, and a deploy with no rollback. I replied: 'Per my last crash.'";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(`Wrote ${line.length} characters to /output/entry.txt`);
