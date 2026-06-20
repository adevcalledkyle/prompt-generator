'use client';

import AlertIcon from '../icons/AlertIcon';

const SECONDS_STEP = 15;

interface TimerSetupViewProps {
  readonly minutes: number;
  readonly seconds: number;
  readonly onAdjustMinutes: (deltaMinutes: number) => void;
  readonly onAdjustSeconds: (deltaSeconds: number) => void;
  readonly alertOn: boolean;
  readonly onToggleAlert: () => void;
  readonly onStart: () => void;
}

function StepperButton({ label, onClick }: { readonly label: string; readonly onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="flex h-7 w-7 items-center justify-center rounded-full bg-zinc-100 text-zinc-700 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700"
    >
      {label}
    </button>
  );
}

export default function TimerSetupView({
  minutes,
  seconds,
  onAdjustMinutes,
  onAdjustSeconds,
  alertOn,
  onToggleAlert,
  onStart,
}: TimerSetupViewProps) {
  return (
    <div className="mt-4 flex flex-col items-center gap-5">
      <div className="flex items-center gap-4">
        <div className="flex flex-col items-center gap-1">
          <StepperButton label="+" onClick={() => onAdjustMinutes(1)} />
          <span className="w-10 text-center text-2xl font-semibold tabular-nums text-zinc-900 dark:text-zinc-100">
            {minutes}
          </span>
          <StepperButton label="-" onClick={() => onAdjustMinutes(-1)} />
          <span className="text-xs text-zinc-500 dark:text-zinc-400">min</span>
        </div>
        <span className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100">:</span>
        <div className="flex flex-col items-center gap-1">
          <StepperButton label="+" onClick={() => onAdjustSeconds(SECONDS_STEP)} />
          <span className="w-10 text-center text-2xl font-semibold tabular-nums text-zinc-900 dark:text-zinc-100">
            {seconds.toString().padStart(2, '0')}
          </span>
          <StepperButton label="-" onClick={() => onAdjustSeconds(-SECONDS_STEP)} />
          <span className="text-xs text-zinc-500 dark:text-zinc-400">sec</span>
        </div>
      </div>

      <button
        type="button"
        onClick={onToggleAlert}
        aria-pressed={alertOn}
        aria-label={alertOn ? 'Turn alert sound off' : 'Turn alert sound on'}
        className={`flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-medium ${
          alertOn
            ? 'bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-200'
            : 'bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400'
        }`}
      >
        <AlertIcon on={alertOn} />
        {alertOn ? 'Alert on' : 'Alert off'}
      </button>

      <button
        type="button"
        onClick={onStart}
        className="w-full rounded-full bg-zinc-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300"
      >
        Start
      </button>
    </div>
  );
}
