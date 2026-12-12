import { fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { EmiCalculator } from './EmiCalculator'

type User = ReturnType<typeof userEvent.setup>

function setup() {
  const user = userEvent.setup()
  render(<EmiCalculator />)
  const fields = {
    amount: screen.getByLabelText('Loan amount'),
    rate: screen.getByLabelText('Interest rate (per year)'),
    tenure: screen.getByLabelText('Loan tenure'),
  }
  /** Fills all three fields (₹5L, 9.5%, 5 years by default). */
  const fillLoan = async ({ amount = '500000', rate = '9.5', tenure = '5' } = {}) => {
    await replace(user, fields.amount, amount)
    await replace(user, fields.rate, rate)
    await replace(user, fields.tenure, tenure)
  }
  return { user, ...fields, fillLoan }
}

async function replace(user: User, input: HTMLElement, text: string) {
  await user.clear(input)
  if (text) await user.type(input, text)
}

describe('<EmiCalculator />', () => {
  it('starts with empty fields, no errors and no result', () => {
    const { amount, rate, tenure } = setup()
    expect(amount).toHaveValue('')
    expect(rate).toHaveValue('')
    expect(tenure).toHaveValue('')
    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
    expect(screen.queryByTestId('monthly-emi')).not.toBeInTheDocument()
    expect(screen.getByText('Your EMI will appear here')).toBeInTheDocument()
  })

  it('shows the EMI once all three fields are filled', async () => {
    const { fillLoan } = setup()
    await fillLoan()
    expect(screen.getByTestId('monthly-emi')).toHaveTextContent('₹10,501')
    expect(screen.getByText('per month for 5 years')).toBeInTheDocument()
  })

  it('labels each part with its share of the total', async () => {
    const { fillLoan } = setup()
    await fillLoan()
    // ₹5,00,000 loan + ₹1,30,056 interest = ₹6,30,056 paid in total.
    expect(screen.getByTestId('principal-share')).toHaveTextContent('79% of total')
    expect(screen.getByTestId('interest-share')).toHaveTextContent('21% of total')
  })

  it('shows 0% interest share at a 0% rate', async () => {
    const { fillLoan } = setup()
    await fillLoan({ rate: '0' })
    expect(screen.getByTestId('interest-share')).toHaveTextContent('0% of total')
  })

  it('recalculates as the user types', async () => {
    const { fillLoan } = setup()
    await fillLoan({ amount: '1000000', rate: '10', tenure: '20' })

    expect(screen.getByTestId('monthly-emi')).toHaveTextContent('₹9,650')
    expect(screen.getByTestId('total-interest')).toHaveTextContent('₹13,16,052')
    expect(screen.getByTestId('total-payment')).toHaveTextContent('₹23,16,052')
  })

  it('moves the amount slider as the user types', async () => {
    const { user, amount } = setup()
    const slider = screen.getByRole('slider', { name: 'Loan amount slider' })

    await user.type(amount, '500000')
    expect(slider).toHaveValue('675')
    expect(slider).toHaveAttribute('aria-valuetext', '₹5,00,000')

    await replace(user, amount, '5000000')
    expect(slider).toHaveValue('925')
  })

  it('fills the amount box with a round value when the slider moves', () => {
    const { amount } = setup()
    fireEvent.change(screen.getByRole('slider', { name: 'Loan amount slider' }), { target: { value: '500' } })
    expect(amount).toHaveValue('100000')
  })

  it('waits until the user leaves a field before showing its error', async () => {
    const { user, amount } = setup()
    await user.type(amount, '5')
    expect(screen.queryByRole('alert')).not.toBeInTheDocument()

    await user.tab()
    expect(screen.getByRole('alert')).toHaveTextContent('Minimum loan amount is ₹1,000')
  })

  it('flags an invalid field and hides the result until it is fixed', async () => {
    const { user, amount, fillLoan } = setup()
    await fillLoan({ amount: '12abc' })

    expect(amount).toHaveAttribute('aria-invalid', 'true')
    expect(screen.getByRole('alert')).toHaveTextContent('Enter a valid number')
    expect(screen.queryByTestId('monthly-emi')).not.toBeInTheDocument()
    expect(screen.getByText(/fix the highlighted fields/i)).toBeInTheDocument()

    // Once shown, the error clears as soon as the value is fixed.
    await replace(user, amount, '500000')
    expect(amount).toHaveAttribute('aria-invalid', 'false')
    expect(screen.getByTestId('monthly-emi')).toHaveTextContent('₹10,501')
  })

  it.each([
    ['Loan amount', '', 'Loan amount is required'],
    ['Loan amount', '500', 'Minimum loan amount is ₹1,000'],
    ['Interest rate (per year)', '40', 'Maximum interest rate is 36%'],
    ['Interest rate (per year)', '-2', 'Interest rate cannot be negative'],
    ['Loan tenure', '2.5', 'Tenure must be a whole number'],
    ['Loan tenure', '31', 'Maximum tenure is 30 years'],
  ])('%s = %j shows "%s" after leaving the field', async (label, value, message) => {
    const { user } = setup()
    const input = screen.getByLabelText(label)
    await user.click(input)
    await replace(user, input, value)
    await user.tab()
    expect(screen.getByRole('alert')).toHaveTextContent(message)
  })

  it('converts the tenure when switching units, keeping the EMI unchanged', async () => {
    const { user, tenure, fillLoan } = setup()
    await fillLoan()
    await user.click(screen.getByRole('button', { name: 'Months' }))

    expect(tenure).toHaveValue('60')
    expect(screen.getByRole('button', { name: 'Months' })).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getByTestId('monthly-emi')).toHaveTextContent('₹10,501')

    await replace(user, tenure, '360')
    await user.click(screen.getByRole('button', { name: 'Years' }))
    expect(tenure).toHaveValue('30')
  })

  it('reset clears every field, error and result', async () => {
    const { user, amount, rate, tenure, fillLoan } = setup()
    await fillLoan({ amount: 'oops' })
    await user.click(screen.getByRole('button', { name: 'Months' }))
    expect(screen.getByRole('alert')).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Reset' }))

    expect(amount).toHaveValue('')
    expect(rate).toHaveValue('')
    expect(tenure).toHaveValue('')
    expect(screen.getByRole('button', { name: 'Years' })).toHaveAttribute('aria-pressed', 'true')
    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
    expect(screen.queryByTestId('monthly-emi')).not.toBeInTheDocument()
    expect(screen.getByText('Your EMI will appear here')).toBeInTheDocument()
  })
})
