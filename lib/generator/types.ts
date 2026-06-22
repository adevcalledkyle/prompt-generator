import type { Industry } from '../types';

export type GeneratorMode = 'basic' | 'advanced' | 'custom';

export type IndustrySelection = Industry | 'all';

/**
 * A piece of an assembled sentence. "text" segments are fixed grammar/connectors
 * and are never lockable. "field" segments are sourced from a seed-data array and
 * can be locked in place across regenerations.
 */
export type PromptSegment =
  | { readonly type: 'text'; readonly text: string }
  | { readonly type: 'field'; readonly key: string; readonly text: string; readonly index: number };

/** Maps a field key (e.g. "deliverable") to the seed-array index locked in place */
export type FieldLocks = Readonly<Record<string, number>>;

/** Per-industry lock state, since field keys are only meaningful within one industry's recipe */
export type LocksByIndustry = Readonly<Partial<Record<Industry, FieldLocks>>>;

export interface RecipeResult {
  /** The deliverable noun used in the sentence, e.g. "logo" or "2d ginger cat" */
  readonly deliverable: string;
  readonly basicSegments: readonly PromptSegment[];
  readonly advancedSegments: readonly PromptSegment[];
  /** Identifies the exact combination of random picks used to build this result */
  readonly comboKey: string;
  /** Total number of unique combinations this industry's recipe can produce */
  readonly comboSpaceSize: number;
}

export interface GeneratedPromptResult {
  readonly id: string;
  readonly industry: Industry;
  readonly mode: GeneratorMode;
  readonly deliverable: string;
  readonly output: string;
  readonly segments: readonly PromptSegment[];
}

export type GenerateOutcome =
  | { readonly status: 'ok'; readonly result: GeneratedPromptResult }
  | { readonly status: 'blocked'; readonly industry: Industry; readonly message: string };
