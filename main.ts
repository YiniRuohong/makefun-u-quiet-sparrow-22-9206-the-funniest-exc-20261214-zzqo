import { mkdir, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";

import { ENTRY } from "./sentence.ts";

const MIN_LENGTH = 1;
const MAX_LENGTH = 199;

async function main(): Promise<void> {
  const outputPath = resolve(process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt");
  const length = ENTRY.length;

  if (ENTRY !== ENTRY.trimEnd()) {
    throw new Error("entry must not have trailing whitespace");
  }

  if (length < MIN_LENGTH || length > MAX_LENGTH) {
    throw new Error(
      `entry length ${length} is outside ${MIN_LENGTH}-${MAX_LENGTH}`,
    );
  }

  await mkdir(dirname(outputPath), { recursive: true });
  await writeFile(outputPath, `${ENTRY}\n`, "utf8");
  console.log(length);
}

main().catch((error: unknown) => {
  console.error(error);
  process.exit(1);
});
