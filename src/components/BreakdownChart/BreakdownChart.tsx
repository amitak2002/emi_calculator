import { formatCompactCurrency, getPercentSplit } from '../../utils/format'
import './BreakdownChart.css'

interface BreakdownChartProps {
  principal: number
  interest: number
}

const SIZE = 168
const STROKE_WIDTH = 20
const RADIUS = (SIZE - STROKE_WIDTH) / 2
const CIRCUMFERENCE = 2 * Math.PI * RADIUS

export function BreakdownChart({ principal, interest }: BreakdownChartProps) {
  const total = principal + interest
  const principalArc = (principal / total) * CIRCUMFERENCE
  const percent = getPercentSplit(principal, interest)

  return (
    <figure className="breakdown">
      <svg
        className="breakdown__svg"
        viewBox={`0 0 ${SIZE} ${SIZE}`}
        role="img"
        aria-label={`Of the total you pay, ${percent.principal} is the loan amount and ${percent.interest} is interest`}
      >
        {/* Full ring in the interest colour, with the loan amount arc drawn on top */}
        <circle className="breakdown__ring breakdown__ring--interest" cx={SIZE / 2} cy={SIZE / 2} r={RADIUS} />
        <circle
          className="breakdown__ring breakdown__ring--principal"
          cx={SIZE / 2}
          cy={SIZE / 2}
          r={RADIUS}
          style={{ strokeDasharray: `${principalArc} ${CIRCUMFERENCE}` }}
        />
      </svg>

      <figcaption className="breakdown__center" aria-hidden="true">
        <span className="breakdown__caption">You pay</span>
        <span className="breakdown__value">{formatCompactCurrency(total)}</span>
        <span className="breakdown__caption">in total</span>
      </figcaption>
    </figure>
  )
}
