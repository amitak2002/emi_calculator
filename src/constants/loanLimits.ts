export interface FieldLimits {
  min: number
  max: number
  step: number
  maxDecimals: number
}

export const LOAN_LIMITS = {
  amount: { min: 1000, max: 1_00_00_000, step: 100, maxDecimals: 2 },
  // 0% is allowed for "no-cost EMI" loans
  rate: { min: 0, max: 36, step: 0.05, maxDecimals: 2 },
  tenureYears: { min: 1, max: 30, step: 1, maxDecimals: 0 },
  tenureMonths: { min: 1, max: 360, step: 1, maxDecimals: 0 },
}
