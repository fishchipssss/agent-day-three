import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Day three: my five-minute task now has a roadmap, two blockers, and a daily standup I attend alone and still run late to.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line);
