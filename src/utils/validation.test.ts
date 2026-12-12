import { describe, expect, it } from 'vitest'
import { cleanNumber, validateNumber, type NumberRule } from './validation'

const amountRule: NumberRule = {
  label: 'Loan amount',
  min: 1000,
  max: 1_00_00_000,
  step: 100,
  maxDecimals: 2,
  formatLimit: (n) => `₹${n}`,
}

const monthsRule: NumberRule = {
  label: 'Tenure',
  min: 1,
  max: 360,
  step: 1,
  maxDecimals: 0,
  formatLimit: (n) => (n === 1 ? '1 month' : `${n} months`),
}

describe('validateNumber', () => {
  it.each([
    ['500000', 500000],
    ['5,00,000', 500000],
    [' 25000 ', 25000],
    ['1000.50', 1000.5],
  ])('accepts %j', (text, expected) => {
    expect(validateNumber(text, amountRule)).toBeNull()
    expect(Number(cleanNumber(text))).toBe(expected)
  })

  it.each([
    ['', 'Loan amount is required'],
    ['   ', 'Loan amount is required'],
    ['-5000', 'Loan amount cannot be negative'],
    ['abc', 'Enter a valid number'],
    ['12abc', 'Enter a valid number'],
    ['1e5', 'Enter a valid number'],
    ['5000.', 'Enter a valid number'],
    ['1.2.3', 'Enter a valid number'],
    ['5000.123', 'Use at most 2 decimal places'],
    ['999', 'Minimum loan amount is ₹1000'],
    ['100000001', 'Maximum loan amount is ₹10000000'],
  ])('rejects %j', (text, error) => {
    expect(validateNumber(text, amountRule)).toBe(error)
  })

  it('needs a whole number when no decimals are allowed', () => {
    expect(validateNumber('12.5', monthsRule)).toBe('Tenure must be a whole number')
  })

  it('accepts the min and max themselves', () => {
    expect(validateNumber('1', monthsRule)).toBeNull()
    expect(validateNumber('360', monthsRule)).toBeNull()
  })

  it('rejects zero when the minimum is 1', () => {
    expect(validateNumber('0', monthsRule)).toBe('Minimum tenure is 1 month')
  })
})
