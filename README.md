# EMI Calculator

A React + TypeScript loan EMI calculator. Enter the loan amount, interest rate and tenure to get the monthly EMI, total interest and total amount payable.

## Run

```bash
npm install
npm run dev     # http://localhost:5173
npm test        # unit + component tests
npm run build
```

## Structure

```
src/
├── App.tsx                     renders <EmiCalculator />
├── components/                 EmiCalculator, LoanInputField, TenureUnitToggle, ResultSummary, BreakdownChart
├── hooks/useEmiCalculator.ts   form state, validation, result
├── utils/                      emi.ts (maths), validation.ts, format.ts, sliderScale.ts (log slider)
└── constants/loanLimits.ts     all min/max limits
```

## Formula

`EMI = P × r × (1 + r)^n / ((1 + r)^n − 1)`, where `r` is the monthly rate and `n` is the number of months. A 0% rate is handled as `P ÷ n`.

## Validation

| Field         | Allowed                          |
| ------------- | -------------------------------- |
| Loan amount   | ₹1,000 – ₹1,00,00,000            |
| Interest rate | 0% – 36% p.a.                    |
| Tenure        | 1 – 30 years or 1 – 360 months   |

Empty, negative and non-numeric values are rejected, and so are values outside these ranges. A field's error appears once you leave it, and no result is shown until every field is valid. The form starts empty, and **Reset** clears it.
