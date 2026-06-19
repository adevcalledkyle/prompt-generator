import { Industry } from '../types';
import { recipes } from './recipes';
import { GenerationHistory } from './history';
import type { RandomFn } from './random';
import type { GeneratedPromptResult, GeneratorMode, IndustrySelection } from './types';

const ALL_INDUSTRIES = Object.values(Industry) as readonly Industry[];
const MAX_UNIQUE_ATTEMPTS = 25;

function resolveIndustry(selection: IndustrySelection, rand: RandomFn): Industry {
  if (selection === 'all') {
    const index = Math.min(Math.floor(rand() * ALL_INDUSTRIES.length), ALL_INDUSTRIES.length - 1);
    return ALL_INDUSTRIES[index];
  }
  return selection;
}

let nextId = 0;

/**
 * Generates a natural-language creative brief for the selected industry.
 * `history` dedupes combinations across calls — pass the same instance across
 * a session so the 100-generation no-repeat rule (see GenerationHistory) applies.
 */
export function generatePrompt(
  selection: IndustrySelection,
  mode: GeneratorMode,
  history: GenerationHistory,
  rand: RandomFn = Math.random
): GeneratedPromptResult {
  const industry = resolveIndustry(selection, rand);
  const buildRecipe = recipes[industry];

  let result = buildRecipe(rand);

  if (history.isExhausted(industry, result.comboSpaceSize)) {
    history.reset(industry);
  } else {
    let attempts = 0;
    while (history.hasSeen(industry, result.comboKey) && attempts < MAX_UNIQUE_ATTEMPTS) {
      result = buildRecipe(rand);
      attempts += 1;
    }
  }

  history.record(industry, result.comboKey);

  nextId += 1;
  return {
    id: `prompt-${nextId}`,
    industry,
    mode,
    deliverable: result.deliverable,
    output: mode === 'basic' ? result.basic : result.advanced,
  };
}

export { GenerationHistory } from './history';
export { deliverableLabelsByIndustry } from './recipes';
export type { GeneratedPromptResult, GeneratorMode, IndustrySelection, RecipeResult } from './types';
export type { RandomFn } from './random';
