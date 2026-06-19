export type RandomFn = () => number;

export interface Pick<T> {
  readonly item: T;
  readonly index: number;
}

export function pick<T>(items: readonly T[], rand: RandomFn): Pick<T> {
  const index = Math.min(Math.floor(rand() * items.length), items.length - 1);
  return { item: items[index], index };
}

/**
 * Picks two distinct items from the same list without looping — a constant-value
 * `rand` (as used by deterministic tests) must still terminate.
 */
export function pickDistinctPair<T>(items: readonly T[], rand: RandomFn): readonly [Pick<T>, Pick<T>] {
  const first = pick(items, rand);
  if (items.length <= 1) {
    return [first, first];
  }
  const offset = 1 + Math.floor(rand() * (items.length - 1));
  const secondIndex = (first.index + offset) % items.length;
  return [first, { item: items[secondIndex], index: secondIndex }];
}

const VOWEL_SOUND = /^[aeiou]/i;

// Spelled with a leading vowel but pronounced with a leading consonant sound
// (e.g. "university" → /juː.../), so the indefinite article stays "a".
export const CONSONANT_SOUND_EXCEPTIONS = [
  'university',
  'unicorn',
  'uniform',
  'unique',
  'unilateral',
  'european',
  'user',
  'useful',
  'utility',
  'union',
  'one',
  'once',
];

export function article(word: string): 'a' | 'an' {
  const trimmed = word.trim();
  const firstWord = trimmed.split(/\s+/)[0]?.toLowerCase() ?? '';
  if (CONSONANT_SOUND_EXCEPTIONS.some((exception) => firstWord.startsWith(exception))) {
    return 'a';
  }
  return VOWEL_SOUND.test(trimmed) ? 'an' : 'a';
}

export function capitalize(text: string): string {
  return text.length === 0 ? text : text.charAt(0).toUpperCase() + text.slice(1);
}

export function fillTemplate(template: string, replacements: Readonly<Record<string, string>>): string {
  return Object.entries(replacements).reduce(
    (result, [key, value]) => result.replace(`{${key}}`, value),
    template
  );
}
