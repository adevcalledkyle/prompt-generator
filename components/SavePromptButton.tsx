'use client';

import BookmarkIcon from './icons/BookmarkIcon';

interface SavePromptButtonProps {
  readonly saved: boolean;
  readonly onToggle: () => void;
}

export default function SavePromptButton({ saved, onToggle }: SavePromptButtonProps) {
  return (
    <div className="flex justify-center">
      <button
        type="button"
        onClick={onToggle}
        aria-pressed={saved}
        className={`flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
          saved
            ? 'bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-200'
            : 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700'
        }`}
      >
        <BookmarkIcon filled={saved} />
        {saved ? 'Saved' : 'Save'}
      </button>
    </div>
  );
}
