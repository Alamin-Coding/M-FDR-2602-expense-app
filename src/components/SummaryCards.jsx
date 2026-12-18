import { useContext } from "react";
import { ExpenseContext } from "../context/ExpenseContext";


export default function SummaryCards() {
  const {cards} = useContext(ExpenseContext)
  return (
    <section className="grid gap-4 sm:grid-cols-3">
      {cards.map((card) => (
        <div
          key={card.label}
          className="flex items-center justify-between rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200"
        >
          <div>
            <p className="text-sm text-slate-500">{card.label}</p>
            <p className={`mt-1 text-2xl font-bold ${card.color}`}>{card.value}</p>
          </div>
          <div className={`flex h-12 w-12 items-center justify-center rounded-xl text-2xl ${card.bg}`}>
            {card.icon}
          </div>
        </div>
      ))}
    </section>
  );
}
