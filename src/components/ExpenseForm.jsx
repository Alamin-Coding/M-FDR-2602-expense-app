import { useContext, useState } from "react";
import { ExpenseContext } from "../context/ExpenseContext";
import { nanoid } from "nanoid";

const inputClass =
  "w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200";

export default function ExpenseForm() {
  const {items,setItems} = useContext(ExpenseContext)

  const [type, setType] = useState({
    type: "income",
    active: true
  });

  const [formData, setFormData] = useState({
    id:nanoid(),
    title: "",
    amount: "",
    category: "",
    date: "",
    type: "income",
    note: ""
  })



  const handleForm = (e) => {
    e.preventDefault()

    setFormData((prev) => {
      return { ...prev, type:type.type, id: nanoid(), icon: prev.category=="Income" ? "📈" :  prev.category=="Transport" ? "🚗" : "💡"}
    })
    setItems((item)=> {
      return [...item, formData]
    })

    console.log(items)
    
  }

  const handleChange = (e) => {
    setFormData((prev) => {
      return { ...prev, [e.target.name]: e.target.value }
    })
  }

  return (
    <section className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
      <h2 className="mb-4 text-lg font-semibold">Add Transaction</h2>

      <form className="space-y-4" onSubmit={handleForm}>
        {/* Type toggle */}
        <div className="grid grid-cols-2 gap-2 rounded-lg bg-slate-100 p-1 text-sm font-medium">
          <button onClick={() => setType({
            type: "expense",
            active: true
          })} type="button" className={`rounded-md bg-white py-2 ${type.active && type.type == "expense" ? "text-rose-600" : "text-slate-500 hover:text-slate-700"} shadow-sm`}>
            Expense
          </button>
          <button onClick={() => setType({
            type: "income",
            active: true
          })} type="button" className={`rounded-md bg-white py-2 ${type.active && type.type == "income" ? "text-rose-600" : "text-slate-500 hover:text-slate-700"} shadow-sm`}>
            Income
          </button>
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-slate-600">Title</label>
          <input onChange={handleChange} type="text" name="title" placeholder="e.g. Groceries" className={inputClass} />
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-slate-600">Amount</label>
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">$</span>
            <input onChange={handleChange} type="number" name="amount" placeholder="0.00" className={`${inputClass} pl-7`} />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="mb-1 block text-sm font-medium text-slate-600">Category</label>
            <select onChange={handleChange} className={inputClass} name="category">
              <option value="Food">Food</option>
              <option value="Transport">Transport</option>
              <option value="Shopping">Shopping</option>
              <option value="Bills">Bills</option>
              <option value="Health">Health</option>
              <option value="Other">Other</option>
            </select>
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-slate-600">Date</label>
            <input onChange={handleChange} type="date" name="date" className={inputClass} />
          </div>
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-slate-600">Note (optional)</label>
          <textarea onChange={handleChange} rows="2" name="note" placeholder="Add a note..." className={inputClass} />
        </div>

        <button
          type="submit"
          className="w-full rounded-lg bg-indigo-600 py-2.5 font-semibold text-white transition hover:bg-indigo-700 active:scale-[0.99]"
        >
          + Add Transaction
        </button>
        <button
          type="reset"
          className="w-full rounded-lg bg-indigo-600 py-2.5 font-semibold text-white transition hover:bg-indigo-700 active:scale-[0.99]"
        >
          Reset
        </button>
      </form>
    </section>
  );
}
