import { describe, expect, it } from 'vitest';
import { Industry } from '../types';
import { animationColourTraits, animationDimensions, animationSubjects } from '../seed-data';
import { generatePrompt, GenerationHistory, deliverableLabelsByIndustry } from './index';
import { CONSONANT_SOUND_EXCEPTIONS } from './random';
import type { GeneratedPromptResult } from './types';

const ALL_INDUSTRIES = Object.values(Industry);

/** Unwraps an "ok" outcome for tests that don't exercise the full-lock blocking path */
function generateOk(...args: Parameters<typeof generatePrompt>): GeneratedPromptResult {
  const outcome = generatePrompt(...args);
  if (outcome.status !== 'ok') {
    throw new Error(`expected an "ok" outcome but generation was blocked: ${outcome.message}`);
  }
  return outcome.result;
}

function deliverableBelongsToIndustry(industry: Industry, deliverable: string): boolean {
  if (industry === Industry.Animation) {
    // Animation deliverables are composed as "{dimension} {colourTrait} {animal}"
    const [dimension, colourTrait, ...animalParts] = deliverable.split(' ');
    const animal = animalParts.join(' ');
    return (
      animationDimensions.some((option) => option.label === dimension) &&
      animationColourTraits.some((option) => option.label === colourTrait) &&
      animationSubjects.some((option) => option.label === animal)
    );
  }
  return deliverableLabelsByIndustry[industry].includes(deliverable);
}

describe('generatePrompt — selector + generation', () => {
  for (const industry of ALL_INDUSTRIES) {
    it(`generates a deliverable from ${industry}'s own group when ${industry} is selected`, () => {
      const history = new GenerationHistory();
      for (let i = 0; i < 10; i += 1) {
        const result = generateOk(industry, 'basic', history, Math.random);
        expect(result.industry).toBe(industry);
        expect(deliverableBelongsToIndustry(industry, result.deliverable)).toBe(true);
      }
    });
  }
});

describe('generatePrompt — unselected ("all") sequence', () => {
  it('surfaces more than one industry across repeated generations', () => {
    const history = new GenerationHistory();
    const seenIndustries = new Set<Industry>();

    for (let i = 0; i < 60; i += 1) {
      const result = generateOk('all', 'basic', history, Math.random);
      seenIndustries.add(result.industry);
    }

    expect(seenIndustries.size).toBeGreaterThan(1);
  });

  it('always pairs the reported industry with a deliverable from that same industry', () => {
    const history = new GenerationHistory();

    for (let i = 0; i < 60; i += 1) {
      const result = generateOk('all', 'basic', history, Math.random);
      expect(deliverableBelongsToIndustry(result.industry, result.deliverable)).toBe(true);
    }
  });
});

describe('generatePrompt — basic vs advanced field quantity', () => {
  for (const industry of ALL_INDUSTRIES) {
    it(`advanced output for ${industry} contains more detail than basic output`, () => {
      const history = new GenerationHistory();
      for (let i = 0; i < 5; i += 1) {
        const basicResult = generateOk(industry, 'basic', history, Math.random);
        const advancedResult = generateOk(industry, 'advanced', history, Math.random);

        const basicWordCount = basicResult.output.trim().split(/\s+/).length;
        const advancedWordCount = advancedResult.output.trim().split(/\s+/).length;

        expect(advancedWordCount).toBeGreaterThan(basicWordCount);
      }
    });
  }
});

describe('generatePrompt — advanced output obeys English grammar', () => {
  // "a university", "a unicorn" etc. are correct despite the leading vowel letter —
  // exclude them so the check only flags genuine "a apple"-style mistakes.
  const exceptionPattern = CONSONANT_SOUND_EXCEPTIONS.join('|');
  const VOWEL_INITIAL_NOUN_WITH_WRONG_ARTICLE = new RegExp(`\\ba\\s+(?!(?:${exceptionPattern})\\b)[aeiouAEIOU]`, 'i');
  const CONSONANT_INITIAL_NOUN_WITH_WRONG_ARTICLE = /\ban\s+[^aeiouAEIOU\s]/;

  for (const industry of ALL_INDUSTRIES) {
    it(`uses "a"/"an" correctly in ${industry} advanced output`, () => {
      const history = new GenerationHistory();
      for (let i = 0; i < 15; i += 1) {
        const result = generateOk(industry, 'advanced', history, Math.random);
        expect(result.output).not.toMatch(VOWEL_INITIAL_NOUN_WITH_WRONG_ARTICLE);
        expect(result.output).not.toMatch(CONSONANT_INITIAL_NOUN_WITH_WRONG_ARTICLE);
      }
    });
  }

  it('rewords the article for Motion when the deliverable starts with a vowel sound ("an explainer")', () => {
    const history = new GenerationHistory();
    let sawExplainer = false;
    for (let i = 0; i < 30; i += 1) {
      const result = generateOk(Industry.Motion, 'advanced', history, Math.random);
      if (result.deliverable === 'explainer') {
        sawExplainer = true;
        expect(result.output.startsWith('Animate an explainer')).toBe(true);
        expect(result.output).not.toContain('a explainer');
      }
    }
    expect(sawExplainer).toBe(true);
  });

  it('rewords the article for Graphic motif clauses ("an image" not "a image")', () => {
    const history = new GenerationHistory();
    for (let i = 0; i < 30; i += 1) {
      const result = generateOk(Industry.Graphic, 'advanced', history, Math.random);
      expect(result.output).not.toContain('a image');
    }
  });
});

describe('GenerationHistory', () => {
  it('marks a recorded combo as seen', () => {
    const history = new GenerationHistory();
    history.record(Industry.Branding, 'combo-1');
    expect(history.hasSeen(Industry.Branding, 'combo-1')).toBe(true);
    expect(history.hasSeen(Industry.Branding, 'combo-2')).toBe(false);
  });

  it('reports exhaustion once every combo in a small space has been seen', () => {
    const history = new GenerationHistory();
    expect(history.isExhausted(Industry.Conceptual, 2)).toBe(false);
    history.record(Industry.Conceptual, 'combo-a');
    expect(history.isExhausted(Industry.Conceptual, 2)).toBe(false);
    history.record(Industry.Conceptual, 'combo-b');
    expect(history.isExhausted(Industry.Conceptual, 2)).toBe(true);
  });

  it('resets cleanly so combos can be reused once a space is exhausted', () => {
    const history = new GenerationHistory();
    history.record(Industry.Illustration, 'combo-a');
    history.reset(Industry.Illustration);
    expect(history.hasSeen(Industry.Illustration, 'combo-a')).toBe(false);
  });

  it('caps tracked history at 100 entries, evicting the oldest first (sliding 100-generation window)', () => {
    const history = new GenerationHistory();
    for (let i = 0; i < 101; i += 1) {
      history.record(Industry.UI, `combo-${i}`);
    }
    expect(history.size(Industry.UI)).toBe(100);
    expect(history.hasSeen(Industry.UI, 'combo-0')).toBe(false);
    expect(history.hasSeen(Industry.UI, 'combo-100')).toBe(true);
  });
});
