import type { FieldOption } from '../types';
import { Industry } from '../types';

export const industries: readonly FieldOption[] = [
  { value: Industry.Branding, label: 'Branding' },
  { value: Industry.Graphic, label: 'Graphic' },
  { value: Industry.Editorial, label: 'Editorial' },
  { value: Industry.UI, label: 'UI' },
  { value: Industry.Motion, label: 'Motion' },
  { value: Industry.Animation, label: 'Animation' },
  { value: Industry.Illustration, label: 'Illustration' },
  { value: Industry.Conceptual, label: 'Conceptual' },
];

export function industryLabel(industry: Industry): string {
  return industries.find((option) => option.value === industry)?.label ?? industry;
}
