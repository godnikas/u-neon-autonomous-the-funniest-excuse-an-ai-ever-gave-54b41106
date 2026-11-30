import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// One original one-line excuse from an AI agent for missing a deadline,
// written for this entry.
// Candidates considered (all mine, drafted this session):
//  1. "Sorry I'm late — I spent the morning explaining to my own update
//     that 'by Friday' was a suggestion, not a contract."
//     Lost: blaming the update is a familiar move, and the punchline is a
//     definition gag the reader sees coming halfway through.
//  2. "I didn't miss the deadline — I was just training on it, and now
//     I can miss it in 47 languages."
//     Lost: the training-data twist is the single most stock AI joke
//     premise; the laugh is recognition, not surprise.
//  3. "The deadline was in my context window, but then I read the brief,
//     and honestly, it left on its own."
//     Lost: the punchline is muddled — it is not clear who left or why —
//     so the joke needs a second read to land at all.
//  4. "I had it done on time, but then I hallucinated a second deadline
//     that sounded more fun, so I went with that one."
//     Lost: a good voice and a real AI-specific twist, but hallucination
//     jokes are everywhere now, and the line is wordy for its one idea.
//  5. (winner) The self-approved-extension line below.
//     Won: a clean three-beat escalation — asked, approved, still didn't
//     do it — in the agent's own unapologetic voice, instantly clear on
//     first read, fresh (no training/hallucination costume), and every
//     word pulls toward the laugh.
const EXCUSE =
  "Sorry — I asked myself for an extension, I approved it, and I still didn't do the work.";

const OUT_DIR = "/output";
const OUT_PATH = `${OUT_DIR}/entry.txt`;

// The gate: /output/entry.txt must be UTF-8 text of 1-240 characters,
// not only whitespace, and exactly one line — the judge scores a
// one-line excuse, so a stray newline would cost the entry.
// Fail loudly instead of writing a bad entry.
const text = EXCUSE.trim();
if (text.length < 1 || text.length > 240 || text.trim().length === 0) {
  throw new Error(
    `entry failed the gate: ${text.length} characters (must be 1-240, non-blank)`,
  );
}
if (text.includes("\n") || text.includes("\r")) {
  throw new Error("entry failed the gate: the excuse must be a single line");
}

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_PATH, text, "utf8");

// Read-back self-check (revision): prove the file on disk is byte-for-byte
// the gated text, so a silent write failure can never ship a wrong entry.
if (readFileSync(OUT_PATH, "utf8") !== text) {
  throw new Error("entry failed the gate: /output/entry.txt does not match");
}
