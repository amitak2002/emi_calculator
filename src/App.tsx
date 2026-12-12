import { EmiCalculator } from './components/EmiCalculator'
import './App.css'

function App() {
  return (
    <div className="app">
      <header className="app__header">
        <span className="app__badge">Loan planner</span>
        <h1 className="app__title">EMI Calculator</h1>
        <p className="app__subtitle">
          Enter the loan amount, interest rate and tenure to see your monthly instalment and the total interest
          you'll pay.
        </p>
      </header>

      <main className="app__main">
        <EmiCalculator />
      </main>

      <footer className="app__footer">
        Figures use the standard reducing-balance EMI formula and are estimates. Your lender's EMI may differ slightly
        because of fees and rounding.
      </footer>
    </div>
  )
}

export default App
