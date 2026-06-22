import { describe, expect, it } from 'vitest';
import { Industry } from '../types';
import { availableCustomFields, buildCustomSegments } from '../generator/custom-recipe';
import { createSavedFormulaStore, SAVED_FORMULAS_STORAGE_KEY, type StorageLike, type SavedFormula } from './saved-formulas';

function createMemoryStorage(): StorageLike {
  const data = new Map<string, string>();
  return {
    getItem: (key) => (data.has(key) ? (data.get(key) as string) : null),
    setItem: (key, value) => {
      data.set(key, value);
    },
  };
}

describe('saved formula storage — saving', () => {
  it('creates a new record with industry, field keys, and a generated createdAt', () => {
    const storage = createMemoryStorage();
    const store = createSavedFormulaStore(storage);

    const saved = store.save({ id: 'formula-1', industry: Industry.Conceptual, fieldKeys: ['archetype', 'hairTrait'] });

    expect(saved).toHaveLength(1);
    expect(saved[0]).toMatchObject({
      id: 'formula-1',
      industry: Industry.Conceptual,
      fieldKeys: ['archetype', 'hairTrait'],
    });
    expect(Number.isNaN(Date.parse(saved[0].createdAt))).toBe(false);
  });

  it('persists under the storage key, not just in memory', () => {
    const storage = createMemoryStorage();
    const store = createSavedFormulaStore(storage);

    store.save({ id: 'formula-1', industry: Industry.Conceptual, fieldKeys: ['archetype', 'hairTrait'] });

    const raw = storage.getItem(SAVED_FORMULAS_STORAGE_KEY);
    expect(raw).not.toBeNull();
    const persisted = JSON.parse(raw as string) as readonly SavedFormula[];
    expect(persisted).toHaveLength(1);
  });

  it('keeps independently saved formulas separate from one another', () => {
    const storage = createMemoryStorage();
    const store = createSavedFormulaStore(storage);

    store.save({ id: 'formula-1', industry: Industry.Conceptual, fieldKeys: ['archetype'] });
    const afterSecond = store.save({ id: 'formula-2', industry: Industry.Branding, fieldKeys: ['deliverable', 'colour'] });

    expect(afterSecond.map((formula) => formula.id).sort()).toEqual(['formula-1', 'formula-2']);
  });

  it('generating output three times consecutively without saving does not persist anything, and saving once afterwards persists exactly one formula', () => {
    const storage = createMemoryStorage();
    const store = createSavedFormulaStore(storage);
    const fieldKeys = ['archetype', 'hairTrait'];

    for (let i = 0; i < 3; i += 1) {
      buildCustomSegments(Industry.Conceptual, fieldKeys, Math.random);
    }
    expect(store.getAll()).toHaveLength(0);

    const saved = store.save({ id: 'formula-1', industry: Industry.Conceptual, fieldKeys });

    expect(saved).toHaveLength(1);
    expect(saved[0].fieldKeys).toEqual(fieldKeys);
  });
});

describe('saved formula storage — editing and resaving', () => {
  it('overwrites field keys in place when saved again with the same id, keeping the original createdAt', () => {
    const storage = createMemoryStorage();
    const store = createSavedFormulaStore(storage);

    const first = store.save({ id: 'formula-1', industry: Industry.Conceptual, fieldKeys: ['archetype'] });
    const originalCreatedAt = first[0].createdAt;

    const resaved = store.save({
      id: 'formula-1',
      industry: Industry.Conceptual,
      fieldKeys: ['archetype', 'hairTrait', 'buildTrait'],
    });

    expect(resaved).toHaveLength(1);
    expect(resaved[0].fieldKeys).toEqual(['archetype', 'hairTrait', 'buildTrait']);
    expect(resaved[0].createdAt).toBe(originalCreatedAt);
  });
});

describe('saved formula storage — deleting', () => {
  it('removes only the targeted formula, leaving others intact', () => {
    const storage = createMemoryStorage();
    const store = createSavedFormulaStore(storage);

    store.save({ id: 'formula-1', industry: Industry.Conceptual, fieldKeys: ['archetype'] });
    store.save({ id: 'formula-2', industry: Industry.Branding, fieldKeys: ['deliverable', 'colour'] });

    const afterRemoval = store.remove('formula-1');

    expect(afterRemoval.map((formula) => formula.id)).toEqual(['formula-2']);
  });

  it('a removed formula can be reloaded by re-saving its field keys under a fresh id', () => {
    const storage = createMemoryStorage();
    const store = createSavedFormulaStore(storage);
    const fieldKeys = availableCustomFields(Industry.Branding)
      .slice(0, 2)
      .map((field) => field.key);

    store.save({ id: 'formula-1', industry: Industry.Branding, fieldKeys });
    store.remove('formula-1');
    expect(store.getAll()).toHaveLength(0);

    const reloaded = store.save({ id: 'formula-2', industry: Industry.Branding, fieldKeys });
    expect(reloaded[0].fieldKeys).toEqual(fieldKeys);
  });
});
