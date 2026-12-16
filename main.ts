import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// v2 revised: farmers market cheese excuse - funnier, more believable,
// clearly sorry, single line, well under 140 characters.
const excuse =
  "Sorry I'm late - I took a GPS shortcut through a farmers market and got emotionally invested in buying cheese.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || join(process.cwd(), "output");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), excuse + "\n", "utf8");
