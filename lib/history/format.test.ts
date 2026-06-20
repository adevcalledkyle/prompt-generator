import { describe, expect, it } from 'vitest';
import { formatDurationLabel } from './format';

describe('formatDurationLabel', () => {
  it('shows seconds when the duration is under a minute', () => {
    expect(formatDurationLabel(15)).toBe('15 sec');
  });

  it('shows minutes once the duration reaches a minute or more', () => {
    expect(formatDurationLabel(60)).toBe('1min');
    expect(formatDurationLabel(900)).toBe('15min');
  });
});
