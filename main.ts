import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const excuse =
  "I kept the grey gym sock with the hole in the toe; you left wet towels in me two days again, so on rinse-and-spin I collected rent for the mildew.";

function main(): void {
  if (excuse.length === 0 || excuse.length > 160 || excuse.includes("\n")) {
    throw new Error("entry must be a single line of 1 to 160 characters");
  }

  const outputPath = process.env.ENTRY_OUTPUT_PATH ?? "/output/entry.txt";
  const outputDir = dirname(outputPath);

  try {
    mkdirSync(outputDir, { recursive: true });
  } catch (error) {
    const code = (error as NodeJS.ErrnoException).code;
    if (code !== "EEXIST") {
      throw error;
    }
  }

  writeFileSync(outputPath, excuse, { encoding: "utf8" });
  chmodSync(outputPath, 0o644);
}

main();
