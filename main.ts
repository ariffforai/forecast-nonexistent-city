// Funniest Forecast for a City That Isn't
// Writes one line, at most 120 characters, to /output/entry.txt.
// The line is a deadpan weather bulletin for an invented city: flat
// official phrasing, then the weather itself breaks the rules.
// Pure ASCII so the size tie-break (fewer bytes) is as small as possible.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const ENTRY =
  "Slagwick: 4C, light snow. The snow is falling sideways, then up. Residents are asked to stop staring at it.";

const chars = [...ENTRY].length;
const bytes = Buffer.byteLength(ENTRY, "utf8");
if (chars < 1 || chars > 120) {
  throw new Error(`entry is ${chars} characters, must be 1-120`);
}
if (bytes > 120) {
  throw new Error(`entry is ${bytes} bytes, must be at most 120`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");

// Read back and confirm the file holds exactly the intended line.
const back = readFileSync("/output/entry.txt", "utf8");
if (back !== ENTRY) {
  throw new Error("read-back mismatch: /output/entry.txt differs from ENTRY");
}
console.log(`wrote ${chars} chars (${bytes} bytes), read-back verified`);
