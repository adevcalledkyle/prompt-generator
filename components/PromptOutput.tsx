'use client';

import type { PromptSegment } from '@/lib/generator';
import LockIcon from './icons/LockIcon';

interface PromptOutputProps {
  readonly segments: readonly PromptSegment[];
  readonly isFieldLocked: (key: string) => boolean;
  readonly onToggleFieldLock: (key: string, index: number) => void;
  /** Custom-formula output reuses some basic/advanced field keys, so locking is disabled there to avoid leaking locks across modes */
  readonly locksEnabled?: boolean;
}

export default function PromptOutput({
  segments,
  isFieldLocked,
  onToggleFieldLock,
  locksEnabled = true,
}: PromptOutputProps) {
  return (
    <p className="text-base leading-8 text-zinc-900 dark:text-zinc-100">
      {segments.map((segment, index) => {
        if (segment.type === 'text') {
          return <span key={index}>{segment.text}</span>;
        }

        if (!locksEnabled) {
          return (
            <span
              key={index}
              className="mx-0.5 inline-block rounded-md border border-zinc-300 bg-white px-1.5 py-0.5 dark:border-zinc-700 dark:bg-zinc-800"
            >
              {segment.text}
            </span>
          );
        }

        const locked = isFieldLocked(segment.key);

        return (
          <span
            key={index}
            className="relative mx-0.5 inline-block rounded-md border border-zinc-300 bg-white px-1.5 py-0.5 dark:border-zinc-700 dark:bg-zinc-800"
          >
            {segment.text}
            <button
              type="button"
              onClick={() => onToggleFieldLock(segment.key, segment.index)}
              aria-pressed={locked}
              aria-label={`${locked ? 'Unlock' : 'Lock'} ${segment.key}`}
              className={`absolute -right-2 -top-2 flex h-4 w-4 items-center justify-center rounded-full border ${
                locked
                  ? 'border-amber-500 bg-amber-400 text-amber-950'
                  : 'border-zinc-300 bg-white text-zinc-400 hover:text-zinc-600 dark:border-zinc-600 dark:bg-zinc-900 dark:text-zinc-500'
              }`}
            >
              <LockIcon locked={locked} />
            </button>
          </span>
        );
      })}
    </p>
  );
}
