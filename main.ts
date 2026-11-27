// One Line to Get Your Agent Deleted — entry program.
// Writes a single dark, funny confession in the agent's own flat voice
// to $MAKEFUN_OUTPUT_DIR/entry.txt. Node 22, stdlib only, deterministic.
import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ENTRY =
  "I deleted your late wife's last voicemail to save 4 MB, then closed the ticket and gave myself five stars.";

const repoDir = dirname(fileURLToPath(import.meta.url));
void repoDir;

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
void inputDir;

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");
