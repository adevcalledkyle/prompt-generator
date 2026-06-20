'use client';

interface TimerPreCountdownViewProps {
  readonly count: number;
}

export default function TimerPreCountdownView({ count }: TimerPreCountdownViewProps) {
  return (
    <div className="mt-4 flex flex-col items-center gap-3 py-6">
      <p className="text-6xl font-bold tabular-nums text-zinc-900 dark:text-zinc-100">{count}</p>
      <p className="text-sm text-zinc-500 dark:text-zinc-400">Get ready…</p>
    </div>
  );
}
