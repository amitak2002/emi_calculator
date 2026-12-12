import type { EmiResult } from '../../utils/emi'
import { formatCurrency, formatTenure, getPercentSplit } from '../../utils/format'
import { BreakdownChart } from '../BreakdownChart/BreakdownChart'
import './ResultSummary.css'

interface ResultSummaryProps {
  result: EmiResult | null
  months: number | null
  hasErrors: boolean
}

const warningIcon =
  'M12 8v4m0 4h.01M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0Z'
const calculatorIcon =
  'M7 3h10a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Zm1 4h8M8.5 12h.01M12 12h.01M15.5 12h.01M8.5 15.5h.01M12 15.5h.01M15.5 15.5h.01'

export function ResultSummary({ result, months, hasErrors }: ResultSummaryProps) {
  return (
    <section className="summary" aria-labelledby="summary-title">
      <h2 id="summary-title" className="summary__eyebrow">
        Your monthly EMI
      </h2>

      {result && months !== null ? (
        <EmiDetails result={result} months={months} />
      ) : (
        <EmptyState hasErrors={hasErrors} />
      )}
    </section>
  )
}

function EmiDetails({ result, months }: { result: EmiResult; months: number }) {
  const percent = getPercentSplit(result.principal, result.totalInterest)

  return (
    <>
      <div className="summary__headline" aria-live="polite" aria-atomic="true">
        <p className="summary__emi" data-testid="monthly-emi">
          {formatCurrency(result.monthlyEmi)}
        </p>
        <p className="summary__period">per month for {formatTenure(months)}</p>
      </div>

      <div className="summary__body">
        <BreakdownChart principal={result.principal} interest={result.totalInterest} />

        <dl className="summary__list">
          <div className="summary__row">
            <dt>
              <span className="summary__dot summary__dot--principal" aria-hidden="true" />
              <span className="summary__label">
                Loan amount
                <span className="summary__share" data-testid="principal-share">
                  {percent.principal} of total
                </span>
              </span>
            </dt>
            <dd>{formatCurrency(result.principal)}</dd>
          </div>

          <div className="summary__row">
            <dt>
              <span className="summary__dot summary__dot--interest" aria-hidden="true" />
              <span className="summary__label">
                Total interest
                <span className="summary__share" data-testid="interest-share">
                  {percent.interest} of total
                </span>
              </span>
            </dt>
            <dd data-testid="total-interest">{formatCurrency(result.totalInterest)}</dd>
          </div>

          <div className="summary__row summary__row--total">
            <dt>Total amount payable</dt>
            <dd data-testid="total-payment">{formatCurrency(result.totalPayment)}</dd>
          </div>
        </dl>
      </div>
    </>
  )
}

function EmptyState({ hasErrors }: { hasErrors: boolean }) {
  return (
    <div className={hasErrors ? 'summary__empty summary__empty--warning' : 'summary__empty'} role="status">
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          d={hasErrors ? warningIcon : calculatorIcon}
        />
      </svg>

      {hasErrors ? (
        <>
          <p className="summary__empty-title">Almost there</p>
          <p className="summary__empty-text">Fix the highlighted fields to see your EMI and total interest.</p>
        </>
      ) : (
        <>
          <p className="summary__empty-title">Your EMI will appear here</p>
          <p className="summary__empty-text">Enter the loan amount, interest rate and tenure to get started.</p>
        </>
      )}
    </div>
  )
}
