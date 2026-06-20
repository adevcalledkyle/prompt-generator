import { describe, expect, it } from 'vitest';
import { Industry } from '../types';
import { createHistoryLogStore, HISTORY_LOGS_STORAGE_KEY, type HistoryLog, type StorageLike } from './history-logs';

function createMemoryStorage(): StorageLike {
  const data = new Map<string, string>();
  return {
    getItem: (key) => (data.has(key) ? (data.get(key) as string) : null),
    setItem: (key, value) => {
      data.set(key, value);
    },
  };
}

function fakeLog(overrides: Partial<HistoryLog> = {}): HistoryLog {
  return {
    id: 'log-1',
    industry: Industry.Branding,
    prompt: 'Design a logo for a bakery.',
    durationSeconds: 900,
    datetime: '2026-06-21T10:00:00.000Z',
    ...overrides,
  };
}

describe('history log storage', () => {
  it('captures industry, prompt, duration, and datetime when a log is added', () => {
    const storage = createMemoryStorage();
    const store = createHistoryLogStore(storage);

    const logs = store.add(fakeLog());

    expect(logs).toHaveLength(1);
    expect(logs[0]).toMatchObject({
      id: 'log-1',
      industry: Industry.Branding,
      prompt: 'Design a logo for a bakery.',
      durationSeconds: 900,
      datetime: '2026-06-21T10:00:00.000Z',
    });
  });

  it('persists the exact structure under the storage key, not just in memory', () => {
    const storage = createMemoryStorage();
    const store = createHistoryLogStore(storage);

    store.add(fakeLog());

    const raw = storage.getItem(HISTORY_LOGS_STORAGE_KEY);
    expect(raw).not.toBeNull();
    const persisted = JSON.parse(raw as string) as readonly HistoryLog[];
    expect(persisted).toHaveLength(1);
    expect(persisted[0]).toMatchObject({ id: 'log-1' });
  });

  it('appends rather than overwriting previously logged sessions', () => {
    const storage = createMemoryStorage();
    const store = createHistoryLogStore(storage);

    store.add(fakeLog({ id: 'log-1' }));
    const afterSecond = store.add(fakeLog({ id: 'log-2', industry: Industry.Motion }));

    expect(afterSecond.map((entry) => entry.id).sort()).toEqual(['log-1', 'log-2']);
  });
});
