import { useState } from 'react'
import { LOAN_LIMITS } from '../constants/loanLimits'
import { calculateEmi } from '../utils/emi'
import { formatCurrency, pluralize } from '../utils/format'
import { cleanNumber, validateNumber, type NumberRule } from '../utils/validation'

export type TenureUnit = 'years' | 'months'
export type LoanField = 'amount' | 'rate' | 'tenure'

const amountRule: NumberRule = { ...LOAN_LIMITS.amount, label: 'Loan amount', formatLimit: formatCurrency }
const rateRule: NumberRule = { ...LOAN_LIMITS.rate, label: 'Interest rate', formatLimit: (n) => `${n}%` }
const yearsRule: NumberRule = { ...LOAN_LIMITS.tenureYears, label: 'Tenure', formatLimit: (n) => pluralize(n, 'year') }
const monthsRule: NumberRule = { ...LOAN_LIMITS.tenureMonths, label: 'Tenure', formatLimit: (n) => pluralize(n, 'month') }

const emptyForm = { amount: '', rate: '', tenure: '' }
const nothingTouched = { amount: false, rate: false, tenure: false }

export function useEmiCalculator() {
  const [values, setValues] = useState(emptyForm)
  const [touched, setTouched] = useState(nothingTouched)
  const [tenureUnit, setTenureUnit] = useState<TenureUnit>('years')

  const amountError = validateNumber(values.amount, amountRule)
  const rateError = validateNumber(values.rate, rateRule)
  const tenureError = validateNumber(values.tenure, tenureUnit === 'years' ? yearsRule : monthsRule)

  const amount = amountError ? null : Number(cleanNumber(values.amount))
  const rate = rateError ? null : Number(cleanNumber(values.rate))
  const tenure = tenureError ? null : Number(cleanNumber(values.tenure))
  const months = tenure === null ? null : tenureUnit === 'years' ? tenure * 12 : tenure

  const result = amount !== null && rate !== null && months !== null ? calculateEmi(amount, rate, months) : null

  // Only show a field's error after the user leaves it,
  // so the form doesn't turn red while they are still typing
  const errors = {
    amount: touched.amount ? amountError : null,
    rate: touched.rate ? rateError : null,
    tenure: touched.tenure ? tenureError : null,
  }
  const hasErrors = Boolean(errors.amount || errors.rate || errors.tenure)

  function setField(field: LoanField, value: string) {
    setValues((prev) => ({ ...prev, [field]: value }))
  }

  function touchField(field: LoanField) {
    setTouched((prev) => ({ ...prev, [field]: true }))
  }

  // Convert the tenure so the loan stays the same, e.g. 5 years -> 60 months
  function changeTenureUnit(unit: TenureUnit) {
    if (unit === tenureUnit) return

    if (months !== null) {
      const converted = unit === 'months' ? months : Math.max(1, Math.round(months / 12))
      setField('tenure', String(converted))
    }
    setTenureUnit(unit)
  }

  function reset() {
    setValues(emptyForm)
    setTouched(nothingTouched)
    setTenureUnit('years')
  }

  return {
    values,
    errors,
    hasErrors,
    tenureUnit,
    amount,
    months,
    result,
    setField,
    touchField,
    changeTenureUnit,
    reset,
  }
}
