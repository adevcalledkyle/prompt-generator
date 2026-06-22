'use client';

import { availableCustomFields } from '@/lib/generator';
import type { Industry } from '@/lib/types';
import CloseIcon from './icons/CloseIcon';

interface CustomFormulaBuilderProps {
  readonly industry: Industry;
  /** Selected field keys in the order the user picked them */
  readonly fieldKeys: readonly string[];
  readonly isEditingSavedFormula: boolean;
  readonly onAddField: (key: string) => void;
  readonly onRemoveField: (key: string) => void;
  readonly onReset: () => void;
  readonly onSaveFormula: () => void;
}

export default function CustomFormulaBuilder({
  industry,
  fieldKeys,
  isEditingSavedFormula,
  onAddField,
  onRemoveField,
  onReset,
  onSaveFormula,
}: CustomFormulaBuilderProps) {
  const fields = availableCustomFields(industry);
  const labelByKey = new Map(fields.map((field) => [field.key, field.label]));
  const availableFields = fields.filter((field) => !fieldKeys.includes(field.key));
  const canSave = fieldKeys.length >= 2;

  return (
    <div className="flex flex-col gap-4 rounded-xl border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-zinc-900">
      <div className="flex flex-col gap-2">
        <span className="text-sm font-medium text-zinc-700 dark:text-zinc-300">Your formula</span>
        {fieldKeys.length === 0 ? (
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            Pick data types below to build a custom prompt formula.
          </p>
        ) : (
          <ul className="flex flex-wrap gap-2">
            {fieldKeys.map((key) => (
              <li
                key={key}
                className="relative rounded-lg border border-zinc-300 bg-white p-0.75 px-2 text-sm text-zinc-900 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100"
              >
                {labelByKey.get(key) ?? key}
                <button
                  type="button"
                  onClick={() => onRemoveField(key)}
                  aria-label={`Remove ${labelByKey.get(key) ?? key} from formula`}
                  className="absolute -right-2 -top-2 flex h-4 w-4 items-center justify-center rounded-full border border-zinc-300 bg-white text-zinc-500 hover:text-zinc-700 dark:border-zinc-600 dark:bg-zinc-900 dark:text-zinc-400"
                >
                  <CloseIcon />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      {availableFields.length > 0 ? (
        <div className="flex flex-col gap-2">
          <span className="text-sm font-medium text-zinc-700 dark:text-zinc-300">Add a data type</span>
          <ul className="flex flex-wrap gap-2">
            {availableFields.map((field) => (
              <li key={field.key}>
                <button
                  type="button"
                  onClick={() => onAddField(field.key)}
                  className="rounded-full border border-zinc-300 bg-white px-3 py-1 text-sm text-zinc-700 hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700"
                >
                  + {field.label}
                </button>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={onReset}
          disabled={fieldKeys.length === 0}
          className="rounded-full bg-zinc-100 px-4 py-1.5 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-200 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700"
        >
          Reset formula
        </button>
        <button
          type="button"
          onClick={onSaveFormula}
          disabled={!canSave}
          className="rounded-full bg-amber-100 px-4 py-1.5 text-sm font-medium text-amber-800 transition-colors hover:bg-amber-200 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-amber-900/40 dark:text-amber-200 dark:hover:bg-amber-900/60"
        >
          {isEditingSavedFormula ? 'Update formula' : 'Save formula'}
        </button>
      </div>
      {!canSave ? (
        <p className="text-xs text-zinc-500 dark:text-zinc-400">Pick at least 2 data types to save this formula.</p>
      ) : null}
    </div>
  );
}
