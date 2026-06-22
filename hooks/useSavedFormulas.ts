'use client';

import { useCallback, useSyncExternalStore } from 'react';
import type { Industry } from '@/lib/types';
import {
  createSavedFormulaStore,
  getBrowserLocalStorage,
  SAVED_FORMULAS_STORAGE_KEY,
  type SavedFormula,
} from '@/lib/storage/saved-formulas';

const listeners = new Set<() => void>();

function notifyListeners(): void {
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  if (typeof window !== 'undefined') {
    window.addEventListener('storage', listener);
  }
  return () => {
    listeners.delete(listener);
    if (typeof window !== 'undefined') {
      window.removeEventListener('storage', listener);
    }
  };
}

const EMPTY_SAVED_FORMULAS: readonly SavedFormula[] = [];

let cachedRaw: string | null = null;
let cachedSnapshot: readonly SavedFormula[] = EMPTY_SAVED_FORMULAS;

function getSnapshot(): readonly SavedFormula[] {
  const storage = getBrowserLocalStorage();
  if (!storage) {
    return EMPTY_SAVED_FORMULAS;
  }
  const raw = storage.getItem(SAVED_FORMULAS_STORAGE_KEY);
  if (raw === cachedRaw) {
    return cachedSnapshot;
  }
  cachedRaw = raw;
  cachedSnapshot = createSavedFormulaStore(storage).getAll();
  return cachedSnapshot;
}

function getServerSnapshot(): readonly SavedFormula[] {
  return EMPTY_SAVED_FORMULAS;
}

export function useSavedFormulas() {
  const savedFormulas = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  /** Creates a new formula, or — when `existingId` is passed — overwrites that formula's field keys (edit + resave) */
  const saveFormula = useCallback(
    (industry: Industry, fieldKeys: readonly string[], existingId?: string | null) => {
      const storage = getBrowserLocalStorage();
      if (!storage) {
        return;
      }
      const id = existingId ?? crypto.randomUUID();
      createSavedFormulaStore(storage).save({ id, industry, fieldKeys });
      notifyListeners();
      return id;
    },
    []
  );

  const removeFormula = useCallback((id: string) => {
    const storage = getBrowserLocalStorage();
    if (!storage) {
      return;
    }
    createSavedFormulaStore(storage).remove(id);
    notifyListeners();
  }, []);

  return { savedFormulas, saveFormula, removeFormula };
}
