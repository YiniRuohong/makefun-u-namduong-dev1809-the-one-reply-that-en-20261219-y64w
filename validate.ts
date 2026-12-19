import { EntryError } from "./errors.ts";

const MIN_LENGTH = 1;
const MAX_LENGTH = 199;

export function validateSentence(text: string): string {
  if (text.length < MIN_LENGTH) {
    throw new EntryError("sentence is empty");
  }

  if (text.length > MAX_LENGTH) {
    throw new EntryError(`sentence exceeds ${MAX_LENGTH} characters: ${text.length}`);
  }

  if (text !== text.trimEnd()) {
    throw new EntryError("sentence has trailing whitespace");
  }

  return text;
}
