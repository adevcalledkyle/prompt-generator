import { describe, expect, it } from 'vitest';
import { Industry } from '../types';
import {
  EMPTY_LOCK_STATE,
  buildLocksByIndustry,
  effectiveSelection,
  handleIndustryChange,
  isFieldLocked,
  mergedLocksFor,
  toggleFieldLock,
} from './lock-state';

describe('toggleFieldLock — scoped fields pin the industry', () => {
  it('locking an industry-scoped field pins lockedIndustry to that industry', () => {
    const state = toggleFieldLock(EMPTY_LOCK_STATE, Industry.UI, 'deliverable', 2);
    expect(state.lockedIndustry).toBe(Industry.UI);
    expect(state.industryScopedLocks).toEqual({ deliverable: 2 });
  });

  it('locking a second scoped field for the same industry keeps both', () => {
    let state = toggleFieldLock(EMPTY_LOCK_STATE, Industry.UI, 'deliverable', 2);
    state = toggleFieldLock(state, Industry.UI, 'style', 0);
    expect(state.lockedIndustry).toBe(Industry.UI);
    expect(state.industryScopedLocks).toEqual({ deliverable: 2, style: 0 });
  });

  it('unlocking the only scoped field releases the pin entirely', () => {
    let state = toggleFieldLock(EMPTY_LOCK_STATE, Industry.UI, 'deliverable', 2);
    state = toggleFieldLock(state, Industry.UI, 'deliverable', 2);
    expect(state.lockedIndustry).toBeNull();
    expect(state.industryScopedLocks).toEqual({});
  });

  it('unlocking one of several scoped fields keeps the industry pinned', () => {
    let state = toggleFieldLock(EMPTY_LOCK_STATE, Industry.UI, 'deliverable', 2);
    state = toggleFieldLock(state, Industry.UI, 'style', 0);
    state = toggleFieldLock(state, Industry.UI, 'deliverable', 2); // unlock deliverable
    expect(state.lockedIndustry).toBe(Industry.UI);
    expect(state.industryScopedLocks).toEqual({ style: 0 });
  });
});

describe('toggleFieldLock — shared fields (client/target) never pin', () => {
  it('locking businessType does not set lockedIndustry', () => {
    const state = toggleFieldLock(EMPTY_LOCK_STATE, Industry.UI, 'businessType', 5);
    expect(state.lockedIndustry).toBeNull();
    expect(state.sharedLocks).toEqual({ businessType: 5 });
    expect(state.industryScopedLocks).toEqual({});
  });

  it('locking audience does not set lockedIndustry', () => {
    const state = toggleFieldLock(EMPTY_LOCK_STATE, Industry.Branding, 'audience', 3);
    expect(state.lockedIndustry).toBeNull();
    expect(state.sharedLocks).toEqual({ audience: 3 });
  });

  it('toggling a shared lock back off removes it', () => {
    let state = toggleFieldLock(EMPTY_LOCK_STATE, Industry.UI, 'businessType', 5);
    state = toggleFieldLock(state, Industry.Graphic, 'businessType', 5);
    expect(state.sharedLocks).toEqual({});
  });
});

describe('isFieldLocked', () => {
  it('reports a scoped lock as locked only for the industry it belongs to', () => {
    const state = toggleFieldLock(EMPTY_LOCK_STATE, Industry.UI, 'deliverable', 2);
    expect(isFieldLocked(state, Industry.UI, 'deliverable')).toBe(true);
    expect(isFieldLocked(state, Industry.Branding, 'deliverable')).toBe(false);
  });

  it('reports a shared lock as locked regardless of which industry is asking', () => {
    const state = toggleFieldLock(EMPTY_LOCK_STATE, Industry.UI, 'businessType', 5);
    expect(isFieldLocked(state, Industry.UI, 'businessType')).toBe(true);
    expect(isFieldLocked(state, Industry.Branding, 'businessType')).toBe(true);
  });
});

describe('effectiveSelection — "all" pins to the locked industry', () => {
  it('passes a concrete selection through untouched', () => {
    const state = toggleFieldLock(EMPTY_LOCK_STATE, Industry.UI, 'deliverable', 2);
    expect(effectiveSelection(state, Industry.Branding)).toBe(Industry.Branding);
  });

  it('stays "all" when nothing is pinned', () => {
    expect(effectiveSelection(EMPTY_LOCK_STATE, 'all')).toBe('all');
  });

  it('resolves "all" to the pinned industry once a scoped field is locked (cannot drift to another industry)', () => {
    const state = toggleFieldLock(EMPTY_LOCK_STATE, Industry.UI, 'deliverable', 2);
    expect(effectiveSelection(state, 'all')).toBe(Industry.UI);
  });

  it('does not pin "all" when only a shared field (client/target) is locked', () => {
    const state = toggleFieldLock(EMPTY_LOCK_STATE, Industry.UI, 'businessType', 5);
    expect(effectiveSelection(state, 'all')).toBe('all');
  });
});

describe('handleIndustryChange — clears scoped locks on a genuine industry switch', () => {
  it('clears the scoped lock when explicitly switching to a different industry', () => {
    const locked = toggleFieldLock(EMPTY_LOCK_STATE, Industry.UI, 'deliverable', 2);
    const afterSwitch = handleIndustryChange(locked, Industry.Graphic);
    expect(afterSwitch.lockedIndustry).toBeNull();
    expect(afterSwitch.industryScopedLocks).toEqual({});
  });

  it('returning to the original industry afterwards is not locked anymore', () => {
    const locked = toggleFieldLock(EMPTY_LOCK_STATE, Industry.UI, 'deliverable', 2);
    const afterSwitchAway = handleIndustryChange(locked, Industry.Graphic);
    const afterReturn = handleIndustryChange(afterSwitchAway, Industry.UI);
    expect(isFieldLocked(afterReturn, Industry.UI, 'deliverable')).toBe(false);
  });

  it('does not clear when switching to "all" (preserves the pin)', () => {
    const locked = toggleFieldLock(EMPTY_LOCK_STATE, Industry.UI, 'deliverable', 2);
    const afterSwitch = handleIndustryChange(locked, 'all');
    expect(afterSwitch.lockedIndustry).toBe(Industry.UI);
    expect(afterSwitch.industryScopedLocks).toEqual({ deliverable: 2 });
  });

  it('does not clear when re-selecting the already-pinned industry', () => {
    const locked = toggleFieldLock(EMPTY_LOCK_STATE, Industry.UI, 'deliverable', 2);
    const reselected = handleIndustryChange(locked, Industry.UI);
    expect(reselected).toEqual(locked);
  });

  it('preserves shared (client/target) locks across an industry switch', () => {
    let state = toggleFieldLock(EMPTY_LOCK_STATE, Industry.UI, 'deliverable', 2);
    state = toggleFieldLock(state, Industry.UI, 'businessType', 5);
    const afterSwitch = handleIndustryChange(state, Industry.Branding);
    expect(afterSwitch.sharedLocks).toEqual({ businessType: 5 });
    expect(afterSwitch.lockedIndustry).toBeNull();
  });
});

describe('mergedLocksFor / buildLocksByIndustry', () => {
  it('applies scoped locks only to the pinned industry, shared locks to every industry', () => {
    let state = toggleFieldLock(EMPTY_LOCK_STATE, Industry.UI, 'deliverable', 2);
    state = toggleFieldLock(state, Industry.UI, 'businessType', 5);

    expect(mergedLocksFor(state, Industry.UI)).toEqual({ businessType: 5, deliverable: 2 });
    expect(mergedLocksFor(state, Industry.Branding)).toEqual({ businessType: 5 });

    const byIndustry = buildLocksByIndustry(state);
    expect(byIndustry[Industry.UI]).toEqual({ businessType: 5, deliverable: 2 });
    expect(byIndustry[Industry.Graphic]).toEqual({ businessType: 5 });
    // shared locks apply everywhere even where the recipe doesn't use the key — harmless, since
    // Motion's recipe never reads `businessType` and simply ignores it
    expect(byIndustry[Industry.Motion]).toEqual({ businessType: 5 });
  });
});

describe('end-to-end scenarios from the spec', () => {
  it('UI -> mobile app locked -> "all" generation cannot drift to Branding', () => {
    const state = toggleFieldLock(EMPTY_LOCK_STATE, Industry.UI, 'deliverable', 4 /* "mobile app" */);
    for (let i = 0; i < 10; i += 1) {
      expect(effectiveSelection(state, 'all')).toBe(Industry.UI);
    }
  });

  it('UI -> Graphic with mobile app locked -> returning to UI is unlocked again', () => {
    let state = toggleFieldLock(EMPTY_LOCK_STATE, Industry.UI, 'deliverable', 4);
    expect(isFieldLocked(state, Industry.UI, 'deliverable')).toBe(true);

    state = handleIndustryChange(state, Industry.Graphic);
    state = handleIndustryChange(state, Industry.UI);

    expect(isFieldLocked(state, Industry.UI, 'deliverable')).toBe(false);
  });

  it('locking client/target allows industry to keep changing while the lock is preserved', () => {
    let state = toggleFieldLock(EMPTY_LOCK_STATE, Industry.UI, 'businessType', 5 /* "client" */);

    // industry is free to change without clearing the shared lock
    state = handleIndustryChange(state, Industry.Branding);
    expect(isFieldLocked(state, Industry.Branding, 'businessType')).toBe(true);

    state = handleIndustryChange(state, Industry.Graphic);
    expect(isFieldLocked(state, Industry.Graphic, 'businessType')).toBe(true);

    // "all" is also never pinned by a shared lock alone
    expect(effectiveSelection(state, 'all')).toBe('all');
  });
});
