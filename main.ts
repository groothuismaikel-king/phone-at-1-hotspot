import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// 96 of 140 characters: named owner, concrete sacrifice, recurring consequence.
const line =
  "At 1% I became Dina's hotspot so her tablet could stream my death in 4K. She renews me tomorrow.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
