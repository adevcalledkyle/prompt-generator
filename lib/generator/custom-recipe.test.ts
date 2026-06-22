import { describe, expect, it } from 'vitest';
import { Industry } from '../types';
import { availableCustomFields, buildCustomSegments } from './custom-recipe';
import { CONSONANT_SOUND_EXCEPTIONS, type RandomFn } from './random';
import { segmentsToText } from './segments';

const ALL_INDUSTRIES = Object.values(Industry);

/** Deterministic, repeatable stand-in for Math.random — same seed always yields the same sequence */
function seededRand(seed: number): RandomFn {
  let value = seed;
  return () => {
    value = (value * 9301 + 49297) % 233280;
    return value / 233280;
  };
}

function shuffled<T>(items: readonly T[]): readonly T[] {
  return [...items].reverse();
}

const exceptionPattern = CONSONANT_SOUND_EXCEPTIONS.join('|');
const VOWEL_INITIAL_NOUN_WITH_WRONG_ARTICLE = new RegExp(`\\ba\\s+(?!(?:${exceptionPattern})\\b)[aeiouAEIOU]`, 'i');
const CONSONANT_INITIAL_NOUN_WITH_WRONG_ARTICLE = /\ban\s+[^aeiouAEIOU\s]/;

describe('buildCustomSegments — grammar', () => {
  for (const industry of ALL_INDUSTRIES) {
    const allKeys = availableCustomFields(industry).map((field) => field.key);

    it(`produces a well-formed sentence for ${industry} with every field selected`, () => {
      const output = segmentsToText(buildCustomSegments(industry, allKeys, seededRand(1)).segments);
      expect(output.endsWith('.')).toBe(true);
      expect(output).not.toMatch(VOWEL_INITIAL_NOUN_WITH_WRONG_ARTICLE);
      expect(output).not.toMatch(CONSONANT_INITIAL_NOUN_WITH_WRONG_ARTICLE);
    });

    it(`produces a well-formed sentence for ${industry} with only the anchor field selected`, () => {
      const anchorKey = availableCustomFields(industry).find((field) => field.isAnchor)?.key;
      expect(anchorKey).toBeDefined();
      const output = segmentsToText(buildCustomSegments(industry, [anchorKey as string], seededRand(2)).segments);
      expect(output.endsWith('.')).toBe(true);
      expect(output).not.toMatch(VOWEL_INITIAL_NOUN_WITH_WRONG_ARTICLE);
      expect(output).not.toMatch(CONSONANT_INITIAL_NOUN_WITH_WRONG_ARTICLE);
    });

    it(`falls back to a generic anchor for ${industry} when the anchor field is omitted`, () => {
      const modifierKeys = availableCustomFields(industry)
        .filter((field) => !field.isAnchor)
        .map((field) => field.key);
      if (modifierKeys.length === 0) {
        return;
      }
      const output = segmentsToText(buildCustomSegments(industry, modifierKeys, seededRand(3)).segments);
      expect(output.startsWith('Design a design') || output.startsWith('Create a design') || output.startsWith('Animate a design')).toBe(
        true
      );
      expect(output.endsWith('.')).toBe(true);
      expect(output).not.toMatch(VOWEL_INITIAL_NOUN_WITH_WRONG_ARTICLE);
      expect(output).not.toMatch(CONSONANT_INITIAL_NOUN_WITH_WRONG_ARTICLE);
    });
  }
});

describe('buildCustomSegments — order independence', () => {
  for (const industry of ALL_INDUSTRIES) {
    it(`assembles identical output for ${industry} regardless of selection order`, () => {
      const keys = availableCustomFields(industry).map((field) => field.key);
      const forward = segmentsToText(buildCustomSegments(industry, keys, seededRand(7)).segments);
      const reversed = segmentsToText(buildCustomSegments(industry, shuffled(keys), seededRand(7)).segments);
      expect(reversed).toBe(forward);
    });
  }
});

describe('availableCustomFields', () => {
  it('exposes exactly one anchor field per industry', () => {
    for (const industry of ALL_INDUSTRIES) {
      const anchors = availableCustomFields(industry).filter((field) => field.isAnchor);
      expect(anchors.length).toBe(1);
    }
  });
});
