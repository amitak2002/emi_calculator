const rupees = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
})

// 500000 -> ₹5,00,000
export function formatCurrency(amount: number) {
  return rupees.format(amount)
}

// 630056 -> ₹6.3L, 10000000 -> ₹1Cr
export function formatCompactCurrency(amount: number) {
  if (amount >= 1_00_00_000) return `₹${twoDecimals(amount / 1_00_00_000)}Cr`
  if (amount >= 1_00_000) return `₹${twoDecimals(amount / 1_00_000)}L`
  if (amount >= 1000) return `₹${twoDecimals(amount / 1000)}K`
  return `₹${Math.round(amount)}`
}

function twoDecimals(n: number) {
  return Number(n.toFixed(2))
}

// 30 -> "2 years 6 months"
export function formatTenure(totalMonths: number) {
  const years = Math.floor(totalMonths / 12)
  const months = totalMonths % 12

  const parts: string[] = []
  if (years > 0) parts.push(pluralize(years, 'year'))
  if (months > 0) parts.push(pluralize(months, 'month'))
  return parts.join(' ')
}

export function pluralize(count: number, word: string) {
  return count === 1 ? `${count} ${word}` : `${count} ${word}s`
}

// Share of the loan amount and of the interest in the total payable, e.g. 79% and 21%.
// Both are rounded together so they always add up to 100.
export function getPercentSplit(principal: number, interest: number) {
  const total = principal + interest
  if (total <= 0) return { principal: '0%', interest: '0%' }

  const principalPercent = Math.round((principal / total) * 100)
  const interestPercent = 100 - principalPercent

  return {
    principal: percentLabel(principalPercent, principal, interest),
    interest: percentLabel(interestPercent, interest, principal),
  }
}

// Avoids showing "0%" or "100%" when the other part isn't actually zero
function percentLabel(percent: number, amount: number, otherAmount: number) {
  if (percent === 0 && amount > 0) return '<1%'
  if (percent === 100 && otherAmount > 0) return '>99%'
  return `${percent}%`
}
