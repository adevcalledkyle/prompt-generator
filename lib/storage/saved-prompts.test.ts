import { describe, expect, it } from 'vitest';
import { Industry } from '../types';
import type { GeneratedPromptResult } from '../generator';
import {
  createSavedPromptStore,
  toSavedPrompt,
  SAVED_PROMPTS_STORAGE_KEY,
  type StorageLike,
  type SavedPrompt,
} from './saved-prompts';

function createMemoryStorage(): StorageLike {
  const data = new Map<string, string>();
  return {
    getItem: (key) => (data.has(key) ? (data.get(key) as string) : null),
    setItem: (key, value) => {
      data.set(key, value);
    },
  };
}

function fakeResult(overrides: Partial<GeneratedPromptResult> = {}): GeneratedPromptResult {
  return {
    id: 'prompt-1',
    industry: Industry.Branding,
    mode: 'basic',
    deliverable: 'logo',
    output: 'Design a logo for a bakery.',
    segments: [],
    ...overrides,
  };
}

describe('saved prompt storage — saving', () => {
  it('captures industry, prompt text, datetime, and generated-state on save', () => {
    const storage = createMemoryStorage();
    const store = createSavedPromptStore(storage);

    const saved = store.toggle(toSavedPrompt(fakeResult()));

    expect(saved).toHaveLength(1);
    const [entry] = saved;
    expect(entry).toMatchObject({
      id: 'prompt-1',
      industry: Industry.Branding,
      mode: 'basic',
      prompt: 'Design a logo for a bakery.',
      wasGenerated: true,
    });
    expect(Number.isNaN(Date.parse(entry.createdAt))).toBe(false);
  });

  it('persists the exact structure under the storage key, not just in memory', () => {
    const storage = createMemoryStorage();
    const store = createSavedPromptStore(storage);

    store.toggle(toSavedPrompt(fakeResult()));

    const raw = storage.getItem(SAVED_PROMPTS_STORAGE_KEY);
    expect(raw).not.toBeNull();
    const persisted = JSON.parse(raw as string) as readonly SavedPrompt[];
    expect(persisted).toHaveLength(1);
    expect(persisted[0]).toMatchObject({
      id: 'prompt-1',
      industry: Industry.Branding,
      prompt: 'Design a logo for a bakery.',
    });
  });

  it('keeps independently saved prompts separate from one another', () => {
    const storage = createMemoryStorage();
    const store = createSavedPromptStore(storage);

    store.toggle(toSavedPrompt(fakeResult({ id: 'prompt-1' })));
    const afterSecond = store.toggle(
      toSavedPrompt(fakeResult({ id: 'prompt-2', industry: Industry.Motion, output: 'Animate an explainer about brazil.' }))
    );

    expect(afterSecond.map((entry) => entry.id).sort()).toEqual(['prompt-1', 'prompt-2']);
  });
});

describe('saved prompt storage — unsaving', () => {
  it('removes the prompt from storage when the toggle is triggered a second time', () => {
    const storage = createMemoryStorage();
    const store = createSavedPromptStore(storage);
    const candidate = toSavedPrompt(fakeResult());

    store.toggle(candidate);
    expect(store.isSaved(candidate.id)).toBe(true);

    const afterSecondToggle = store.toggle(candidate);

    expect(afterSecondToggle).toHaveLength(0);
    expect(store.isSaved(candidate.id)).toBe(false);

    const persisted = JSON.parse(storage.getItem(SAVED_PROMPTS_STORAGE_KEY) as string);
    expect(persisted).toHaveLength(0);
  });

  it('only removes the targeted prompt, leaving other saved prompts intact', () => {
    const storage = createMemoryStorage();
    const store = createSavedPromptStore(storage);
    const first = toSavedPrompt(fakeResult({ id: 'prompt-1' }));
    const second = toSavedPrompt(fakeResult({ id: 'prompt-2', industry: Industry.Motion }));

    store.toggle(first);
    store.toggle(second);
    const afterRemovingFirst = store.toggle(first);

    expect(afterRemovingFirst.map((entry) => entry.id)).toEqual(['prompt-2']);
    expect(store.isSaved('prompt-1')).toBe(false);
    expect(store.isSaved('prompt-2')).toBe(true);
  });
});
