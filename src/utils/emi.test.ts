import { describe, expect, it } from 'vitest'
import { calculateEmi } from './emi'

describe('calculateEmi', () => {
  it('₹10L at 10% for 20 years', () => {
    const result = calculateEmi(10_00_000, 10, 240)
    expect(result.monthlyEmi).toBeCloseTo(9650.22, 2)
    expect(result.totalPayment).toBeCloseTo(23_16_051.95, 1)
    expect(result.totalInterest).toBeCloseTo(result.totalPayment - 10_00_000, 6)
  })

  it('₹1L at 12% for 12 months', () => {
    const result = calculateEmi(1_00_000, 12, 12)
    expect(result.monthlyEmi).toBeCloseTo(8884.88, 2)
    expect(result.totalInterest).toBeCloseTo(6618.55, 1)
  })

  it('splits the amount equally at 0%', () => {
    const result = calculateEmi(1_20_000, 0, 12)
    expect(result.monthlyEmi).toBe(10_000)
    expect(result.totalInterest).toBe(0)
    expect(result.totalPayment).toBe(1_20_000)
  })

  it('gives exactly zero interest at 0% even when the split is uneven', () => {
    const result = calculateEmi(5_00_000, 0, 60)
    expect(result.totalInterest).toBe(0)
    expect(result.totalPayment).toBe(5_00_000)
  })

  it('works for a one-month loan', () => {
    expect(calculateEmi(1000, 12, 1).monthlyEmi).toBeCloseTo(1010, 6)
  })

  it('throws on invalid values', () => {
    expect(() => calculateEmi(0, 10, 12)).toThrow()
    expect(() => calculateEmi(1000, -1, 12)).toThrow()
    expect(() => calculateEmi(1000, 10, 0)).toThrow()
  })
})
