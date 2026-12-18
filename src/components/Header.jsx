export default function Header() {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-xl text-white">
            💸
          </div>
          <div>
            <h1 className="text-xl font-bold leading-tight">Expense Calculator</h1>
            <p className="text-xs text-slate-500">Track where your money goes</p>
          </div>
        </div>

        <select className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200">
          <option>December 2026</option>
          <option>November 2026</option>
          <option>October 2026</option>
        </select>
      </div>
    </header>
  );
}
