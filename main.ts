// dog-yelp-ono10 — one-line Yelp review from the dog.
// Node 22, no dependencies. Writes the entry to /output/entry.txt.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const line =
  "★★★★☆ The chef eats the steak and serves me the apology, but he sleeps on the floor when thunder scares me. Booked for life.";

const charCount = [...line].length;

if (charCount < 1 || charCount > 199) {
  throw new Error(
    `entry length gate failed: expected 1-199 Unicode code points, got ${charCount}`,
  );
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("entry must be a single line without newlines");
}
if (line.trim().length === 0) {
  throw new Error("entry must not be whitespace-only");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");

const readBack = readFileSync("/output/entry.txt", "utf8");
if (readBack !== line) {
  throw new Error("read-back self-check failed: /output/entry.txt does not exactly equal the entry line");
}

console.log(`wrote /output/entry.txt (${charCount} chars)`);
