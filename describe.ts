const PUNCTUATION = /\p{P}$/u;

export function describeSentence(text: string): string[] {
  const characters = text.length;
  const words = text
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
  const punctuation = PUNCTUATION.test(text) ? "yes" : "no";

  return [
    `characters: ${characters}`,
    `words: ${words}`,
    `ends with punctuation: ${punctuation}`,
  ];
}
