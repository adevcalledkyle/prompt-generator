import type { Industry } from '../types';
import type { GeneratedPromptResult, GeneratorMode } from '../generator';

export const SAVED_PROMPTS_STORAGE_KEY = 'prompt-generator:saved-prompts';

export interface SavedPrompt {
  readonly id: string;
  readonly industry: Industry;
  readonly mode: GeneratorMode;
  readonly prompt: string;
  /** ISO 8601 datetime the prompt was originally generated */
  readonly createdAt: string;
  /** true when produced via the Generate button (vs. a future manual entry path) */
  readonly wasGenerated: boolean;
}

/** Minimal slice of the Storage interface the store needs — keeps it testable without a browser */
export interface StorageLike {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
}

export function toSavedPrompt(result: GeneratedPromptResult): SavedPrompt {
  return {
    id: result.id,
    industry: result.industry,
    mode: result.mode,
    prompt: result.output,
    createdAt: new Date().toISOString(),
    wasGenerated: true,
  };
}

function readAll(storage: StorageLike): readonly SavedPrompt[] {
  const raw = storage.getItem(SAVED_PROMPTS_STORAGE_KEY);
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

function writeAll(storage: StorageLike, prompts: readonly SavedPrompt[]): void {
  storage.setItem(SAVED_PROMPTS_STORAGE_KEY, JSON.stringify(prompts));
}

export interface SavedPromptStore {
  getAll(): readonly SavedPrompt[];
  isSaved(id: string): boolean;
  /** Adds the prompt if it isn't stored yet, removes it if it already is. Returns the resulting list. */
  toggle(prompt: SavedPrompt): readonly SavedPrompt[];
}

export function createSavedPromptStore(storage: StorageLike): SavedPromptStore {
  return {
    getAll: () => readAll(storage),
    isSaved: (id) => readAll(storage).some((saved) => saved.id === id),
    toggle: (prompt) => {
      const current = readAll(storage);
      const alreadySaved = current.some((saved) => saved.id === prompt.id);
      const next = alreadySaved
        ? current.filter((saved) => saved.id !== prompt.id)
        : [...current, prompt];
      writeAll(storage, next);
      return next;
    },
  };
}

export function getBrowserLocalStorage(): StorageLike | null {
  if (typeof window === 'undefined') {
    return null;
  }
  return window.localStorage;
}
