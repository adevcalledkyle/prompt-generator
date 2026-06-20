import type { HistoryLog } from '../storage/history-logs';
import { dateGroupKey, formatDateHeading } from './format';

export interface HistoryLogGroup {
  readonly key: string;
  readonly heading: string;
  readonly logs: readonly HistoryLog[];
}

/** Sorts logs newest-first, then buckets consecutive same-day logs under one heading */
export function groupLogsByDate(logs: readonly HistoryLog[]): readonly HistoryLogGroup[] {
  const sorted = [...logs].sort((a, b) => b.datetime.localeCompare(a.datetime));

  const logsByKey = new Map<string, HistoryLog[]>();
  for (const log of sorted) {
    const key = dateGroupKey(log.datetime);
    const existing = logsByKey.get(key);
    if (existing) {
      existing.push(log);
    } else {
      logsByKey.set(key, [log]);
    }
  }

  return Array.from(logsByKey.entries()).map(([key, groupLogs]) => ({
    key,
    heading: formatDateHeading(groupLogs[0].datetime),
    logs: groupLogs,
  }));
}
