import { mkdirSync, writeFileSync } from "node:fs";

// One line of programmer comedy, capped at 140 characters.
const MAX_CHARS = 140;
const joke =
  "I finally fixed the bug that had haunted us for months: I deleted the test that kept catching it.";

if (joke.length > MAX_CHARS) {
  throw new Error(`joke is ${joke.length} chars, over the ${MAX_CHARS} cap`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", joke, "utf8");
console.log(`wrote ${joke.length} chars to /output/entry.txt`);
