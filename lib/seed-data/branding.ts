import type { FieldOption } from '../types';

export const brandingDeliverables: readonly FieldOption[] = [
  { value: 'logo', label: 'logo' },
  { value: 'brandmark', label: 'brandmark' },
  { value: 'wordmark', label: 'wordmark' },
  { value: 'visual-identity', label: 'visual identity' },
  { value: 'brand-guidelines', label: 'set of brand guidelines' },
];

// A colour label is appended ("... coloured {colour}") when the clause is assembled
export const brandingApplicationClauses: readonly FieldOption[] = [
  { value: 'sportswear', label: 'applied on sportswear' },
  { value: 'packaging', label: 'applied across packaging' },
  { value: 'signage', label: 'applied on storefront signage' },
  { value: 'stationery', label: 'applied across stationery' },
  { value: 'vehicle-livery', label: 'applied on vehicle livery' },
];
