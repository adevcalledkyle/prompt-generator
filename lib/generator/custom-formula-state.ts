import type { Industry } from '../types';

export interface CustomFormulaState {
  readonly industry: Industry | null;
  /** Selected field keys in the order the user picked them — display order, not generation order */
  readonly fieldKeys: readonly string[];
  /** Set when this formula was loaded from a saved formula, so Save overwrites it instead of creating a new one */
  readonly savedFormulaId: string | null;
}

export const EMPTY_CUSTOM_FORMULA_STATE: CustomFormulaState = {
  industry: null,
  fieldKeys: [],
  savedFormulaId: null,
};

/** Field keys are only meaningful within one industry — switching industry starts the formula over */
export function setFormulaIndustry(state: CustomFormulaState, industry: Industry): CustomFormulaState {
  if (state.industry === industry) {
    return state;
  }
  return { industry, fieldKeys: [], savedFormulaId: null };
}

export function addFieldKey(state: CustomFormulaState, key: string): CustomFormulaState {
  if (state.fieldKeys.includes(key)) {
    return state;
  }
  return { ...state, fieldKeys: [...state.fieldKeys, key] };
}

export function removeFieldKey(state: CustomFormulaState, key: string): CustomFormulaState {
  return { ...state, fieldKeys: state.fieldKeys.filter((existing) => existing !== key) };
}

export function resetFormula(state: CustomFormulaState): CustomFormulaState {
  return { ...state, fieldKeys: [], savedFormulaId: null };
}

export function loadFormula(
  industry: Industry,
  fieldKeys: readonly string[],
  savedFormulaId: string
): CustomFormulaState {
  return { industry, fieldKeys: [...fieldKeys], savedFormulaId };
}
