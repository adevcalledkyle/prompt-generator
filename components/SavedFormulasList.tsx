'use client';

import Link from 'next/link';
import { industryLabel } from '@/lib/seed-data';
import { availableCustomFields } from '@/lib/generator';
import { useSavedFormulas } from '@/hooks/useSavedFormulas';
import { groupByDate } from '@/lib/shared/group-by-date';
import BookmarkIcon from './icons/BookmarkIcon';
import RegenerateIcon from './icons/RegenerateIcon';

export default function SavedFormulasList() {
  const { savedFormulas, removeFormula } = useSavedFormulas();

  if (savedFormulas.length === 0) {
    return (
      <p className="text-center text-sm text-zinc-500 dark:text-zinc-400">
        No saved formulas yet.{' '}
        <Link href="/?mode=custom" className="underline">
          Build a custom prompt formula
        </Link>{' '}
        to see it here.
      </p>
    );
  }

  const groups = groupByDate(savedFormulas, (formula) => formula.createdAt);

  return (
    <div className="flex flex-col gap-6">
      {groups.map((group) => (
        <section key={group.key} className="flex flex-col gap-3">
          <h4 className="text-sm font-medium text-zinc-500 dark:text-zinc-400">{group.heading}</h4>
          <ul className="flex flex-col gap-3">
            {group.items.map((formula) => {
              const labelByKey = new Map(
                availableCustomFields(formula.industry).map((field) => [field.key, field.label])
              );
              return (
                <li
                  key={formula.id}
                  className="flex items-start justify-between gap-3 rounded-xl border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-zinc-900"
                >
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                      {industryLabel(formula.industry)}
                    </p>
                    <ul className="mt-2 flex flex-wrap gap-2">
                      {formula.fieldKeys.map((key) => (
                        <li
                          key={key}
                          className="rounded-lg border border-zinc-300 bg-white p-0.75 px-2 text-sm text-zinc-900 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100"
                        >
                          {labelByKey.get(key) ?? key}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="flex shrink-0 items-center gap-1">
                    <Link
                      href={`/?mode=custom&formulaId=${formula.id}`}
                      aria-label="Regenerate from this formula"
                      className="rounded-full p-1.5 text-zinc-500 hover:bg-zinc-200 dark:text-zinc-400 dark:hover:bg-zinc-800"
                    >
                      <RegenerateIcon />
                    </Link>
                    <button
                      type="button"
                      onClick={() => removeFormula(formula.id)}
                      aria-label="Delete saved formula"
                      className="rounded-full p-1.5 text-amber-700 hover:bg-amber-100 dark:text-amber-300 dark:hover:bg-amber-900/40"
                    >
                      <BookmarkIcon filled />
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </div>
  );
}
