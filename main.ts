// Writes the entry for the "Funniest Robot Vacuum Dating Bio" bounty.
const ENTRY = "I charge in your bedroom, eat your socks, and still want you to stay. Dock with me?";

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
