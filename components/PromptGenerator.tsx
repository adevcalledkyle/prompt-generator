'use client';

import { useRef, useState } from 'react';
import { industries, industryLabel } from '@/lib/seed-data';
import {
  generatePrompt,
  GenerationHistory,
  EMPTY_LOCK_STATE,
  buildLocksByIndustry,
  effectiveSelection,
  handleIndustryChange,
  isFieldLocked as isFieldLockedFor,
  toggleFieldLock,
  type FieldLockState,
  type GeneratedPromptResult,
  type GeneratorMode,
  type IndustrySelection,
} from '@/lib/generator';
import { useSavedPrompts } from '@/hooks/useSavedPrompts';
import SavePromptButton from './SavePromptButton';
import PromptOutput from './PromptOutput';
import SpeedDrawTimer from './timer/SpeedDrawTimer';

export default function PromptGenerator() {
  const [selection, setSelection] = useState<IndustrySelection>('all');
  const [mode, setMode] = useState<GeneratorMode>('basic');
  const [result, setResult] = useState<GeneratedPromptResult | null>(null);
  const [blockedMessage, setBlockedMessage] = useState<string | null>(null);
  const [lockState, setLockState] = useState<FieldLockState>(EMPTY_LOCK_STATE);

  const historyRef = useRef<GenerationHistory>(new GenerationHistory());
  const { isSaved, toggleSaved } = useSavedPrompts();

  function handleSelectionChange(newSelection: IndustrySelection): void {
    setLockState((previous) => handleIndustryChange(previous, newSelection));
    setSelection(newSelection);
  }

  /** Shared by the Generate button and the timer's "Next prompt" action — returns the new output text, or null if blocked. */
  function generateAndReturn(): string | null {
    const outcome = generatePrompt(
      effectiveSelection(lockState, selection),
      mode,
      historyRef.current,
      Math.random,
      buildLocksByIndustry(lockState)
    );
    if (outcome.status === 'blocked') {
      setBlockedMessage(outcome.message);
      return null;
    }
    setBlockedMessage(null);
    setResult(outcome.result);
    return outcome.result.output;
  }

  function handleGenerate(): void {
    generateAndReturn();
  }

  function handleToggleFieldLock(key: string, index: number): void {
    if (!result) {
      return;
    }
    setLockState((previous) => toggleFieldLock(previous, result.industry, key, index));
  }

  function isFieldLocked(key: string): boolean {
    if (!result) {
      return false;
    }
    return isFieldLockedFor(lockState, result.industry, key);
  }

  return (
    <div className="flex w-full max-w-xl flex-col gap-6">
      <div className="flex flex-col gap-2">
        <label htmlFor="industry-selector" className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
          Industry
        </label>
        <select
          id="industry-selector"
          value={selection}
          onChange={(event) => handleSelectionChange(event.target.value as IndustrySelection)}
          className="rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
        >
          <option value="all">All industries</option>
          {industries.map((industry) => (
            <option key={industry.value} value={industry.value}>
              {industry.label}
            </option>
          ))}
        </select>
        {selection === 'all' && lockState.lockedIndustry ? (
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            Pinned to {industryLabel(lockState.lockedIndustry)} while a field there is locked.
          </p>
        ) : null}
      </div>

      <div className="flex flex-col gap-2">
        <span className="text-sm font-medium text-zinc-700 dark:text-zinc-300">Detail level</span>
        <div className="flex gap-2">
          {(['basic', 'advanced'] as const).map((modeOption) => (
            <button
              key={modeOption}
              type="button"
              onClick={() => setMode(modeOption)}
              aria-pressed={mode === modeOption}
              className={`rounded-full px-4 py-1.5 text-sm font-medium capitalize transition-colors ${
                mode === modeOption
                  ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
                  : 'bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300'
              }`}
            >
              {modeOption}
            </button>
          ))}
        </div>
      </div>

      <button
        type="button"
        onClick={handleGenerate}
        className="rounded-full bg-zinc-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300"
      >
        Generate
      </button>

      {blockedMessage ? (
        <p role="alert" className="text-center text-sm text-red-600 dark:text-red-400">
          {blockedMessage}
        </p>
      ) : null}

      <div className="min-h-24 rounded-xl border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-zinc-900">
        {result ? (
          <>
            <div className="flex items-center justify-between">
              <p className="text-xs font-medium uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                {industryLabel(result.industry)}
              </p>
              <SpeedDrawTimer
                promptText={result.output}
                industry={result.industry}
                onRequestNextPrompt={generateAndReturn}
              />
            </div>
            <div className="mt-2">
              <PromptOutput
                segments={result.segments}
                isFieldLocked={isFieldLocked}
                onToggleFieldLock={handleToggleFieldLock}
              />
            </div>
          </>
        ) : (
          <div className="flex items-start justify-between gap-3">
            <p className="text-sm text-zinc-500 dark:text-zinc-400">
              Pick an industry and click Generate to get a creative brief. Each highlighted word can be locked
              so it survives the next regeneration.
            </p>
            <SpeedDrawTimer promptText={null} industry={null} />
          </div>
        )}
      </div>

      {result ? <SavePromptButton saved={isSaved(result.id)} onToggle={() => toggleSaved(result)} /> : null}
    </div>
  );
}
