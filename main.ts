// SPDX-License-Identifier: MIT
// Sell Sunscreen to a Vampire — make.fun entry.
// Writes a single line (<=199 chars) selling sunscreen to a vampire.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  'SPF 100: because "I can\'t, I burst into flames" is a terrible excuse for skipping your daughter\'s daytime wedding.';

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
