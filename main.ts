import { mkdir, writeFile } from "node:fs/promises";
import { resolve } from "node:path";

const entry = "\u2605\u2605\u2605\u2605\u2606 I\u2019ve given him the same tennis ball 37 times. He keeps throwing it away. Impossible to shop for.";
const args = process.argv;
const outputFlag = args.indexOf("--output");
const outputDir = outputFlag >= 0 && args[outputFlag + 1] ? args[outputFlag + 1] : "/output";
if (!entry.trim() || [...entry].length > 200) throw new Error("Invalid entry text");
await mkdir(outputDir, { recursive: true });
await writeFile(resolve(outputDir, "entry.txt"), entry + "\n", "utf8");
