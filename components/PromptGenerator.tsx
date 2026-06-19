'use client';

import { useRef, useState } from 'react';
import { industries, industryLabel } from '@/lib/seed-data';
import {
  generatePrompt,
  GenerationHistory,
  type GeneratedPromptResult,
  type GeneratorMode,
  type IndustrySelection,
} from '@/lib/generator';
import { useSavedPrompts } from '@/hooks/useSavedPrompts';
import SavePromptButton from './SavePromptButton';

export default function PromptGenerator() {
  const [selection, setSelection] = useState<IndustrySelection>('all');
  const [mode, setMode] = useState<GeneratorMode>('basic');
  const [result, setResult] = useState<GeneratedPromptResult | null>(null);

  const historyRef = useRef<GenerationHistory>(new GenerationHistory());
  const { isSaved, toggleSaved } = useSavedPrompts();

  function handleGenerate(): void {
    setResult(generatePrompt(selection, mode, historyRef.current));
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
          onChange={(event) => setSelection(event.target.value as IndustrySelection)}
          className="rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
        >
          <option value="all">All industries</option>
          {industries.map((industry) => (
            <option key={industry.value} value={industry.value}>
              {industry.label}
            </option>
          ))}
        </select>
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

      <div className="min-h-24 rounded-xl border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-zinc-900">
        {result ? (
          <>
            <p className="text-xs font-medium uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
              {industryLabel(result.industry)}
            </p>
            <p className="mt-2 text-base text-zinc-900 dark:text-zinc-100">{result.output}</p>
          </>
        ) : (
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            Pick an industry and click Generate to get a creative brief.
          </p>
        )}
      </div>

      {result ? <SavePromptButton saved={isSaved(result.id)} onToggle={() => toggleSaved(result)} /> : null}
    </div>
  );
}
