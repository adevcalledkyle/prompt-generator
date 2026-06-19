import { describe, expect, it } from 'vitest';
import { Industry } from '../types';
import { generatePrompt, GenerationHistory, lockableFieldKeysByMode } from './index';
import { resolveDistinctPair, resolveField } from './random';
import type { FieldLocks, GeneratedPromptResult, LocksByIndustry, PromptSegment } from './types';

function generateOk(...args: Parameters<typeof generatePrompt>): GeneratedPromptResult {
  const outcome = generatePrompt(...args);
  if (outcome.status !== 'ok') {
    throw new Error(`expected an "ok" outcome but generation was blocked: ${outcome.message}`);
  }
  return outcome.result;
}

function fieldIndexMap(segments: readonly PromptSegment[]): Record<string, number> {
  const map: Record<string, number> = {};
  for (const segment of segments) {
    if (segment.type === 'field') {
      map[segment.key] = segment.index;
    }
  }
  return map;
}

describe('resolveField — locking a single field', () => {
  const items = ['logo', 'brandmark', 'wordmark'];

  it('reuses the locked index instead of consulting rand', () => {
    const rand = () => {
      throw new Error('rand should not be called when the field is locked');
    };
    const locks: FieldLocks = { deliverable: 1 };

    const result = resolveField('deliverable', items, rand, locks);

    expect(result).toEqual({ item: 'brandmark', index: 1 });
  });

  it('falls back to a fresh random pick when unlocked', () => {
    const result = resolveField('deliverable', items, () => 0, {});
    expect(result).toEqual({ item: 'logo', index: 0 });
  });

  it('ignores an out-of-range locked index and falls back to picking', () => {
    const result = resolveField('deliverable', items, () => 0, { deliverable: 99 });
    expect(result).toEqual({ item: 'logo', index: 0 });
  });
});

describe('resolveDistinctPair — locking either half of a pair', () => {
  const animals = ['cat', 'dog', 'fox', 'rabbit'];

  it('keeps both items distinct when neither is locked', () => {
    const [first, second] = resolveDistinctPair(['animal', 'target'], animals, () => 0.9, {});
    expect(first.index).not.toBe(second.index);
  });

  it('locks the first item and still resolves a distinct second item', () => {
    const [first, second] = resolveDistinctPair(['animal', 'target'], animals, () => 0, { animal: 2 });
    expect(first).toEqual({ item: 'fox', index: 2 });
    expect(second.index).not.toBe(2);
  });

  it('honours both locks even if a caller locks them to the same index', () => {
    const [first, second] = resolveDistinctPair(['animal', 'target'], animals, () => 0, {
      animal: 1,
      target: 1,
    });
    expect(first.index).toBe(1);
    expect(second.index).toBe(1);
  });
});

describe('generatePrompt — locking fields end-to-end', () => {
  it('keeps a locked field fixed across regenerations while unlocked fields still change', () => {
    const history = new GenerationHistory();
    const first = generateOk(Industry.Branding, 'advanced', history, Math.random);

    const lockedKey = 'deliverable';
    const lockedIndex = fieldIndexMap(first.segments)[lockedKey];
    const locksByIndustry: LocksByIndustry = { [Industry.Branding]: { [lockedKey]: lockedIndex } };

    const deliverableTexts = new Set<string>();
    const businessTypeTexts = new Set<string>();

    for (let i = 0; i < 20; i += 1) {
      const result = generateOk(Industry.Branding, 'advanced', history, Math.random, locksByIndustry);
      const fields = fieldIndexMap(result.segments);

      expect(fields[lockedKey]).toBe(lockedIndex);

      const deliverableSegment = result.segments.find(
        (segment): segment is Extract<PromptSegment, { type: 'field' }> =>
          segment.type === 'field' && segment.key === lockedKey
      );
      if (deliverableSegment) {
        deliverableTexts.add(deliverableSegment.text);
      }

      const businessTypeSegment = result.segments.find(
        (segment): segment is Extract<PromptSegment, { type: 'field' }> =>
          segment.type === 'field' && segment.key === 'businessType'
      );
      if (businessTypeSegment) {
        businessTypeTexts.add(businessTypeSegment.text);
      }
    }

    expect(deliverableTexts.size).toBe(1);
    expect(businessTypeTexts.size).toBeGreaterThan(1);
  });

  it('toggling a lock off lets the field vary again', () => {
    const history = new GenerationHistory();
    const first = generateOk(Industry.Motion, 'basic', history, Math.random);
    const lockedIndex = fieldIndexMap(first.segments).country;

    const locked: LocksByIndustry = { [Industry.Motion]: { country: lockedIndex } };
    for (let i = 0; i < 5; i += 1) {
      const result = generateOk(Industry.Motion, 'basic', history, Math.random, locked);
      expect(fieldIndexMap(result.segments).country).toBe(lockedIndex);
    }

    // toggle the lock off — country is no longer present in the locks map
    const unlocked: LocksByIndustry = { [Industry.Motion]: {} };
    const countryIndexesSeenAfterUnlock = new Set<number>();
    for (let i = 0; i < 30; i += 1) {
      const result = generateOk(Industry.Motion, 'basic', history, Math.random, unlocked);
      countryIndexesSeenAfterUnlock.add(fieldIndexMap(result.segments).country);
    }

    expect(countryIndexesSeenAfterUnlock.size).toBeGreaterThan(1);
  });

  it('blocks generation and returns a guidance message when every field for the mode is locked', () => {
    const history = new GenerationHistory();
    const first = generateOk(Industry.Conceptual, 'basic', history, Math.random);
    const fullLocks: FieldLocks = fieldIndexMap(first.segments);

    // sanity check: every key the basic recipe can lock is covered
    expect(Object.keys(fullLocks).sort()).toEqual([...lockableFieldKeysByMode[Industry.Conceptual].basic].sort());

    const outcome = generatePrompt(Industry.Conceptual, 'basic', history, Math.random, {
      [Industry.Conceptual]: fullLocks,
    });

    expect(outcome.status).toBe('blocked');
    if (outcome.status === 'blocked') {
      expect(outcome.industry).toBe(Industry.Conceptual);
      expect(outcome.message).toMatch(/unlock/i);
    }
  });

  it('unlocking a single field out of a full lock set is enough to generate again', () => {
    const history = new GenerationHistory();
    const first = generateOk(Industry.Conceptual, 'basic', history, Math.random);
    const fullLocks = fieldIndexMap(first.segments);

    const [firstKey] = lockableFieldKeysByMode[Industry.Conceptual].basic;
    const partialLocks = { ...fullLocks };
    delete partialLocks[firstKey];

    const outcome = generatePrompt(Industry.Conceptual, 'basic', history, Math.random, {
      [Industry.Conceptual]: partialLocks,
    });

    expect(outcome.status).toBe('ok');
  });

  it('locking only advanced-only fields does not block basic generation', () => {
    const history = new GenerationHistory();
    const first = generateOk(Industry.Branding, 'advanced', history, Math.random);
    const allFields = fieldIndexMap(first.segments);

    const advancedOnlyKeys = lockableFieldKeysByMode[Industry.Branding].advanced.filter(
      (key) => !lockableFieldKeysByMode[Industry.Branding].basic.includes(key)
    );
    const advancedOnlyLocks: FieldLocks = Object.fromEntries(
      advancedOnlyKeys.map((key) => [key, allFields[key]])
    );

    const outcome = generatePrompt(Industry.Branding, 'basic', history, Math.random, {
      [Industry.Branding]: advancedOnlyLocks,
    });

    expect(outcome.status).toBe('ok');
  });
});
