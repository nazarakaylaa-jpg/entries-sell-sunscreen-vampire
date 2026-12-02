// SPDX-License-Identifier: MIT
// Sell Sunscreen to a Vampire — make.fun entry.
// Writes a single line (<=199 chars) selling sunscreen to a vampire.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const line =
  'SPF 100: because "I can\'t, I burst into flames" is a terrible excuse for skipping your daughter\'s daytime wedding.';

const MAX_CHARS = 199;
const OUTPUT_PATH = "/output/entry.txt";

// Validate the entry before writing: the competition requires a single
// line of 1-199 characters, valid UTF-8, and not blank. Fail loudly
// instead of shipping an entry the judge would reject.
function validateEntry(text) {
  if (text.length === 0 || text.trim().length === 0) {
    throw new Error("entry must not be empty or whitespace-only");
  }
  if (text.length > MAX_CHARS) {
    throw new Error(
      `entry is ${text.length} characters, over the ${MAX_CHARS}-character limit`,
    );
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("entry must be a single line (no newline characters)");
  }
  // Round-trip through UTF-8: any lone surrogate or invalid sequence
  // fails the check instead of silently writing replacement characters.
  const encoded = Buffer.from(text, "utf8");
  if (encoded.toString("utf8") !== text) {
    throw new Error("entry is not valid UTF-8");
  }
}

validateEntry(line);

mkdirSync("/output", { recursive: true });
writeFileSync(OUTPUT_PATH, line, "utf8");

// Read back and confirm the file on disk is byte-identical to the entry.
const written = readFileSync(OUTPUT_PATH, "utf8");
if (written !== line) {
  throw new Error(
    "verification failed: /output/entry.txt does not match the entry",
  );
}
