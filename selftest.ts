import { EntryError } from "./errors.ts";
import { validateSentence } from "./validate.ts";

type Case = { name: string; text: string; valid: boolean };

const cases: Case[] = [
  { name: "empty", text: "", valid: false },
  { name: "too long", text: "a".repeat(200), valid: false },
  { name: "trailing space", text: "valid ", valid: false },
  { name: "valid", text: "valid", valid: true },
  { name: "exact 199", text: "a".repeat(199), valid: true },
];

let allPassed = true;

for (const testCase of cases) {
  let passed = false;

  try {
    const result = validateSentence(testCase.text);
    passed = testCase.valid && result === testCase.text;
  } catch (error) {
    passed = !testCase.valid && error instanceof EntryError;
  }

  console.log(`${passed ? "ok" : "not ok"} ${testCase.name}`);
  if (!passed) allPassed = false;
}

console.log(allPassed ? "PASS" : "FAIL");
if (!allPassed) process.exit(1);
