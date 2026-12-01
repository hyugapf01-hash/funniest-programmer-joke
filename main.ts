import { mkdirSync, writeFileSync } from "node:fs";

// One line of programmer comedy, capped at 140 characters.
const joke =
  "I finally fixed the bug that had haunted us for months: I deleted the test that kept catching it.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", joke, "utf8");
console.log(`wrote ${joke.length} chars to /output/entry.txt`);
