import './App.css'
import DebtGraph from '../components/DebtGraph'
import ExpenseForm from '../components/ExpenseForm'
import ExpenseList from '../components/ExpenseList'
import SplitSummary from '../components/SplitSummary'

function App() {
  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

        {/* Section 1: Expense Form */}
        <section className="bg-white p-6 rounded shadow">
          <h2 className="text-xl font-semibold mb-4">Add Expense</h2>
          <ExpenseForm />
        </section>

        {/* Section 2: Expense List */}
        <section className="bg-white p-6 rounded shadow">
          <h2 className="text-xl font-semibold mb-4">Expense List</h2>
          <ExpenseList />
        </section>

        {/* Section 3: Split Summary */}
        <section className="bg-white p-6 rounded shadow">
          <h2 className="text-xl font-semibold mb-4">Split Summary</h2>
          <SplitSummary />
        </section>

        {/* Section 4: Debt Graph */}
        <section className="bg-white p-6 rounded shadow">
          <h2 className="text-xl font-semibold mb-4">Debt Graph</h2>
          <DebtGraph />
        </section>

      </div>
    </div>
  );
}

export default App
