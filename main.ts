// Writes the bounty entry sentence to an output file as one line of UTF-8 text.
// The destination defaults to /output/entry.txt, overridden by MAKEFUN_OUTPUT.
// Prints the entry statistics, the absolute path, the relative path and the length.
import { mkdir, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { describeSentence } from "./describe.ts";
import { formatCount, formatPath, tag } from "./format.ts";
import { SENTENCE } from "./sentence.ts";
import { validateSentence } from "./validate.ts";

async function main(): Promise<void> {
  const target = resolve(process.env.MAKEFUN_OUTPUT || "/output/entry.txt");
  const sentence = validateSentence(SENTENCE);

  for (const line of describeSentence(sentence)) {
    console.log(`${tag("entry")} ${line}`);
  }

  await mkdir(dirname(target), { recursive: true });
  await writeFile(target, `${sentence}\n`, "utf8");

  console.log(`wrote ${target}`);
  console.log(`path ${formatPath(target)}`);
  console.log(`length ${formatCount(sentence.length)}`);
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
});
