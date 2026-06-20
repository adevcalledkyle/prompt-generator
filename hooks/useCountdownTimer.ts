'use client';

import { useEffect, useState } from 'react';
import { CountdownTimer, type TimerSnapshot } from '@/lib/timer/countdown-timer';

const IDLE_SNAPSHOT: TimerSnapshot = { status: 'idle', remainingMs: 0, durationMs: 0 };

/**
 * Tracks time only — completion side effects (sound, etc.) belong in the
 * consumer via a `useEffect` watching `status`, not a constructor callback,
 * so no ref needs mutating during render.
 */
export function useCountdownTimer() {
  const [snapshot, setSnapshot] = useState<TimerSnapshot>(IDLE_SNAPSHOT);
  const [timer] = useState(() => new CountdownTimer({ onTick: setSnapshot }));

  useEffect(() => () => timer.destroy(), [timer]);

  return {
    ...snapshot,
    start: (durationMs: number) => timer.start(durationMs),
    pause: () => timer.pause(),
    resume: () => timer.resume(),
    reset: () => timer.reset(),
    restart: (durationMs?: number) => timer.restart(durationMs),
  };
}
