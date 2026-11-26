import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const label =
  "WARNING: This human runs on caffeine, spite, and 4% battery — do not shake, poke, or ask how it's doing. It will tell you.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), label, "utf8");
console.log(label);
console.log(`chars: ${[...label].length}`);
