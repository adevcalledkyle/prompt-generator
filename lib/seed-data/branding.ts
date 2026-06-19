import type { FieldOption } from '../types';

export const brandingDeliverables: readonly FieldOption[] = [
  { value: 'logo', label: 'logo' },
  { value: 'brandmark', label: 'brandmark' },
  { value: 'wordmark', label: 'wordmark' },
  { value: 'visual-identity', label: 'visual identity' },
  { value: 'brand-guidelines', label: 'set of brand guidelines' },
];

// {colour} is replaced with a colour label when the clause is assembled
export const brandingApplicationClauses: readonly FieldOption[] = [
  { value: 'sportswear', label: 'applied on sportswear coloured {colour}' },
  { value: 'packaging', label: 'applied across packaging coloured {colour}' },
  { value: 'signage', label: 'applied on storefront signage coloured {colour}' },
  { value: 'stationery', label: 'applied across stationery coloured {colour}' },
  { value: 'vehicle-livery', label: 'applied on vehicle livery coloured {colour}' },
];
