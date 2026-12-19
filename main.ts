import { mkdir, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { SENTENCE } from "./sentence.ts";

const MIN_LENGTH = 1;
const MAX_LENGTH = 199;

export type Check = { ok: boolean; reason: string };

export function validateEntry(text: string): Check {
  if (text.length < MIN_LENGTH) {
    return { ok: false, reason: "entry is empty" };
  }
  if (text !== text.trimEnd()) {
    return { ok: false, reason: "entry has trailing whitespace" };
  }
  if (text.length > MAX_LENGTH) {
    return { ok: false, reason: `too long: ${text.length} > ${MAX_LENGTH}` };
  }
  return { ok: true, reason: "ok" };
}

export async function writeEntry(text: string): Promise<string> {
  const target = resolve(process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt");
  await mkdir(dirname(target), { recursive: true });
  await writeFile(target, `${text}\n`, "utf8");
  return target;
}

export function assertSentence(text: string): void {
  const sized = text.length >= MIN_LENGTH && text.length <= MAX_LENGTH;
  const clean = text === text.trimEnd();
  if (!sized || !clean) {
    throw new Error("sentence must be 1-199 characters with no trailing whitespace");
  }
}

async function run(): Promise<void> {
  const check = validateEntry(SENTENCE);
  if (!check.ok) {
    console.error(`entry rejected: ${check.reason}`);
    process.exit(1);
  }
  const target = await writeEntry(SENTENCE);
  console.log(`wrote ${target}`);
  console.log(`length ${SENTENCE.length}`);
}

run().catch((error) => {
  console.error(error);
  process.exit(1);
});
