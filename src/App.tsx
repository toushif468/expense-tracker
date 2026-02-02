import React, { useState } from 'react'
import Header from './components/Header'
import Toast from './components/Toast'
import SummaryCard from './components/SummaryCard'
import AddExpensesForm from './components/AddExpensesForm'
import FilterTab from './components/FilterTab'
import ExpansesList from './components/ExpansesList'

type ToastItem = {
  id: number;
  message: string;
  type: 'success' | 'error' | 'info'
};



const App = () => {

  const [formData, setFormData] = useState({
    describe: "",
    amount: "",
    category: "other",
    date: "",
    type: "income",
  });


  const [editedId, setEditedId] = useState<number | null>(null);
  const [expenses, setExpenses] = useState<any[]>([]);
  const [filter, setFilter] = useState<string>('all');
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  // Function to show a new toast. It creates a new toast and adds it to the list of toasts. it also sets a timer to automatically remove the toast after 4 seconds. It uses the current timestamp as a unique ID for each toast. It accepts a message and a type ('success' or 'error') as parameters.

  const showToast = (message: string, type: 'success' | 'error' | 'info') => {


    const id = Date.now(); // Creates a unique timestamp
    const newToast: ToastItem = { id, message, type }; // New toast object that carrries id, message and type. it packages your individual pieces of data into a single "delivery box" that your app can easily move around.
    setToasts(prev => [...prev, newToast]); // Adds it to the list
    // The Auto-Delete Timer after 4 seconds
    setTimeout(() => setToasts(prev => prev.filter((t) => t.id !== id)), 4000);
  };

  const RemoveToast = (id: number) => {
    setToasts(prev => prev.filter((t) => t.id !== id));
  };


  // Calculate Total Income 
  const totalIncome = expenses.filter((exp) => exp.type === 'income').reduce((acc, exp) => acc + exp.amount, 0);

  // Total Income
  const totalExpenses = expenses.filter((exp) => exp.type === "expense").reduce((acc, exp) => acc + exp.amount, 0);

  const balance = totalIncome - totalExpenses;

  function setEditingId(id: number | null): void {
    throw new Error('Function not implemented.')
  }

  return (


    < div className='min-h-screen bg-linear-to-br from-slate-900 via-purple-900 to-slate-900 p-4' >
      {/* Toast */}
      < Toast toasts={toasts} removeToast={RemoveToast} />


      <div className="max-w-7xl mx-auto">
        {/* header */}
        <Header />


        {/* summary card */}
        <SummaryCard totalIncome={totalIncome} totalExpenses={totalExpenses} balance={balance} />


        <div className='grid grid-cols-1 xl:grid-cols-5 gap-8'>

          <div className='xl:col-span-2'>
            <AddExpensesForm formData={formData} setFormData={setFormData} editingId={setEditingId} expenses={expenses} setExpenses={setExpenses} showToast={ showToast} />
          </div>

          <div className='xl:col-span-3'>
            <div className='bg-white/5 backdrop-blur-lg rounded-3xl border border-white/10 shadow-2xl overflow-x-hidden'>
              <FilterTab />

              {/* expanse list */}

              <ExpansesList />
            </div>
          </div>

        </div>
      </div>
    </div >
  )
}

export default App