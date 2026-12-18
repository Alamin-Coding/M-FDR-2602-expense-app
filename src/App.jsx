import Header from "./components/Header.jsx";
import SummaryCards from "./components/SummaryCards.jsx";
import ExpenseForm from "./components/ExpenseForm.jsx";
import ExpenseList from "./components/ExpenseList.jsx";
import CategoryBreakdown from "./components/CategoryBreakdown.jsx";

export default function App() {
  return (
    <div className="min-h-screen bg-slate-100 text-slate-800">
      <Header />

      <main className="mx-auto max-w-6xl space-y-6 px-4 py-8">
        <SummaryCards />

        <div className="grid gap-6 lg:grid-cols-3">
          <div className="space-y-6 lg:col-span-1">
            <ExpenseForm />
            <CategoryBreakdown />
          </div>

          <div className="lg:col-span-2">
            <ExpenseList />
          </div>
        </div>
      </main>

      <footer className="py-6 text-center text-sm text-slate-400">
        Expense Calculator · UI only
      </footer>
    </div>
  );
}
