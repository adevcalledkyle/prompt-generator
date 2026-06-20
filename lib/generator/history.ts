import type { Industry } from '../types';

const HISTORY_LIMIT = 100;

interface IndustryHistory {
  readonly seenComboKeys: Set<string>;
  readonly order: string[];
}

/**
 * Tracks generated combinations per industry so the same deliverable/subject/audience
 * combo is not resurfaced within a 100-generation window — unless that industry's
 * total combination space is smaller than 100, in which case repeats become
 * unavoidable once the space is exhausted and are then allowed again.
 */
export class GenerationHistory {
  private readonly byIndustry = new Map<Industry, IndustryHistory>();

  private getOrCreate(industry: Industry): IndustryHistory {
    const existing = this.byIndustry.get(industry);
    if (existing) {
      return existing;
    }
    const created: IndustryHistory = { seenComboKeys: new Set(), order: [] };
    this.byIndustry.set(industry, created);
    return created;
  }

  hasSeen(industry: Industry, comboKey: string): boolean {
    return this.getOrCreate(industry).seenComboKeys.has(comboKey);
  }

  isExhausted(industry: Industry, comboSpaceSize: number): boolean {
    return this.getOrCreate(industry).seenComboKeys.size >= comboSpaceSize;
  }

  record(industry: Industry, comboKey: string): void {
    const history = this.getOrCreate(industry);
    if (history.seenComboKeys.has(comboKey)) {
      return;
    }
    history.seenComboKeys.add(comboKey);
    history.order.push(comboKey);
    if (history.order.length > HISTORY_LIMIT) {
      const oldest = history.order.shift();
      if (oldest !== undefined) {
        history.seenComboKeys.delete(oldest);
      }
    }
  }

  reset(industry: Industry): void {
    this.byIndustry.set(industry, { seenComboKeys: new Set(), order: [] });
  }

  size(industry: Industry): number {
    return this.getOrCreate(industry).seenComboKeys.size;
  }
}
