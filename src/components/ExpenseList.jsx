import { useContext } from "react";
import { ExpenseContext } from "../context/ExpenseContext";


export default function ExpenseList() {
  const {items} = useContext(ExpenseContext)
  return (
    <section className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h2 className="text-lg font-semibold">Transactions</h2>

        <div className="flex gap-2">
          <input
            type="text"
            placeholder="Search..."
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200 sm:w-44"
          />
          <select className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200">
            <option>All</option>
            <option>Expenses</option>
            <option>Income</option>
          </select>
        </div>
      </div>

      <ul className="divide-y divide-slate-100">
        {items.map((item) => (
          <li key={item.id} className="flex items-center justify-between gap-3 py-3">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-100 text-xl">
                {item.icon}
              </div>
              <div>
                <p className="font-medium leading-tight">{item.title}</p>
                <p className="text-xs text-slate-500">
                  {item.category} · {item.date}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <span
                className={`font-semibold ${
                  item.type === "income" ? "text-emerald-600" : "text-rose-600"
                }`}
              >
                {item.amount}
              </span>
              <button
                type="button"
                aria-label="Edit"
                className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-indigo-600"
              >
                ✏️
              </button>
              <button
                type="button"
                aria-label="Delete"
                className="rounded-lg p-2 text-slate-400 hover:bg-rose-50 hover:text-rose-600"
              >
                🗑️
              </button>
            </div>
          </li>
        ))}
      </ul>

      <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-4 text-sm text-slate-500">
        <span>Showing 6 of 6 transactions</span>
        <button type="button" className="font-medium text-rose-600 hover:underline">
          Clear all
        </button>
      </div>
    </section>
  );
}
