import type { TenureUnit } from '../../hooks/useEmiCalculator'
import './TenureUnitToggle.css'

interface TenureUnitToggleProps {
  value: TenureUnit
  onChange: (unit: TenureUnit) => void
}

export function TenureUnitToggle({ value, onChange }: TenureUnitToggleProps) {
  return (
    <div className="unit-toggle" role="group" aria-label="Tenure unit">
      <button
        type="button"
        className="unit-toggle__option"
        aria-pressed={value === 'years'}
        onClick={() => onChange('years')}
      >
        Years
      </button>
      <button
        type="button"
        className="unit-toggle__option"
        aria-pressed={value === 'months'}
        onClick={() => onChange('months')}
      >
        Months
      </button>
    </div>
  )
}
