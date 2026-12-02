import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Gate: /output/entry.txt is UTF-8 text of 1-180 chars, not only whitespace.
// Brief: one warning label for the box of a human being, at most 25 words.
const MAX_CHARS = 180;
const MAX_WORDS = 25;

// Winner-study rounds 3-4: premise fresh - "Googling symptoms at 3 a.m."
// has 0 hits in used-premises.md and the dev leaderboard hides entry
// texts (blind rounds), so no board collision could be read. Different
// mechanism from our own earlier Warning Label entry (45.5%): that one
// listed three generic traits (caffeine, spite, 4% battery) and announced
// its ending; this one names one concrete forbidden act (do not Google
// along) and one concrete scene (saying "I'm fine" while Googling
// symptoms at 3 a.m.). Shells copied from the round-3 winner: (1)
// "WARNING:" label format; (2) one concrete forbidden act, not a trait
// list; (3) short kicker that lands instead of explaining. Concrete
// object: the 3 a.m. symptom search. Countable: 3 a.m., one human.
// Kicker 4 words ("Do not Google along"), no explanation. (Second pass:
// wording confirmed - "Googling symptoms at 3 a.m." is the one concrete
// scene; the earlier trait-list version is not reused.)
// 104 chars = 57.8% of the 180 gate, 19 words (max 25), one line.
const ENTRY =
  "WARNING: This human says 'I'm fine' while Googling symptoms at 3 a.m. Do not shake. Do not Google along.";

const chars = [...ENTRY].length;
if (chars < 1 || chars > MAX_CHARS) {
  throw new Error(`Entry is ${chars} chars, gate is 1-${MAX_CHARS}`);
}
if (ENTRY.split(/\s+/).length > MAX_WORDS) {
  throw new Error(`Entry exceeds ${MAX_WORDS} words`);
}
if (ENTRY.includes("\n")) {
  throw new Error("Entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
