import { dateGroupKey, formatDateHeading } from '../history/format';

export interface DateGroup<T> {
  readonly key: string;
  readonly heading: string;
  readonly items: readonly T[];
}

/** Sorts items newest-first by their ISO datetime, then buckets consecutive same-day items under one heading */
export function groupByDate<T>(items: readonly T[], getDatetime: (item: T) => string): readonly DateGroup<T>[] {
  const sorted = [...items].sort((a, b) => getDatetime(b).localeCompare(getDatetime(a)));

  const itemsByKey = new Map<string, T[]>();
  for (const item of sorted) {
    const key = dateGroupKey(getDatetime(item));
    const existing = itemsByKey.get(key);
    if (existing) {
      existing.push(item);
    } else {
      itemsByKey.set(key, [item]);
    }
  }

  return Array.from(itemsByKey.entries()).map(([key, groupItems]) => ({
    key,
    heading: formatDateHeading(getDatetime(groupItems[0])),
    items: groupItems,
  }));
}
