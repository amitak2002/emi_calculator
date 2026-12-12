import type { CSSProperties, ReactNode } from 'react'
import type { FieldLimits } from '../../constants/loanLimits'
import { cleanNumber } from '../../utils/validation'
import { clamp, SLIDER_STEPS, type SliderScale } from '../../utils/sliderScale'
import './LoanInputField.css'

interface LoanInputFieldProps {
  id: string
  label: string
  value: string
  onChange: (value: string) => void
  onBlur?: () => void
  placeholder?: string
  limits: FieldLimits
  error?: string | null
  hint?: string
  prefix?: string
  suffix?: string
  marks: string[]
  scale?: SliderScale
  sliderValueText?: string
  headerRight?: ReactNode
  inputMode?: 'decimal' | 'numeric'
}

// A text box with a slider under it. Both change the same value.
export function LoanInputField({
  id,
  label,
  value,
  onChange,
  onBlur,
  placeholder,
  limits,
  error,
  hint,
  prefix,
  suffix,
  marks,
  scale,
  sliderValueText,
  headerRight,
  inputMode = 'decimal',
}: LoanInputFieldProps) {
  const messageId = `${id}-message`

  const typedNumber = Number(cleanNumber(value))
  const current = Number.isFinite(typedNumber) ? clamp(typedNumber, limits.min, limits.max) : limits.min

  // With a scale the slider runs from 0 to SLIDER_STEPS and the scale converts the value
  const sliderMin = scale ? 0 : limits.min
  const sliderMax = scale ? SLIDER_STEPS : limits.max
  const sliderStep = scale ? 1 : limits.step
  const sliderValue = scale ? scale.toSlider(current) : current
  const fillPercent = ((sliderValue - sliderMin) / (sliderMax - sliderMin)) * 100

  function handleSliderChange(position: string) {
    onChange(scale ? String(scale.fromSlider(Number(position))) : position)
  }

  return (
    <div className={error ? 'field field--invalid' : 'field'}>
      <div className="field__header">
        <label className="field__label" htmlFor={id}>
          {label}
        </label>
        {headerRight}
      </div>

      <div className="field__control">
        {prefix && (
          <span className="field__affix" aria-hidden="true">
            {prefix}
          </span>
        )}
        <input
          id={id}
          className="field__input"
          type="text"
          inputMode={inputMode}
          autoComplete="off"
          value={value}
          placeholder={placeholder}
          onChange={(e) => onChange(e.target.value)}
          onBlur={onBlur}
          aria-invalid={Boolean(error)}
          aria-describedby={messageId}
        />
        {suffix && (
          <span className="field__affix field__affix--suffix" aria-hidden="true">
            {suffix}
          </span>
        )}
      </div>

      <input
        className="field__slider"
        type="range"
        min={sliderMin}
        max={sliderMax}
        step={sliderStep}
        value={sliderValue}
        onChange={(e) => handleSliderChange(e.target.value)}
        aria-label={`${label} slider`}
        aria-valuetext={sliderValueText}
        style={{ '--fill': `${fillPercent}%` } as CSSProperties}
      />

      <div className="field__range-labels" aria-hidden="true">
        {marks.map((mark, index) => {
          // Spread the labels evenly: first at the start, last at the end
          const percent = (index / (marks.length - 1)) * 100
          return (
            <span key={mark} style={{ left: `${percent}%`, transform: `translateX(-${percent}%)` }}>
              {mark}
            </span>
          )
        })}
      </div>

      {error ? (
        <p id={messageId} className="field__message field__message--error" role="alert">
          <svg viewBox="0 0 20 20" aria-hidden="true">
            <path
              fill="currentColor"
              d="M10 1.667a8.333 8.333 0 1 0 0 16.666 8.333 8.333 0 0 0 0-16.666Zm.833 12.5H9.167V12.5h1.666v1.667Zm0-3.334H9.167v-5h1.666v5Z"
            />
          </svg>
          {error}
        </p>
      ) : (
        <p id={messageId} className="field__message">
          {hint}
        </p>
      )}
    </div>
  )
}
