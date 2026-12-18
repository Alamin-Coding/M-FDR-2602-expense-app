const categories = [
  { name: "Bills", amount: "$120.00", percent: "w-[51%]", color: "bg-indigo-500" },
  { name: "Shopping", amount: "$95.00", percent: "w-[40%]", color: "bg-pink-500" },
  { name: "Food", amount: "$85.40", percent: "w-[36%]", color: "bg-amber-500" },
  { name: "Health", amount: "$32.50", percent: "w-[14%]", color: "bg-emerald-500" },
  { name: "Transport", amount: "$18.75", percent: "w-[8%]", color: "bg-sky-500" },
];

export default function CategoryBreakdown() {
  return (
    <section className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
      <h2 className="mb-4 text-lg font-semibold">By Category</h2>

      <ul className="space-y-4">
        {categories.map((cat) => (
          <li key={cat.name}>
            <div className="mb-1 flex justify-between text-sm">
              <span className="font-medium">{cat.name}</span>
              <span className="text-slate-500">{cat.amount}</span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-slate-100">
              <div className={`h-full rounded-full ${cat.color} ${cat.percent}`} />
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
