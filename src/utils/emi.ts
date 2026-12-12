export interface EmiResult {
  monthlyEmi: number
  totalInterest: number
  totalPayment: number
  principal: number
}

// EMI = P × r × (1 + r)^n / ((1 + r)^n − 1)
// P = loan amount, r = monthly interest rate, n = number of months
export function calculateEmi(principal: number, annualRate: number, months: number): EmiResult {
  if (principal <= 0 || months <= 0 || annualRate < 0) {
    throw new Error('Invalid loan values')
  }

  // The formula divides by zero at 0%, so just split the amount equally
  if (annualRate === 0) {
    return { monthlyEmi: principal / months, totalInterest: 0, totalPayment: principal, principal }
  }

  const r = annualRate / 12 / 100
  const growth = Math.pow(1 + r, months)
  const monthlyEmi = (principal * r * growth) / (growth - 1)
  const totalPayment = monthlyEmi * months

  return { monthlyEmi, totalInterest: totalPayment - principal, totalPayment, principal }
}
