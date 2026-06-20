import type { FieldOption } from '../types';

export const conceptualDeliverables: readonly FieldOption[] = [
  { value: 'prop', label: 'prop' },
  { value: 'creature', label: 'creature' },
  { value: 'vehicle', label: 'vehicle' },
  { value: 'environment', label: 'environment' },
  { value: 'character', label: 'character' },
  { value: 'architectural-concept', label: 'architectural concept' },
];

export const conceptualArchetypes: readonly FieldOption[] = [
  { value: 'pirate', label: 'pirate' },
  { value: 'knight', label: 'knight' },
  { value: 'astronaut', label: 'astronaut' },
  { value: 'wizard', label: 'wizard' },
  { value: 'bounty-hunter', label: 'bounty hunter' },
  { value: 'explorer', label: 'explorer' },
];

export const conceptualBuildTraits: readonly FieldOption[] = [
  { value: 'tall', label: 'tall' },
  { value: 'fat', label: 'fat' },
  { value: 'stocky', label: 'stocky' },
  { value: 'lean', label: 'lean' },
  { value: 'hulking', label: 'hulking' },
];

export const conceptualHairTraits: readonly FieldOption[] = [
  { value: 'blonde', label: 'blonde hair' },
  { value: 'dark-hair', label: 'dark hair' },
  { value: 'red-hair', label: 'red hair' },
  { value: 'bald', label: 'a bald head' },
  { value: 'silver-hair', label: 'silver hair' },
];
