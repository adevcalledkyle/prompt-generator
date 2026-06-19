import type { Industry } from '../types';

export type GeneratorMode = 'basic' | 'advanced';

export type IndustrySelection = Industry | 'all';

export interface RecipeResult {
  /** The deliverable noun used in the sentence, e.g. "logo" or "2d ginger cat" */
  readonly deliverable: string;
  readonly basic: string;
  readonly advanced: string;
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
}
