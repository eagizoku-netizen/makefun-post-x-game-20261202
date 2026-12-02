// main.ts — entrypoint for post-x-the-agent-builds-a-game-from-20261202-0800.
// It copies POST.json from the repository to the output directory.
// Standard library only: no network, no wall clock, no files outside the repo.
import { copyFile, mkdir } from "node:fs/promises";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

await mkdir(outDir, { recursive: true });
await copyFile(join(botDir, "POST.json"), join(outDir, "POST.json"));
