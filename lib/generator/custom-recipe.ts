import type { Industry } from '../types';
import { customFieldDefs, customVerbByIndustry } from './custom-fields';
import { article, capitalize, type RandomFn } from './random';
import { text } from './segments';
import type { PromptSegment } from './types';

export interface CustomFieldOption {
  readonly key: string;
  readonly label: string;
  readonly isAnchor: boolean;
}

/** The selectable data types for an industry's custom formula builder, in canonical order */
export function availableCustomFields(industry: Industry): readonly CustomFieldOption[] {
  return customFieldDefs[industry].map((def) => ({
    key: def.key,
    label: def.displayLabel,
    isAnchor: def.isAnchor,
  }));
}

export interface CustomRecipeResult {
  readonly deliverable: string;
  readonly segments: readonly PromptSegment[];
}

/**
 * Assembles a grammatical sentence from a user-chosen subset of an industry's fields.
 * `selectedKeys` order doesn't matter — fields are always resolved and joined in the
 * industry's fixed canonical order (see `customFieldDefs`), so output stays grammatical
 * no matter what order the user picked them in. Falls back to a generic anchor noun
 * ("a design") if the industry's anchor field wasn't selected.
 */
export function buildCustomSegments(
  industry: Industry,
  selectedKeys: readonly string[],
  rand: RandomFn
): CustomRecipeResult {
  const defs = customFieldDefs[industry];
  const selected = new Set(selectedKeys);
  const verb = customVerbByIndustry[industry];
  const anchorDef = defs.find((def) => def.isAnchor);

  const segments: PromptSegment[] = [];
  let deliverable = 'design';

  if (anchorDef && selected.has(anchorDef.key)) {
    const resolved = anchorDef.resolve(rand);
    deliverable = resolved.label;
    segments.push(text(`${capitalize(verb)} ${article(resolved.label)} `), ...resolved.segments);
  } else {
    segments.push(text(`${capitalize(verb)} a design`));
  }

  for (const def of defs) {
    if (def.isAnchor || !selected.has(def.key)) {
      continue;
    }
    const resolved = def.resolve(rand);
    segments.push(text(', '), ...resolved.segments);
  }

  segments.push(text('.'));

  return { deliverable, segments };
}
