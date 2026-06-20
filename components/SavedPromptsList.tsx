'use client';

import { industryLabel } from '@/lib/seed-data';
import { useSavedPrompts } from '@/hooks/useSavedPrompts';
import BookmarkIcon from './icons/BookmarkIcon';
import SpeedDrawTimer from './timer/SpeedDrawTimer';

export default function SavedPromptsList() {
  const { savedPrompts, removeSaved } = useSavedPrompts();

  if (savedPrompts.length === 0) {
    return (
      <p className="text-center text-sm text-zinc-500 dark:text-zinc-400">
        No saved prompts yet. Save a generated prompt to see it populate here.
      </p>
    );
  }

  return (
    <ul className="flex flex-col gap-3">
      {savedPrompts.map((saved) => (
        <li
          key={saved.id}
          className="flex items-start justify-between gap-3 rounded-xl border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-zinc-900"
        >
          <div>
            <p className="text-xs font-medium uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
              {industryLabel(saved.industry)} · {new Date(saved.createdAt).toLocaleString()}
            </p>
            <p className="mt-1 text-sm text-zinc-900 dark:text-zinc-100">{saved.prompt}</p>
          </div>
          <div className="flex shrink-0 items-center gap-1">
            <SpeedDrawTimer promptText={saved.prompt} industry={saved.industry} />
            <button
              type="button"
              onClick={() => removeSaved(saved.id)}
              aria-label="Remove saved prompt"
              className="rounded-full p-1.5 text-amber-700 hover:bg-amber-100 dark:text-amber-300 dark:hover:bg-amber-900/40"
            >
              <BookmarkIcon filled />
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
}
