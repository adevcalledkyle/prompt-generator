import type { FieldOption } from '../types';

export const motionDeliverables: readonly FieldOption[] = [
  { value: 'explainer', label: 'explainer' },
  { value: 'title-sequence', label: 'title sequence' },
  { value: 'social-loop', label: 'social loop' },
  { value: 'broadcast-ident', label: 'broadcast ident' },
];

export const motionIssues: readonly FieldOption[] = [
  { value: 'narcotics-trade', label: 'problem with narcotics' },
  { value: 'plastic-pollution', label: 'growing plastic pollution crisis' },
  { value: 'housing-shortage', label: 'shortage of affordable housing' },
  { value: 'deforestation', label: 'rate of deforestation' },
  { value: 'digital-privacy', label: 'erosion of digital privacy' },
  { value: 'water-scarcity', label: 'scarcity of clean water' },
];

export const motionDataClauses: readonly FieldOption[] = [
  {
    value: 'rising-figures',
    label:
      'referencing the key parties known to be involved and the data figures made public that highlight the increase in the issue',
  },
  {
    value: 'recent-statistics',
    label: 'breaking down the recent statistics published by independent researchers',
  },
  {
    value: 'public-response',
    label: 'covering the public response and the policy changes proposed so far',
  },
  {
    value: 'expert-commentary',
    label: 'including expert commentary on what is driving the trend',
  },
];
