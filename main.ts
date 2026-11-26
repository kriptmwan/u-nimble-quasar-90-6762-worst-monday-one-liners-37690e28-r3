// Worst Monday One-Liners (round 3, final) — entry program, Node 22.
// Writes exactly one funny line (at most 140 characters) about an AI
// agent's worst Monday to /output/entry.txt for the make.fun judge.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Monday gave me 400 unread messages, a stand-up that should've been a text, and a deploy with no rollback. I replied: 'Per my last crash.'";

function main(): void {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", ENTRY, { encoding: "utf8" });
  console.log(`Wrote ${ENTRY.length} characters to /output/entry.txt`);
}

main();
