'use client';

import { useRef, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { industries, industryLabel } from '@/lib/seed-data';
import {
  generatePrompt,
  generateCustomPrompt,
  GenerationHistory,
  EMPTY_LOCK_STATE,
  buildLocksByIndustry,
  effectiveSelection,
  handleIndustryChange,
  isFieldLocked as isFieldLockedFor,
  toggleFieldLock,
  EMPTY_CUSTOM_FORMULA_STATE,
  setFormulaIndustry,
  addFieldKey,
  removeFieldKey,
  resetFormula,
  loadFormula,
  type CustomFormulaState,
  type FieldLockState,
  type GeneratedPromptResult,
  type GeneratorMode,
  type IndustrySelection,
} from '@/lib/generator';
import { useSavedPrompts } from '@/hooks/useSavedPrompts';
import { useSavedFormulas } from '@/hooks/useSavedFormulas';
import SavePromptButton from './SavePromptButton';
import PromptOutput from './PromptOutput';
import CustomFormulaBuilder from './CustomFormulaBuilder';
import SpeedDrawTimer from './timer/SpeedDrawTimer';
import GearIcon from './icons/GearIcon';

const STANDARD_MODE_OPTIONS = ['basic', 'advanced'] as const;

export default function PromptGenerator() {
  const searchParams = useSearchParams();
  const { isSaved, toggleSaved } = useSavedPrompts();
  const { savedFormulas, saveFormula } = useSavedFormulas();

  // Deep link from the saved-formulas page (`/?mode=custom&formulaId=<id>`): seeds the
  // initial state directly from the URL + saved formulas snapshot, rather than patching
  // state in an effect after mount.
  const deepLinkFormula = (() => {
    const formulaId = searchParams.get('formulaId');
    return formulaId ? savedFormulas.find((candidate) => candidate.id === formulaId) : undefined;
  })();

  const [selection, setSelection] = useState<IndustrySelection>(() => deepLinkFormula?.industry ?? 'all');
  const [mode, setMode] = useState<GeneratorMode>(() =>
    deepLinkFormula || searchParams.get('mode') === 'custom' ? 'custom' : 'basic'
  );
  const [result, setResult] = useState<GeneratedPromptResult | null>(() =>
    deepLinkFormula ? generateCustomPrompt(deepLinkFormula.industry, deepLinkFormula.fieldKeys, Math.random) : null
  );
  const [blockedMessage, setBlockedMessage] = useState<string | null>(null);
  const [lockState, setLockState] = useState<FieldLockState>(EMPTY_LOCK_STATE);
  const [customFormula, setCustomFormula] = useState<CustomFormulaState>(() =>
    deepLinkFormula
      ? loadFormula(deepLinkFormula.industry, deepLinkFormula.fieldKeys, deepLinkFormula.id)
      : EMPTY_CUSTOM_FORMULA_STATE
  );

  const historyRef = useRef<GenerationHistory>(new GenerationHistory());

  function handleSelectionChange(newSelection: IndustrySelection): void {
    setLockState((previous) => handleIndustryChange(previous, newSelection));
    if (newSelection !== 'all') {
      setCustomFormula((previous) => setFormulaIndustry(previous, newSelection));
    }
    setSelection(newSelection);
  }

  /** Pins the formula builder to whichever industry is selected when entering custom mode */
  function handleSelectMode(nextMode: GeneratorMode): void {
    if (nextMode === 'custom' && selection !== 'all') {
      setCustomFormula((previous) => setFormulaIndustry(previous, selection));
    }
    setMode(nextMode);
  }

  /** Shared by the Generate button and the timer's "Next prompt" action — returns the new output text, or null if blocked. */
  function generateAndReturn(): string | null {
    if (mode === 'custom') {
      if (!customFormula.industry || customFormula.fieldKeys.length === 0) {
        return null;
      }
      const generated = generateCustomPrompt(customFormula.industry, customFormula.fieldKeys, Math.random);
      setBlockedMessage(null);
      setResult(generated);
      return generated.output;
    }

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

  function handleAddFormulaField(key: string): void {
    setCustomFormula((previous) => addFieldKey(previous, key));
  }

  function handleRemoveFormulaField(key: string): void {
    setCustomFormula((previous) => removeFieldKey(previous, key));
  }

  function handleResetFormula(): void {
    setCustomFormula((previous) => resetFormula(previous));
  }

  function handleSaveFormula(): void {
    if (!customFormula.industry || customFormula.fieldKeys.length < 2) {
      return;
    }
    const id = saveFormula(customFormula.industry, customFormula.fieldKeys, customFormula.savedFormulaId);
    if (id) {
      setCustomFormula((previous) => ({ ...previous, savedFormulaId: id }));
    }
  }

  const customIndustry = customFormula.industry ?? (selection !== 'all' ? selection : null);
  const customModeDisabled = selection === 'all' && !customFormula.industry;
  const generateDisabled = mode === 'custom' && customFormula.fieldKeys.length === 0;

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
          {STANDARD_MODE_OPTIONS.map((modeOption) => (
            <button
              key={modeOption}
              type="button"
              onClick={() => handleSelectMode(modeOption)}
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
          <button
            type="button"
            onClick={() => handleSelectMode('custom')}
            disabled={customModeDisabled}
            aria-pressed={mode === 'custom'}
            title="Custom"
            className={`flex items-center gap-1.5 rounded-full px-4 py-1.5 text-sm font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${
              mode === 'custom'
                ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
                : 'bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300'
            }`}
          >
            <GearIcon />
            Custom
          </button>
        </div>
        {customModeDisabled ? (
          <p className="text-xs text-zinc-500 dark:text-zinc-400">Pick a specific industry to build a custom formula.</p>
        ) : null}
      </div>

      {mode === 'custom' && customIndustry ? (
        <CustomFormulaBuilder
          industry={customIndustry}
          fieldKeys={customFormula.fieldKeys}
          isEditingSavedFormula={customFormula.savedFormulaId !== null}
          onAddField={handleAddFormulaField}
          onRemoveField={handleRemoveFormulaField}
          onReset={handleResetFormula}
          onSaveFormula={handleSaveFormula}
        />
      ) : null}

      <button
        type="button"
        onClick={handleGenerate}
        disabled={generateDisabled}
        className="rounded-full bg-zinc-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-zinc-700 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300"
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
                locksEnabled={result.mode !== 'custom'}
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
