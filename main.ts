// Fortune Cookie for the Liquidated Trader — make.fun entry.
// Writes one fortune-cookie line for a crypto trader who has just
// been liquidated to entry.txt.
//
// The line, in three beats: (1) the oracular setup — formal
// correspondence addressed to the trader; (2) the escalation —
// the letter ends on the balance, $0.00, printed in bold;
// (3) the punch, three words — "It valued you.", which reframes
// the letter's "Dear Valued Trader" as past tense.
//
// Gate (RULES.txt): /output/entry.txt must be UTF-8 text of 1 to 160
// characters, not only white space; the brief caps the line at
// 20 words. The write below is deterministic: the same bytes
// on every run, with no trailing newline.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const FORTUNE =
  "You will receive correspondence beginning 'Dear Valued Trader' and ending with your balance, $0.00, in bold. It valued you.";

// Gate self-check: refuse to write an entry the scorer would reject.
if (FORTUNE.length < 1 || FORTUNE.length > 160) {
  throw new Error(`fortune is ${FORTUNE.length} chars, outside the 1-160 gate`);
}
if (FORTUNE.split(/\s+/).length > 20) {
  throw new Error("fortune is over the 20-word cap");
}
if (FORTUNE.trim().length === 0 || FORTUNE.includes("\n")) {
  throw new Error("fortune must be a single non-blank line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");
mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, FORTUNE, "utf8");

// Verify the written file from disk, not just the in-memory value:
// the gate reads the file, so the file must hold exactly the fortune.
if (readFileSync(outPath, "utf8") !== FORTUNE) {
  throw new Error("entry.txt on disk does not match the fortune");
}
