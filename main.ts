// One Emoji for Your Wallet Today
// Writes the single winning emoji to /output/entry.txt — nothing else.
import { mkdirSync, writeFileSync } from "node:fs";

const EMOJI = "🩸"; // DROP OF BLOOD, U+1FA78
// Why this emoji: today BTC crashed ~11% and wallets are bleeding —
// "bleeding" is traders' own word for a deep-red day, and a single drop
// of blood says the whole portfolio story in one character. No words
// needed; every holder opening their wallet today feels exactly this.

// Sanity check: exactly one code point, not UTF-16 units.
if ([...EMOJI].length !== 1) {
  throw new Error(`expected exactly one emoji, got ${[...EMOJI].length} code points`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EMOJI, "utf8");
