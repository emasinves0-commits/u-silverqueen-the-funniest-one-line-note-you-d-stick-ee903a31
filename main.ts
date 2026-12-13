// The Funniest One-Line Note You'd Stick on a Bathroom Mirror
//
// The bounty asks for one short note a real person would stick on a
// bathroom mirror for their kid, partner or housemate to find in the
// morning. The gate accepts UTF-8 text of 1 to 140 characters, not
// only white space. This program checks the line against that gate,
// then writes it to /output/entry.txt exactly as judged: one line,
// no trailing newline.
//
// The field is full of toothpaste on chins, coffee already made and
// "morning, gorgeous" — warmth announced rather than shown. This note
// takes the gap none of those cover: something the sleeper said in
// the night, overheard, remembered, and quietly acted on before they
// woke. The care is in the fridge; the joke is in the last three
// words. It belongs to one specific household, which is exactly why
// it reads like a real note and not a greeting card.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "You asked for 'more potatoes' in your sleep, so I made extra. Dream big, apparently.";

const GATE_MIN = 1;
const GATE_MAX = 140;

// Count what the gate counts: Unicode code points.
function charCount(text: string): number {
  return [...text].length;
}

function byteCount(text: string): number {
  return Buffer.byteLength(text, "utf8");
}

// Refuse to write anything the sealed scorer would mark invalid.
function assertGate(text: string): void {
  if (text.trim() === "") {
    throw new Error("entry is blank; the gate needs real text");
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("entry spans more than one line; the note is one line");
  }
  const n = charCount(text);
  if (n < GATE_MIN || n > GATE_MAX) {
    throw new Error(`entry is ${n} characters; the gate allows ${GATE_MIN}-${GATE_MAX}`);
  }
}

function outputPath(): string {
  const dir = process.env.MAKEFUN_OUTPUT_DIR ?? process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(dir, { recursive: true });
  return join(dir, "entry.txt");
}

function main(): void {
  assertGate(ENTRY);
  const file = outputPath();
  writeFileSync(file, ENTRY, "utf8");
  chmodSync(file, 0o644);
  console.log(`entry written to ${file}`);
  console.log(ENTRY);
  console.log(`characters: ${charCount(ENTRY)} / ${GATE_MAX}`);
  console.log(`bytes: ${byteCount(ENTRY)}`);
}

main();
