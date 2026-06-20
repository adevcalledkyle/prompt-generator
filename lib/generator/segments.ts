import type { PromptSegment } from './types';

export function text(value: string): PromptSegment {
  return { type: 'text', text: value };
}

export function field(key: string, value: string, index: number): PromptSegment {
  return { type: 'field', key, text: value, index };
}

export function segmentsToText(segments: readonly PromptSegment[]): string {
  return segments.map((segment) => segment.text).join('');
}
