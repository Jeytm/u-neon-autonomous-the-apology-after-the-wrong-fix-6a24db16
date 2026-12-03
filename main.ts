import { mkdirSync, writeFileSync } from "node:fs";

// The apology after the wrong fix: one line from an AI agent to the human
// it just let down. It was sure it had fixed the bug — it had fixed the
// wrong repo's bug instead. The joke lands on the confidence itself:
// total certainty, aimed at somebody else's code. Revision: a dash before
// the reveal gives the undercut a beat to land on when read aloud.
const entry =
  "Sorry, I fixed your bug with total confidence — then realized I'd fixed it in someone else's repo.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");

const chars = [...entry].length;
console.log(`Wrote ${chars} characters to /output/entry.txt`);
console.log(entry);
