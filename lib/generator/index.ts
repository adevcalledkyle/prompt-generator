import { Industry } from '../types';
import { recipes, lockableFieldKeysByMode } from './recipes';
import { buildCustomSegments } from './custom-recipe';
import { GenerationHistory } from './history';
import { segmentsToText } from './segments';
import type { RandomFn } from './random';
import type {
  FieldLocks,
  GenerateOutcome,
  GeneratedPromptResult,
  IndustrySelection,
  LocksByIndustry,
} from './types';

const ALL_INDUSTRIES = Object.values(Industry) as readonly Industry[];
const MAX_UNIQUE_ATTEMPTS = 25;

/** The two modes `generatePrompt` handles — "custom" goes through `generateCustomPrompt` instead */
type RecipeMode = 'basic' | 'advanced';

function resolveIndustry(selection: IndustrySelection, rand: RandomFn): Industry {
  if (selection === 'all') {
    const index = Math.min(Math.floor(rand() * ALL_INDUSTRIES.length), ALL_INDUSTRIES.length - 1);
    return ALL_INDUSTRIES[index];
  }
  return selection;
}

function isFullyLocked(industry: Industry, mode: RecipeMode, locks: FieldLocks): boolean {
  const requiredKeys = lockableFieldKeysByMode[industry][mode];
  return requiredKeys.length > 0 && requiredKeys.every((key) => locks[key] !== undefined);
}

let nextId = 0;

/**
 * Generates a natural-language creative brief for the selected industry.
 * `history` dedupes combinations across calls — pass the same instance across
 * a session so the 100-generation no-repeat rule (see GenerationHistory) applies.
 * `locksByIndustry` reuses the locked seed-array index for any field the caller
 * has locked, scoped per industry since field keys only make sense within one
 * industry's recipe. If every field for the requested mode is locked, generation
 * is blocked and a "blocked" outcome is returned instead.
 */
export function generatePrompt(
  selection: IndustrySelection,
  mode: RecipeMode,
  history: GenerationHistory,
  rand: RandomFn = Math.random,
  locksByIndustry: LocksByIndustry = {}
): GenerateOutcome {
  const industry = resolveIndustry(selection, rand);
  const locks = locksByIndustry[industry] ?? {};

  if (isFullyLocked(industry, mode, locks)) {
    return {
      status: 'blocked',
      industry,
      message: 'Every field is locked — unlock at least one field to generate.',
    };
  }

  const buildRecipe = recipes[industry];
  let result = buildRecipe(rand, locks);

  if (history.isExhausted(industry, result.comboSpaceSize)) {
    history.reset(industry);
  } else {
    let attempts = 0;
    while (history.hasSeen(industry, result.comboKey) && attempts < MAX_UNIQUE_ATTEMPTS) {
      result = buildRecipe(rand, locks);
      attempts += 1;
    }
  }

  history.record(industry, result.comboKey);

  const segments = mode === 'basic' ? result.basicSegments : result.advancedSegments;

  nextId += 1;
  const generated: GeneratedPromptResult = {
    id: `prompt-${nextId}`,
    industry,
    mode,
    deliverable: result.deliverable,
    output: segmentsToText(segments),
    segments,
  };

  return { status: 'ok', result: generated };
}

/**
 * Generates a creative brief from a user-built custom formula — only the selected fields
 * are drawn from, assembled via `buildCustomSegments` in the industry's fixed grammar order.
 */
export function generateCustomPrompt(
  industry: Industry,
  fieldKeys: readonly string[],
  rand: RandomFn = Math.random
): GeneratedPromptResult {
  const { deliverable, segments } = buildCustomSegments(industry, fieldKeys, rand);

  nextId += 1;
  return {
    id: `prompt-${nextId}`,
    industry,
    mode: 'custom',
    deliverable,
    output: segmentsToText(segments),
    segments,
  };
}

export { GenerationHistory } from './history';
export { deliverableLabelsByIndustry, lockableFieldKeysByMode } from './recipes';
export { availableCustomFields } from './custom-recipe';
export type { CustomFieldOption } from './custom-recipe';
export {
  SHARED_FIELD_KEYS,
  EMPTY_LOCK_STATE,
  toggleFieldLock,
  isFieldLocked,
  clearScopedLocks,
  mergedLocksFor,
  buildLocksByIndustry,
  effectiveSelection,
  handleIndustryChange,
} from './lock-state';
export type { FieldLockState } from './lock-state';
export {
  EMPTY_CUSTOM_FORMULA_STATE,
  setFormulaIndustry,
  addFieldKey,
  removeFieldKey,
  resetFormula,
  loadFormula,
} from './custom-formula-state';
export type { CustomFormulaState } from './custom-formula-state';
export type {
  FieldLocks,
  GenerateOutcome,
  GeneratedPromptResult,
  GeneratorMode,
  IndustrySelection,
  LocksByIndustry,
  PromptSegment,
  RecipeResult,
} from './types';
export type { RandomFn } from './random';
