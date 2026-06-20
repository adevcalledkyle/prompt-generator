'use client';

import { industryLabel } from '@/lib/seed-data';
import { useHistoryLogs } from '@/hooks/useHistoryLogs';
import { formatDurationLabel } from '@/lib/history/format';
import { groupLogsByDate } from '@/lib/history/group-logs';

export default function HistoryList() {
  const { historyLogs } = useHistoryLogs();

  if (historyLogs.length === 0) {
    return (
      <p className="text-center text-sm text-zinc-500 dark:text-zinc-400">
        No completed sessions yet. Logs appear here once a speed-draw timer finishes.
      </p>
    );
  }

  const groups = groupLogsByDate(historyLogs);

  return (
    <div className="flex flex-col gap-6">
      {groups.map((group) => (
        <section key={group.key} className="flex flex-col gap-3">
          <h4 className="text-sm font-medium text-zinc-500 dark:text-zinc-400">{group.heading}</h4>
          <ul className="flex flex-col gap-3">
            {group.logs.map((log) => (
              <li
                key={log.id}
                className="flex items-start justify-between gap-3 rounded-xl border border-zinc-200 p-4 dark:border-zinc-800"
              >
                <div>
                  <p className="text-xs font-medium uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                    {industryLabel(log.industry)}
                  </p>
                  <p className="mt-1 text-sm text-zinc-900 dark:text-zinc-100">{log.prompt}</p>
                </div>
                <p className="shrink-0 text-sm text-zinc-500 dark:text-zinc-400">
                  {formatDurationLabel(log.durationSeconds)}
                </p>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
