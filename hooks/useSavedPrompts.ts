'use client';

import { useCallback, useSyncExternalStore } from 'react';
import type { GeneratedPromptResult } from '@/lib/generator';
import {
  createSavedPromptStore,
  getBrowserLocalStorage,
  toSavedPrompt,
  SAVED_PROMPTS_STORAGE_KEY,
  type SavedPrompt,
} from '@/lib/storage/saved-prompts';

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

const EMPTY_SAVED_PROMPTS: readonly SavedPrompt[] = [];

// useSyncExternalStore requires a referentially stable snapshot when the
// underlying data hasn't changed, but reading localStorage always parses a
// fresh array — so cache by the raw string and only re-parse when it differs.
let cachedRaw: string | null = null;
let cachedSnapshot: readonly SavedPrompt[] = EMPTY_SAVED_PROMPTS;

function getSnapshot(): readonly SavedPrompt[] {
  const storage = getBrowserLocalStorage();
  if (!storage) {
    return EMPTY_SAVED_PROMPTS;
  }
  const raw = storage.getItem(SAVED_PROMPTS_STORAGE_KEY);
  if (raw === cachedRaw) {
    return cachedSnapshot;
  }
  cachedRaw = raw;
  cachedSnapshot = createSavedPromptStore(storage).getAll();
  return cachedSnapshot;
}

function getServerSnapshot(): readonly SavedPrompt[] {
  return EMPTY_SAVED_PROMPTS;
}

export function useSavedPrompts() {
  const savedPrompts = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const toggleSaved = useCallback((result: GeneratedPromptResult) => {
    const storage = getBrowserLocalStorage();
    if (!storage) {
      return;
    }
    createSavedPromptStore(storage).toggle(toSavedPrompt(result));
    notifyListeners();
  }, []);

  const removeSaved = useCallback((id: string) => {
    const storage = getBrowserLocalStorage();
    if (!storage) {
      return;
    }
    const store = createSavedPromptStore(storage);
    const target = store.getAll().find((saved) => saved.id === id);
    if (!target) {
      return;
    }
    store.toggle(target);
    notifyListeners();
  }, []);

  const isSaved = useCallback(
    (id: string) => savedPrompts.some((saved) => saved.id === id),
    [savedPrompts]
  );

  return { savedPrompts, isSaved, toggleSaved, removeSaved };
}
