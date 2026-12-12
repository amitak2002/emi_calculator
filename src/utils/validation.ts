import type { FieldLimits } from '../constants/loanLimits'

export interface NumberRule extends FieldLimits {
  label: string
  formatLimit: (n: number) => string
}

// Lets people type or paste "5,00,000"
export function cleanNumber(text: string) {
  return text.replace(/[,\s]/g, '')
}

// Returns an error message, or null if the value is fine
export function validateNumber(text: string, rule: NumberRule): string | null {
  const cleaned = cleanNumber(text)

  if (cleaned === '') return `${rule.label} is required`
  if (cleaned.startsWith('-')) return `${rule.label} cannot be negative`

  // Digits with an optional decimal part. Rejects things like "1e5", "5." and "abc"
  if (!/^\d+(\.\d+)?$/.test(cleaned)) return 'Enter a valid number'

  const decimals = cleaned.split('.')[1]?.length ?? 0
  if (decimals > rule.maxDecimals) {
    return rule.maxDecimals === 0
      ? `${rule.label} must be a whole number`
      : `Use at most ${rule.maxDecimals} decimal places`
  }

  const value = Number(cleaned)
  const name = rule.label.toLowerCase()
  if (value < rule.min) return `Minimum ${name} is ${rule.formatLimit(rule.min)}`
  if (value > rule.max) return `Maximum ${name} is ${rule.formatLimit(rule.max)}`

  return null
}
