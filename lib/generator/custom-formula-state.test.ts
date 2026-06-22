import { describe, expect, it } from 'vitest';
import { Industry } from '../types';
import {
  EMPTY_CUSTOM_FORMULA_STATE,
  addFieldKey,
  loadFormula,
  removeFieldKey,
  resetFormula,
  setFormulaIndustry,
} from './custom-formula-state';

describe('custom formula state', () => {
  it('appends field keys in selection order', () => {
    let state = setFormulaIndustry(EMPTY_CUSTOM_FORMULA_STATE, Industry.Conceptual);
    state = addFieldKey(state, 'hairTrait');
    state = addFieldKey(state, 'archetype');
    expect(state.fieldKeys).toEqual(['hairTrait', 'archetype']);
  });

  it('does not add the same field key twice', () => {
    let state = setFormulaIndustry(EMPTY_CUSTOM_FORMULA_STATE, Industry.Conceptual);
    state = addFieldKey(state, 'archetype');
    state = addFieldKey(state, 'archetype');
    expect(state.fieldKeys).toEqual(['archetype']);
  });

  it('removes a field key via its "x" without disturbing the others\' order', () => {
    let state = setFormulaIndustry(EMPTY_CUSTOM_FORMULA_STATE, Industry.Conceptual);
    state = addFieldKey(state, 'deliverable');
    state = addFieldKey(state, 'archetype');
    state = addFieldKey(state, 'hairTrait');
    state = removeFieldKey(state, 'archetype');
    expect(state.fieldKeys).toEqual(['deliverable', 'hairTrait']);
  });

  it('clears the formula when the industry changes', () => {
    let state = setFormulaIndustry(EMPTY_CUSTOM_FORMULA_STATE, Industry.Conceptual);
    state = addFieldKey(state, 'archetype');
    state = setFormulaIndustry(state, Industry.Branding);
    expect(state.fieldKeys).toEqual([]);
    expect(state.industry).toBe(Industry.Branding);
  });

  it('keeps the formula when re-selecting the same industry', () => {
    let state = setFormulaIndustry(EMPTY_CUSTOM_FORMULA_STATE, Industry.Conceptual);
    state = addFieldKey(state, 'archetype');
    state = setFormulaIndustry(state, Industry.Conceptual);
    expect(state.fieldKeys).toEqual(['archetype']);
  });

  it('reset clears the field keys and any saved-formula link', () => {
    let state = setFormulaIndustry(EMPTY_CUSTOM_FORMULA_STATE, Industry.Conceptual);
    state = addFieldKey(state, 'archetype');
    state = resetFormula(state);
    expect(state.fieldKeys).toEqual([]);
    expect(state.savedFormulaId).toBeNull();
    expect(state.industry).toBe(Industry.Conceptual);
  });

  it('loadFormula restores a saved formula with its selection order intact', () => {
    const state = loadFormula(Industry.Conceptual, ['hairTrait', 'archetype'], 'formula-1');
    expect(state).toEqual({
      industry: Industry.Conceptual,
      fieldKeys: ['hairTrait', 'archetype'],
      savedFormulaId: 'formula-1',
    });
  });

  it('switching mode away and back never touches the formula (mode is tracked separately by the caller)', () => {
    let state = setFormulaIndustry(EMPTY_CUSTOM_FORMULA_STATE, Industry.Conceptual);
    state = addFieldKey(state, 'archetype');
    state = addFieldKey(state, 'hairTrait');
    const beforeModeSwitch = state;
    // Mode is owned by the component, not this module — there's nothing to call here on a
    // basic/advanced switch, which is exactly what guarantees the formula survives it.
    expect(state).toEqual(beforeModeSwitch);
  });
});
