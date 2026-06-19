import { Industry } from '../types';
import type { FieldLocks, IndustrySelection, LocksByIndustry } from './types';

const ALL_INDUSTRIES = Object.values(Industry) as readonly Industry[];

/**
 * Field keys backed by a seed-data array that's shared verbatim across multiple
 * industries' recipes (businessType → businessTypes, audience → targetAudienceOptions).
 * Locking one of these represents locking "the client" / "the target audience" as a
 * concept, not a value scoped to one industry — so unlike other fields, locking them
 * doesn't pin the industry, and they survive an industry switch.
 */
export const SHARED_FIELD_KEYS: ReadonlySet<string> = new Set(['businessType', 'audience']);

export interface FieldLockState {
  /** Locks for shared keys (client/target) — industry-agnostic, never cleared by navigation */
  readonly sharedLocks: FieldLocks;
  /** Locks for industry-scoped keys (deliverable, style, etc.) — only meaningful for `lockedIndustry` */
  readonly industryScopedLocks: FieldLocks;
  /** The industry the current scoped locks belong to, or null if none are set */
  readonly lockedIndustry: Industry | null;
}

export const EMPTY_LOCK_STATE: FieldLockState = {
  sharedLocks: {},
  industryScopedLocks: {},
  lockedIndustry: null,
};

function withoutKey(record: FieldLocks, key: string): FieldLocks {
  return Object.fromEntries(Object.entries(record).filter(([entryKey]) => entryKey !== key));
}

/** Toggles a field's lock, applying the shared-vs-scoped pinning rules described above. */
export function toggleFieldLock(
  state: FieldLockState,
  industry: Industry,
  key: string,
  index: number
): FieldLockState {
  if (SHARED_FIELD_KEYS.has(key)) {
    const isLocked = state.sharedLocks[key] !== undefined;
    return {
      ...state,
      sharedLocks: isLocked ? withoutKey(state.sharedLocks, key) : { ...state.sharedLocks, [key]: index },
    };
  }

  const isLocked = state.lockedIndustry === industry && state.industryScopedLocks[key] !== undefined;
  if (isLocked) {
    const nextScoped = withoutKey(state.industryScopedLocks, key);
    const stillPinned = Object.keys(nextScoped).length > 0;
    return { ...state, industryScopedLocks: nextScoped, lockedIndustry: stillPinned ? industry : null };
  }

  const scopedBase = state.lockedIndustry === industry ? state.industryScopedLocks : {};
  return { ...state, lockedIndustry: industry, industryScopedLocks: { ...scopedBase, [key]: index } };
}

export function isFieldLocked(state: FieldLockState, industry: Industry, key: string): boolean {
  if (SHARED_FIELD_KEYS.has(key)) {
    return state.sharedLocks[key] !== undefined;
  }
  return state.lockedIndustry === industry && state.industryScopedLocks[key] !== undefined;
}

/** Clears industry-scoped locks and releases the pin — called when the user explicitly changes industry. */
export function clearScopedLocks(state: FieldLockState): FieldLockState {
  if (state.lockedIndustry === null) {
    return state;
  }
  return { ...state, industryScopedLocks: {}, lockedIndustry: null };
}

/** The combined lock payload `generatePrompt` should use if `industry` is the one being generated. */
export function mergedLocksFor(state: FieldLockState, industry: Industry): FieldLocks {
  const scoped = state.lockedIndustry === industry ? state.industryScopedLocks : {};
  return { ...state.sharedLocks, ...scoped };
}

/** Combined lock payload for every industry, ready to pass straight into `generatePrompt`. */
export function buildLocksByIndustry(state: FieldLockState): LocksByIndustry {
  return Object.fromEntries(ALL_INDUSTRIES.map((industry) => [industry, mergedLocksFor(state, industry)]));
}

/**
 * What selection to actually hand to `generatePrompt`. A concrete selection always wins;
 * "all" stays pinned to `lockedIndustry` (if a scoped field is locked) instead of
 * re-randomizing across industries.
 */
export function effectiveSelection(state: FieldLockState, selection: IndustrySelection): IndustrySelection {
  if (selection !== 'all') {
    return selection;
  }
  return state.lockedIndustry ?? 'all';
}

/**
 * Call when the industry selector changes. Manually moving to a different concrete
 * industry abandons the current pin and clears its scoped locks; moving to "all" or
 * re-selecting the already-pinned industry leaves locks untouched.
 */
export function handleIndustryChange(state: FieldLockState, newSelection: IndustrySelection): FieldLockState {
  if (newSelection !== 'all' && state.lockedIndustry !== null && newSelection !== state.lockedIndustry) {
    return clearScopedLocks(state);
  }
  return state;
}
