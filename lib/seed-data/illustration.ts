import type { FieldOption } from '../types';

export const illustrationDeliverables: readonly FieldOption[] = [
  { value: 'childrens-book', label: "children's book" },
  { value: 'spot-illustration', label: 'spot illustration' },
  { value: 'editorial-illustration', label: 'editorial illustration' },
  { value: 'character-design-sheet', label: 'character design sheet' },
  { value: 'surface-pattern', label: 'surface pattern' },
];

export const illustrationThemes: readonly FieldOption[] = [
  { value: 'elephants', label: 'elephants' },
  { value: 'foxes', label: 'foxes' },
  { value: 'mermaids', label: 'mermaids' },
  { value: 'dragons', label: 'dragons' },
  { value: 'astronauts', label: 'astronauts' },
  { value: 'pirates', label: 'pirates' },
  { value: 'owls', label: 'owls' },
];

export const illustrationBehaviourClauses: readonly FieldOption[] = [
  {
    value: 'china-shop',
    label: 'attempting to stay quiet and step carefully through a china shop',
  },
  {
    value: 'lost-treasure',
    label: 'searching for a lost treasure map hidden in a jungle',
  },
  { value: 'storm', label: 'sheltering together from a sudden storm' },
  { value: 'lullaby', label: 'drifting off to sleep to a gentle lullaby' },
  { value: 'first-day', label: 'nervously getting ready for their first day of school' },
];
