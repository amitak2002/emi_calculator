import { describe, expect, it } from 'vitest'
import { formatCompactCurrency, formatTenure, getPercentSplit } from './format'

describe('getPercentSplit', () => {
  it('gives whole percentages that add up to 100', () => {
    expect(getPercentSplit(5_00_000, 1_30_056)).toEqual({ principal: '79%', interest: '21%' })
    // Rounding each side on its own would give 51% + 50%
    expect(getPercentSplit(50.5, 49.5)).toEqual({ principal: '51%', interest: '49%' })
  })

  it('shows a tiny share as <1% instead of 0%', () => {
    expect(getPercentSplit(1000, 1)).toEqual({ principal: '>99%', interest: '<1%' })
  })

  it('handles zero', () => {
    expect(getPercentSplit(1000, 0)).toEqual({ principal: '100%', interest: '0%' })
    expect(getPercentSplit(0, 0)).toEqual({ principal: '0%', interest: '0%' })
  })
})

describe('formatCompactCurrency', () => {
  it.each([
    [1000, '₹1K'],
    [6_30_056, '₹6.3L'],
    [30_95_585, '₹30.96L'],
    [1_00_00_000, '₹1Cr'],
    [999, '₹999'],
  ])('%d -> %s', (amount, expected) => {
    expect(formatCompactCurrency(amount)).toBe(expected)
  })
})

describe('formatTenure', () => {
  it.each([
    [7, '7 months'],
    [12, '1 year'],
    [30, '2 years 6 months'],
    [60, '5 years'],
  ])('%d months -> %s', (months, expected) => {
    expect(formatTenure(months)).toBe(expected)
  })
})
