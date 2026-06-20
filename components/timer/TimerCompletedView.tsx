'use client';

interface TimerCompletedViewProps {
  readonly onEndTask: () => void;
  /** Omitted entirely when there's no way to generate a next prompt (e.g. a saved-prompt timer) */
  readonly onNext?: () => void;
}

export default function TimerCompletedView({ onEndTask, onNext }: TimerCompletedViewProps) {
  return (
    <div className="mt-4 flex flex-col items-center gap-5">
      <div className="flex flex-col items-center gap-2 animate-pulse">
        <p className="text-4xl font-semibold tabular-nums text-zinc-900 dark:text-zinc-100">0:00</p>
        <p className="text-sm font-medium text-amber-600 dark:text-amber-400">Time&apos;s up!</p>
      </div>

      <div className="flex w-full gap-2">
        <button
          type="button"
          onClick={onEndTask}
          className="flex-1 rounded-full bg-zinc-100 px-5 py-2.5 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700"
        >
          End task
        </button>
        {onNext ? (
          <button
            type="button"
            onClick={onNext}
            className="flex-1 rounded-full bg-zinc-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300"
          >
            Next prompt
          </button>
        ) : null}
      </div>
    </div>
  );
}
