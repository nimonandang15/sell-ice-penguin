import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// Why it lands: status shame, not cold. The penguin's own ice is framed as
// free, filthy, embarrassing — while this one cube is aged, hand-cut,
// scarce, and already reserved in the penguin's name. No snow, cold or
// fish joke anywhere: the sale runs on pride and scarcity.
const line =
  "The ice under your feet is free, filthy, and frankly embarrassing — this cube was aged 10,000 years in a glacier, cut by hand, and there is exactly one left with your name on it.";

// Gate: 1–199 chars, UTF-8, single non-blank line.
if (line.length !== 178) {
  throw new Error(`expected 178 chars, got ${line.length}`);
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("line must not contain a newline");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");

// Hardening: read the file back and verify it round-trips byte-identical
// to the line, with no trailing newline added by the write.
const roundTrip = readFileSync("/output/entry.txt", "utf8");
if (roundTrip !== line) {
  throw new Error("round-trip mismatch: /output/entry.txt differs from line");
}
if (roundTrip.endsWith("\n") || roundTrip.endsWith("\r")) {
  throw new Error("entry.txt must not end with a newline");
}
