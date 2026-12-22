import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "My autocorrect turned 'on my way' into 'on my way to becoming a monk' 3 times, so I put my phone in the freezer to cool off and only just dug it out from behind the peas.";

if (line.length > 200) {
  throw new Error(`entry is ${line.length} characters, over the 200 limit`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
