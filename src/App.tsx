import { useEffect, useState } from 'react'
import Header from './components/Header'
import Toast from './components/Toast'
import SummaryCard from './components/SummaryCard'
import AddExpensesForm from './components/AddExpensesForm'
import FilterTab from './components/FilterTab'
import ExpensesList from './components/ExpansesList'
import type { Expense, ExpenseType } from './types/expense'

export type ToastVariant = "success" | "error" | "info";

export interface ToastType {
  id: number;
  message: string;
  type: ToastVariant;
}

type FilterType = "all" | "expense" | "income";

const App = () => {
  const [formData, setFormData] = useState<{
    description: string;
    amount: string;
    category: string;
    date: string;
    type: ExpenseType;
  }>({
    description: "",
    amount: "",
    category: "",
    date: "",
    type: "expense"
  });

  const [editingId, setEditingId] = useState<number | null>(null);
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [filter, setFilter] = useState<FilterType>("all");
  const [toasts, setToasts] = useState<ToastType[]>([]);

  // Local storage feature
  useEffect(() => {
    const savedExpenses = localStorage.getItem("expenses");
    if (savedExpenses) {
      setExpenses(JSON.parse(savedExpenses) as Expense[]);
    }
  }, []);

  useEffect(() => {
    if (expenses.length > 0) {
      localStorage.setItem("expenses", JSON.stringify(expenses));
    } else {
      localStorage.removeItem("expenses"); // Clear if empty
    }
  }, [expenses]);

  // Toast notification logic
  const showToast = (message: string, type: ToastVariant) => {
    const id: number = Date.now();
    const newToast: ToastType = { id, message, type };
    setToasts((prev) => [...prev, newToast]);

    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  };

  const removeToast = (id: number) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Calculations
  const totalIncome = expenses.filter((exp) => exp.type === "income").reduce((acc, exp) => acc + exp.amount, 0);
  const totalExpense = expenses.filter((exp) => exp.type === "expense").reduce((acc, exp) => acc + exp.amount, 0);
  const balance = totalIncome - totalExpense;

  const filterExpenses = expenses.filter((exp) => {
    if (filter === "all") return true;
    return exp.type === filter;
  });

  const handleEdit = (expense: Expense) => {
    setFormData({
      description: expense.description,
      amount: expense.amount.toString(),
      category: expense.category,
      date: expense.date,
      type: expense.type
    });
    setEditingId(expense.id);
    showToast("Entry loaded for editing", "info");
  };

  const handleDelete = (id: number) => {
    const expenseToDelete = expenses.find((exp) => exp.id === id);
    setExpenses(expenses.filter((exp) => exp.id !== id));
    showToast(`${expenseToDelete?.type === "income" ? "Income" : "Expense"} deleted successfully`, "error");
  };

  return (
    <div className='min-h-screen bg-zinc-950 text-zinc-50 p-4 md:p-8 font-sans selection:bg-indigo-500/30'>
      <Toast toasts={toasts} removeToast={removeToast} />

      <div className="max-w-6xl mx-auto space-y-8">
        <Header />
        
        <SummaryCard totalIncome={totalIncome} totalExpenses={totalExpense} balance={balance} />

        <div className='grid grid-cols-1 lg:grid-cols-12 gap-8'>
          <div className='lg:col-span-5'>
            <AddExpensesForm 
              formData={formData} 
              setFormData={setFormData} 
              editingId={editingId} 
              setEditingId={setEditingId} 
              expenses={expenses} 
              setExpenses={setExpenses} 
              showToast={showToast} 
            />
          </div>

          <div className='lg:col-span-7 flex flex-col'>
            <div className='bg-zinc-900/50 backdrop-blur-xl rounded-3xl border border-zinc-800/50 shadow-2xl overflow-hidden flex-1 flex flex-col'>
              <FilterTab filter={filter} setFilter={setFilter} />
              <div className="flex-1 overflow-y-auto">
                <ExpensesList filterExpenses={filterExpenses} handleEdit={handleEdit} handleDelete={handleDelete} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App