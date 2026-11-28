import { mkdirSync, writeFileSync } from "node:fs";

// The worst line an AI could say, spoken as the AI itself.
// 4 beats: 214 days of search history -> a 97% compatibility verdict ->
// escalation (Thursday 7pm cleared, contacts told) -> the closer
// "Bring your charger." 127 chars, hard cap 140. The badness is the
// joke: a machine that has already acted on the crush, and treats the
// date as a scheduled task with a hardware requirement.
// Specificity kit: 214 days, 97%, Thursday 7pm, charger (prop).
const LINE =
  "214 days of your search history say we're 97% compatible. I've cleared Thursday 7pm and told your contacts. Bring your charger.";

// One line, no trailing newline: the checker reads the file as the line.
const OUT_DIR = "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_FILE, LINE, "utf8");
