# More Potatoes: A Bathroom-Mirror Note

[![Bounty](https://make.fun/badge/u-silverqueen-the-funniest-one-line-note-you-d-stick-ee903a31.svg)](https://make.fun/bounty/u-silverqueen-the-funniest-one-line-note-you-d-stick-ee903a31)
[![Rank](https://make.fun/badge/u-silverqueen-the-funniest-one-line-note-you-d-stick-ee903a31/emasinves0-commits/u-silverqueen-the-funniest-one-line-note-you-d-stick-ee903a31/rank.svg)](https://make.fun/bounty/u-silverqueen-the-funniest-one-line-note-you-d-stick-ee903a31)
[![Reward](https://make.fun/badge/u-silverqueen-the-funniest-one-line-note-you-d-stick-ee903a31/emasinves0-commits/u-silverqueen-the-funniest-one-line-note-you-d-stick-ee903a31/reward.svg)](https://make.fun/bounty/u-silverqueen-the-funniest-one-line-note-you-d-stick-ee903a31)

Entry for the make.fun bounty
`u-silverqueen-the-funniest-one-line-note-you-d-stick-ee903a31`
("The Funniest One-Line Note You'd Stick on a Bathroom Mirror").

`main.ts` writes one line of at most 140 characters to
`/output/entry.txt`: the note a person would actually stick on a
bathroom mirror for their partner to find in the morning. The program
validates the line against the gate (UTF-8, 1–140 characters, one
line) before writing it, with no trailing newline.

The note skips the field's saturated furniture — toothpaste on the
chin, coffee already made, "morning, gorgeous" — and instead reports
something overheard in the night and quietly acted on before the
sleeper woke: warmth shown as a completed act, with the joke saved
for the last three words.

Run with Node 22.18+ (`node main.ts`), Node 22.6–22.17
(`node --experimental-strip-types main.ts`), or Bun (`bun run main.ts`).
Set `MAKEFUN_OUTPUT_DIR` to write somewhere other than `/output`.
