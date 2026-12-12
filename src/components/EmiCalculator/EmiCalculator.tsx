import { LOAN_LIMITS } from '../../constants/loanLimits'
import { useEmiCalculator } from '../../hooks/useEmiCalculator'
import { formatCurrency, formatTenure } from '../../utils/format'
import { createLogScale } from '../../utils/sliderScale'
import { LoanInputField } from '../LoanInputField/LoanInputField'
import { ResultSummary } from '../ResultSummary/ResultSummary'
import { TenureUnitToggle } from '../TenureUnitToggle/TenureUnitToggle'
import './EmiCalculator.css'

const amountScale = createLogScale(LOAN_LIMITS.amount.min, LOAN_LIMITS.amount.max, LOAN_LIMITS.amount.step)

export function EmiCalculator() {
  const {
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
  } = useEmiCalculator()

  const inYears = tenureUnit === 'years'

  return (
    <div className="calculator">
      <form className="calculator__form" noValidate autoComplete="off" onSubmit={(e) => e.preventDefault()}>
        <div className="calculator__form-header">
          <h2 className="calculator__title">Loan details</h2>
          <button type="button" className="calculator__reset" onClick={reset}>
            <svg viewBox="0 0 20 20" aria-hidden="true">
              <path
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3.5 10a6.5 6.5 0 1 0 1.9-4.6M3.5 3.5v3.2h3.2"
              />
            </svg>
            Reset
          </button>
        </div>

        <LoanInputField
          id="loan-amount"
          label="Loan amount"
          prefix="₹"
          placeholder="e.g. 5,00,000"
          value={values.amount}
          onChange={(value) => setField('amount', value)}
          onBlur={() => touchField('amount')}
          error={errors.amount}
          hint={amount !== null ? formatCurrency(amount) : undefined}
          limits={LOAN_LIMITS.amount}
          scale={amountScale}
          marks={['₹1K', '₹10K', '₹1L', '₹10L', '₹1Cr']}
          sliderValueText={amount !== null ? formatCurrency(amount) : undefined}
        />

        <LoanInputField
          id="interest-rate"
          label="Interest rate (per year)"
          suffix="%"
          placeholder="e.g. 9.5"
          value={values.rate}
          onChange={(value) => setField('rate', value)}
          onBlur={() => touchField('rate')}
          error={errors.rate}
          hint="The yearly rate your lender quotes"
          limits={LOAN_LIMITS.rate}
          marks={['0%', '36%']}
        />

        <LoanInputField
          id="loan-tenure"
          label="Loan tenure"
          suffix={inYears ? 'yrs' : 'mo'}
          placeholder={inYears ? 'e.g. 5' : 'e.g. 60'}
          inputMode="numeric"
          value={values.tenure}
          onChange={(value) => setField('tenure', value)}
          onBlur={() => touchField('tenure')}
          error={errors.tenure}
          hint={months !== null ? `${months} monthly instalments (${formatTenure(months)})` : undefined}
          limits={inYears ? LOAN_LIMITS.tenureYears : LOAN_LIMITS.tenureMonths}
          marks={inYears ? ['1 yr', '30 yrs'] : ['1 mo', '360 mo']}
          headerRight={<TenureUnitToggle value={tenureUnit} onChange={changeTenureUnit} />}
        />
      </form>

      <ResultSummary result={result} months={months} hasErrors={hasErrors} />
    </div>
  )
}
