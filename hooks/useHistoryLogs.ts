'use client';

import { useCallback, useSyncExternalStore } from 'react';
import {
  createHistoryLogStore,
  getBrowserLocalStorage,
  HISTORY_LOGS_STORAGE_KEY,
  type HistoryLog,
} from '@/lib/storage/history-logs';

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

const EMPTY_HISTORY_LOGS: readonly HistoryLog[] = [];

// Mirrors useSavedPrompts — useSyncExternalStore needs a referentially stable
// snapshot when the underlying data hasn't changed, so cache by the raw
// string and only re-parse when it differs.
let cachedRaw: string | null = null;
let cachedSnapshot: readonly HistoryLog[] = EMPTY_HISTORY_LOGS;

function getSnapshot(): readonly HistoryLog[] {
  const storage = getBrowserLocalStorage();
  if (!storage) {
    return EMPTY_HISTORY_LOGS;
  }
  const raw = storage.getItem(HISTORY_LOGS_STORAGE_KEY);
  if (raw === cachedRaw) {
    return cachedSnapshot;
  }
  cachedRaw = raw;
  cachedSnapshot = createHistoryLogStore(storage).getAll();
  return cachedSnapshot;
}

function getServerSnapshot(): readonly HistoryLog[] {
  return EMPTY_HISTORY_LOGS;
}

export function useHistoryLogs() {
  const historyLogs = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const addLog = useCallback((log: HistoryLog) => {
    const storage = getBrowserLocalStorage();
    if (!storage) {
      return;
    }
    createHistoryLogStore(storage).add(log);
    notifyListeners();
  }, []);

  return { historyLogs, addLog };
}
