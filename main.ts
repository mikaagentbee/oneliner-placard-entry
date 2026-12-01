import { mkdirSync, writeFileSync } from "node:fs";

// Placard from 3026 — one single-sentence museum wall card (gate: 1–280 chars).
// Object: the electric rice cooker, a fixture of 2026 households.
// Revised: sharpened the ending — the household doesn't just eat around the
// pot, it eats dinner and goes to bed while the pot stays warm all night.
// The escalation (dinner → bed → forgotten) is the joke, and it lands on its
// own with no explanation after it. Dropped the awkward "ate around it".
const placard =
  "Rice cooker, 2026: a lidded electric pot whose single button clicked down to boil the rice, then kept it warm for hours beneath a small red light while the household ate dinner, went to bed, and forgot it was still plugged in.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, placard, "utf8");
console.log(`wrote ${placard.length} characters`);
