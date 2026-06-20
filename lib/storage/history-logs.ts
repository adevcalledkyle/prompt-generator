import type { Industry } from '../types';

export const HISTORY_LOGS_STORAGE_KEY = 'prompt-generator:history-logs';

export interface HistoryLog {
  readonly id: string;
  readonly industry: Industry;
  readonly prompt: string;
  readonly durationSeconds: number;
  /** ISO 8601 datetime the timed session was started */
  readonly datetime: string;
}

/** Minimal slice of the Storage interface the store needs — keeps it testable without a browser */
export interface StorageLike {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
}

function readAll(storage: StorageLike): readonly HistoryLog[] {
  const raw = storage.getItem(HISTORY_LOGS_STORAGE_KEY);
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

function writeAll(storage: StorageLike, logs: readonly HistoryLog[]): void {
  storage.setItem(HISTORY_LOGS_STORAGE_KEY, JSON.stringify(logs));
}

export interface HistoryLogStore {
  getAll(): readonly HistoryLog[];
  add(log: HistoryLog): readonly HistoryLog[];
}

export function createHistoryLogStore(storage: StorageLike): HistoryLogStore {
  return {
    getAll: () => readAll(storage),
    add: (log) => {
      const next = [...readAll(storage), log];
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
