'use client';

import { useEffect, useRef, useState } from 'react';
import { useCountdownTimer } from '@/hooks/useCountdownTimer';
import { useHistoryLogs } from '@/hooks/useHistoryLogs';
import { playAlertTone, startRepeatingAlert } from '@/lib/timer/alert';
import type { Industry } from '@/lib/types';
import type { HistoryLog } from '@/lib/storage/history-logs';
import TimerIcon from '../icons/TimerIcon';
import TimerSetupView from './TimerSetupView';
import TimerActiveView from './TimerActiveView';
import TimerCompletedView from './TimerCompletedView';
import TimerPreCountdownView from './TimerPreCountdownView';

const DEFAULT_DURATION_SECONDS = 15 * 60;
const MIN_DURATION_SECONDS = 15;
const PRE_COUNTDOWN_START = 3;
const PRE_COUNTDOWN_STEP_MS = 1000;

interface SpeedDrawTimerProps {
  readonly promptText: string | null;
  readonly industry: Industry | null;
  /** Returns the new prompt's text, or null if blocked (e.g. every field locked) — omit on contexts with no generator to draw from (e.g. a saved-prompt timer). */
  readonly onRequestNextPrompt?: () => string | null;
}

function clampDuration(totalSeconds: number): number {
  return Math.max(MIN_DURATION_SECONDS, totalSeconds);
}

export default function SpeedDrawTimer({ promptText, industry, onRequestNextPrompt }: SpeedDrawTimerProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const [durationSeconds, setDurationSeconds] = useState(DEFAULT_DURATION_SECONDS);
  const [alertOn, setAlertOn] = useState(true);
  const [preCountdown, setPreCountdown] = useState<number | null>(null);

  const timer = useCountdownTimer();
  const { addLog } = useHistoryLogs();
  // Captures the session being timed when it starts; committed to history only if it completes
  // (an abandoned/reset session never gets logged).
  const pendingLogRef = useRef<Omit<HistoryLog, 'id'> | null>(null);

  // Logging the pending session here (rather than inside handleStart/handleNext) keeps it in
  // one place regardless of which path started the timer, and fires exactly once per completion.
  useEffect(() => {
    if (timer.status !== 'completed' || !pendingLogRef.current) {
      return;
    }
    addLog({ id: crypto.randomUUID(), ...pendingLogRef.current });
    pendingLogRef.current = null;
  }, [timer.status, addLog]);

  // Completion alarm keeps sounding until the user acknowledges it (End task / Next),
  // both of which move `status` away from "completed" and stop this via cleanup.
  useEffect(() => {
    if (timer.status !== 'completed' || !alertOn) {
      return;
    }
    return startRepeatingAlert(playAlertTone);
  }, [timer.status, alertOn]);

  // Drives the 3, 2, 1 lead-in shown before "Next" restarts the timer. The
  // terminal transition runs inside the timeout callback (not the effect body
  // itself) so the setState calls happen on a separate task, not synchronously
  // during the effect.
  useEffect(() => {
    if (preCountdown === null) {
      return;
    }
    const timeoutId = setTimeout(() => {
      if (preCountdown <= 1) {
        setPreCountdown(null);
        capturePendingSession();
        timer.start(durationSeconds * 1000);
      } else {
        setPreCountdown(preCountdown - 1);
      }
    }, PRE_COUNTDOWN_STEP_MS);
    return () => clearTimeout(timeoutId);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- `timer` is a stable hook instance, including it would re-run on every tick
  }, [preCountdown, durationSeconds]);

  function openModal(): void {
    if (!promptText) {
      return;
    }
    setIsModalOpen(true);
  }

  /** Closing (via × or "End task") is a hard reset — duration, alert, and the timer itself all return to their first-open defaults, so reopening always starts fresh and has to be retriggered. */
  function closeAndResetToDefaults(): void {
    timer.reset();
    pendingLogRef.current = null;
    setPreCountdown(null);
    setHasStarted(false);
    setDurationSeconds(DEFAULT_DURATION_SECONDS);
    setAlertOn(true);
    setIsModalOpen(false);
  }

  /** Snapshots the session about to be timed so it can be logged on completion — promptText/industry are read fresh, not from a stale closure, since this runs at the moment each countdown actually starts. */
  function capturePendingSession(): void {
    if (!promptText || !industry) {
      pendingLogRef.current = null;
      return;
    }
    pendingLogRef.current = {
      industry,
      prompt: promptText,
      durationSeconds,
      datetime: new Date().toISOString(),
    };
  }

  function handleStart(): void {
    setHasStarted(true);
    capturePendingSession();
    timer.start(durationSeconds * 1000);
  }

  function handleTogglePauseResume(): void {
    if (timer.status === 'running') {
      timer.pause();
    } else {
      timer.resume();
    }
  }

  function handleNext(): void {
    if (!onRequestNextPrompt) {
      return;
    }
    const nextPrompt = onRequestNextPrompt();
    if (nextPrompt === null) {
      return;
    }
    timer.reset();
    setPreCountdown(PRE_COUNTDOWN_START);
  }

  return (
    <>
      <button
        type="button"
        onClick={openModal}
        disabled={!promptText}
        aria-label="Open speed-draw timer"
        className="flex h-8 w-8 items-center justify-center rounded-full text-zinc-500 transition-colors hover:bg-zinc-100 disabled:cursor-not-allowed disabled:opacity-30 dark:text-zinc-400 dark:hover:bg-zinc-800"
      >
        <TimerIcon />
      </button>

      {isModalOpen ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Speed-draw timer"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
        >
          <div className="w-full max-w-sm rounded-2xl bg-white p-6 dark:bg-zinc-900">
            <div className="flex items-start justify-between gap-3">
              <p className="text-sm text-zinc-600 dark:text-zinc-400">{promptText}</p>
              <button
                type="button"
                onClick={closeAndResetToDefaults}
                aria-label="Close timer"
                className="shrink-0 rounded-full px-2 text-zinc-500 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-800"
              >
                ×
              </button>
            </div>

            {!hasStarted ? (
              <TimerSetupView
                minutes={Math.floor(durationSeconds / 60)}
                seconds={durationSeconds % 60}
                onAdjustMinutes={(delta) => setDurationSeconds((prev) => clampDuration(prev + delta * 60))}
                onAdjustSeconds={(delta) => setDurationSeconds((prev) => clampDuration(prev + delta))}
                alertOn={alertOn}
                onToggleAlert={() => setAlertOn((previous) => !previous)}
                onStart={handleStart}
              />
            ) : preCountdown !== null ? (
              <TimerPreCountdownView count={preCountdown} />
            ) : timer.status === 'completed' ? (
              <TimerCompletedView
                onEndTask={closeAndResetToDefaults}
                onNext={onRequestNextPrompt ? handleNext : undefined}
              />
            ) : (
              <TimerActiveView
                status={timer.status}
                remainingMs={timer.remainingMs}
                durationMs={timer.durationMs}
                onTogglePauseResume={handleTogglePauseResume}
                onReset={timer.reset}
              />
            )}
          </div>
        </div>
      ) : null}
    </>
  );
}
