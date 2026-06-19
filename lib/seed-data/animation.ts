import type { FieldOption } from '../types';

export const animationDimensions: readonly FieldOption[] = [
  { value: '2d', label: '2d' },
  { value: '3d', label: '3d' },
];

export const animationSubjects: readonly FieldOption[] = [
  { value: 'cat', label: 'cat' },
  { value: 'dog', label: 'dog' },
  { value: 'fox', label: 'fox' },
  { value: 'rabbit', label: 'rabbit' },
  { value: 'beagle', label: 'beagle' },
  { value: 'duck', label: 'duck' },
  { value: 'mouse', label: 'mouse' },
  { value: 'crow', label: 'crow' },
];

export const animationColourTraits: readonly FieldOption[] = [
  { value: 'ginger', label: 'ginger' },
  { value: 'black', label: 'black' },
  { value: 'white', label: 'white' },
  { value: 'spotted', label: 'spotted' },
  { value: 'brown', label: 'brown' },
  { value: 'grey', label: 'grey' },
];

// {article} and {target} are filled with a second animation subject (and its
// matching "a"/"an") when the clause is assembled
export const animationActions: readonly FieldOption[] = [
  { value: 'running-from', label: 'running from {article} {target}' },
  { value: 'chasing', label: 'chasing {article} {target}' },
  { value: 'playing-with', label: 'playing with {article} {target}' },
  { value: 'hiding-from', label: 'hiding from {article} {target}' },
  { value: 'racing', label: 'racing {article} {target}' },
];

export const animationSettings: readonly FieldOption[] = [
  { value: 'farm', label: 'on a farm' },
  { value: 'city-street', label: 'through a city street' },
  { value: 'forest', label: 'through a forest' },
  { value: 'backyard', label: 'around a backyard' },
  { value: 'beach', label: 'along a beach' },
];
