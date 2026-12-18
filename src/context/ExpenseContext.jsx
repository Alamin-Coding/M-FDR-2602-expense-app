import { createContext, useState } from "react";

export const ExpenseContext = createContext()

const ExpenseProvider = ({children})=> {

    const cards = [
        { label: "Total Income", value: "$5,000.00", icon: "📈", color: "text-emerald-600", bg: "bg-emerald-50" },
        { label: "Total Expenses", value: "$2,350.00", icon: "📉", color: "text-rose-600", bg: "bg-rose-50" },
        { label: "Balance", value: "$2,650.00", icon: "💰", color: "text-indigo-600", bg: "bg-indigo-50" },
    ];

    const [items, setItems] = useState(
        [
        { id: 1, title: "Groceries", category: "Food", icon: "🛒", date: "Dec 17, 2026", amount: "-$85.40", type: "expense" },
        // { id: 2, title: "Salary", category: "Income", icon: "💼", date: "Dec 15, 2026", amount: "+$5,000.00", type: "income" },
        // { id: 3, title: "Uber ride", category: "Transport", icon: "🚗", date: "Dec 14, 2026", amount: "-$18.75", type: "expense" },
        // { id: 4, title: "Electricity bill", category: "Bills", icon: "💡", date: "Dec 12, 2026", amount: "-$120.00", type: "expense" },
        // { id: 5, title: "New sneakers", category: "Shopping", icon: "👟", date: "Dec 10, 2026", amount: "-$95.00", type: "expense" },
        // { id: 6, title: "Pharmacy", category: "Health", icon: "💊", date: "Dec 08, 2026", amount: "-$32.50", type: "expense" },
        ]
    )

    return <ExpenseContext value={{cards, items, setItems}}>
        {children}
    </ExpenseContext>
} 

export default ExpenseProvider;