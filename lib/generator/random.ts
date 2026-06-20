import type { FieldLocks } from './types';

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
 * Picks `key`'s value for a recipe field — reusing the locked index from `locks`
 * when present, otherwise picking randomly. This is what makes individual
 * seed-data fields in a prompt lockable across regenerations.
 */
export function resolveField<T>(
  key: string,
  items: readonly T[],
  rand: RandomFn,
  locks: FieldLocks
): Pick<T> {
  const lockedIndex = locks[key];
  if (lockedIndex !== undefined && lockedIndex >= 0 && lockedIndex < items.length) {
    return { item: items[lockedIndex], index: lockedIndex };
  }
  return pick(items, rand);
}

/**
 * Resolves two distinct items from the same list, each independently lockable
 * under its own key. If only one is locked, the other is re-picked distinct
 * from it; a constant-value `rand` must still terminate without looping.
 */
export function resolveDistinctPair<T>(
  keys: readonly [string, string],
  items: readonly T[],
  rand: RandomFn,
  locks: FieldLocks
): readonly [Pick<T>, Pick<T>] {
  const first = resolveField(keys[0], items, rand, locks);

  const lockedSecondIndex = locks[keys[1]];
  if (lockedSecondIndex !== undefined && lockedSecondIndex >= 0 && lockedSecondIndex < items.length) {
    return [first, { item: items[lockedSecondIndex], index: lockedSecondIndex }];
  }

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
