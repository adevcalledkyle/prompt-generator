import type { HistoryLog } from '../storage/history-logs';
import { groupByDate } from '../shared/group-by-date';

export interface HistoryLogGroup {
  readonly key: string;
  readonly heading: string;
  readonly logs: readonly HistoryLog[];
}

/** Sorts logs newest-first, then buckets consecutive same-day logs under one heading */
export function groupLogsByDate(logs: readonly HistoryLog[]): readonly HistoryLogGroup[] {
  return groupByDate(logs, (log) => log.datetime).map((group) => ({
    key: group.key,
    heading: group.heading,
    logs: group.items,
  }));
}
