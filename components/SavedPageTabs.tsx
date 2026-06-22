'use client';

import { useState } from 'react';
import SavedPromptsList from './SavedPromptsList';
import SavedFormulasList from './SavedFormulasList';

type SavedView = 'prompts' | 'formulas';

const TABS: readonly { readonly view: SavedView; readonly label: string }[] = [
  { view: 'prompts', label: 'Saved prompts' },
  { view: 'formulas', label: 'Saved formulas' },
];

export default function SavedPageTabs() {
  const [view, setView] = useState<SavedView>('prompts');

  return (
    <div className="flex flex-col gap-6">
      <div className="flex justify-center gap-2">
        {TABS.map((tab) => (
          <button
            key={tab.view}
            type="button"
            onClick={() => setView(tab.view)}
            aria-pressed={view === tab.view}
            className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
              view === tab.view
                ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
                : 'bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {view === 'prompts' ? <SavedPromptsList /> : <SavedFormulasList />}
    </div>
  );
}
