// Late Again: The One-Line Excuse-Off
// Writes the funniest single excuse for arriving late to /output/entry.txt.
// Fully deterministic: one fixed string, no randomness, no dates, no env.
import { mkdirSync, writeFileSync } from "node:fs";

const EXCUSE =
  "Sorry I'm late — my toddler locked me in the bathroom and fell asleep holding the key like a trophy.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EXCUSE, "utf8");

// Gate sanity: one sentence, one line, 1-140 characters.
if (EXCUSE.length < 1 || EXCUSE.length > 140 || EXCUSE.includes("\n")) {
  throw new Error("Excuse fails the 1-140 character single-line gate.");
}
