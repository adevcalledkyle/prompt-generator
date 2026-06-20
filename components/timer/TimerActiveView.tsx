'use client';

import { formatRemaining } from '@/lib/timer/format';
import type { TimerStatus } from '@/lib/timer/countdown-timer';

interface TimerActiveViewProps {
  readonly status: Exclude<TimerStatus, 'completed'>;
  readonly remainingMs: number;
  readonly durationMs: number;
  readonly onTogglePauseResume: () => void;
  readonly onReset: () => void;
}

/**
 * Running shows only Pause; paused (or idle after a reset) shows Start + Reset.
 * Reset must never appear while running — that was the original bug.
 */
export default function TimerActiveView({
  status,
  remainingMs,
  durationMs,
  onTogglePauseResume,
  onReset,
}: TimerActiveViewProps) {
  const progressPercent = durationMs > 0 ? Math.min(100, (remainingMs / durationMs) * 100) : 0;
  const isRunning = status === 'running';

  return (
    <div className="mt-4 flex flex-col items-center gap-5">
      <p className="text-4xl font-semibold tabular-nums text-zinc-900 dark:text-zinc-100">
        {formatRemaining(remainingMs)}
      </p>

      <div className="h-2 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
        <div
          className="h-full rounded-full bg-zinc-900 transition-[width] duration-200 dark:bg-zinc-100"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      <div className="flex w-full gap-2">
        <button
          type="button"
          onClick={onTogglePauseResume}
          className="flex-1 rounded-full bg-zinc-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300"
        >
          {isRunning ? 'Pause' : 'Start'}
        </button>
        {!isRunning ? (
          <button
            type="button"
            onClick={onReset}
            className="flex-1 rounded-full bg-zinc-100 px-5 py-2.5 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700"
          >
            Reset
          </button>
        ) : null}
      </div>
    </div>
  );
}
