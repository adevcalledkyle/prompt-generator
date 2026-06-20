import type { FieldOption } from '../types';

export const uiDeliverables: readonly FieldOption[] = [
  { value: 'dashboard', label: 'dashboard' },
  { value: 'app-onboarding-flow', label: 'app onboarding flow' },
  { value: 'landing-page', label: 'landing page' },
  { value: 'design-system', label: 'design system' },
  { value: 'mobile-app', label: 'mobile app' },
];

export const uiPurposeClauses: readonly FieldOption[] = [
  {
    value: 'team-volume-insight',
    label:
      'internal use to help gain insight into the volume of requests handled by each team member and the claim types held',
  },
  {
    value: 'customer-onboarding',
    label: 'customer-facing use to guide new users through setting up their account',
  },
  {
    value: 'sales-pipeline',
    label: 'internal use to help the sales team track deals moving through the pipeline',
  },
  {
    value: 'inventory-tracking',
    label: 'internal use to help warehouse staff track stock levels across locations',
  },
];
