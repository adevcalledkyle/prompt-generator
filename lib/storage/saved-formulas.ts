import type { Industry } from '../types';
import type { StorageLike } from './saved-prompts';

export const SAVED_FORMULAS_STORAGE_KEY = 'prompt-generator:saved-formulas';

export interface SavedFormula {
  readonly id: string;
  readonly industry: Industry;
  /** Field keys in the order the user selected them when the formula was (re)saved */
  readonly fieldKeys: readonly string[];
  /** ISO 8601 datetime the formula was first saved — preserved across edits/resaves */
  readonly createdAt: string;
}

export interface SaveFormulaInput {
  readonly id: string;
  readonly industry: Industry;
  readonly fieldKeys: readonly string[];
}

function readAll(storage: StorageLike): readonly SavedFormula[] {
  const raw = storage.getItem(SAVED_FORMULAS_STORAGE_KEY);
  if (!raw) {
    return [];
  }
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeAll(storage: StorageLike, formulas: readonly SavedFormula[]): void {
  storage.setItem(SAVED_FORMULAS_STORAGE_KEY, JSON.stringify(formulas));
}

export interface SavedFormulaStore {
  getAll(): readonly SavedFormula[];
  /** Creates a new formula, or — when `id` matches an existing one — overwrites its fieldKeys/industry in place (edit + resave) */
  save(input: SaveFormulaInput): readonly SavedFormula[];
  remove(id: string): readonly SavedFormula[];
}

export function createSavedFormulaStore(storage: StorageLike): SavedFormulaStore {
  return {
    getAll: () => readAll(storage),
    save: ({ id, industry, fieldKeys }) => {
      const current = readAll(storage);
      const existing = current.find((formula) => formula.id === id);
      const record: SavedFormula = {
        id,
        industry,
        fieldKeys,
        createdAt: existing ? existing.createdAt : new Date().toISOString(),
      };
      const next = existing
        ? current.map((formula) => (formula.id === id ? record : formula))
        : [...current, record];
      writeAll(storage, next);
      return next;
    },
    remove: (id) => {
      const next = readAll(storage).filter((formula) => formula.id !== id);
      writeAll(storage, next);
      return next;
    },
  };
}

export { getBrowserLocalStorage, type StorageLike } from './saved-prompts';
