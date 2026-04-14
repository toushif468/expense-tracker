import { AlertCircle, Plus, TrendingDown, TrendingUp } from 'lucide-react'
import React, { useState } from 'react'
import { categories } from '../util/categories';
import type { Expense, ExpenseType } from '../types/expense';
import type { ToastVariant } from '../App';

interface AddExpensesFormProps {
  formData: {
    description: string;
    amount: string;
    category: string;
    date: string;
    type: ExpenseType;
  };
  setFormData: React.Dispatch<React.SetStateAction<any>>;
  editingId: number | null;
  setEditingId: React.Dispatch<React.SetStateAction<number | null>>;
  expenses: Expense[];
  setExpenses: React.Dispatch<React.SetStateAction<Expense[]>>;
  showToast: (message: string, type: ToastVariant) => void;
}

interface FormErrors {
  description?: string;
  amount?: string;
  category?: string;
  date?: string;
}

const AddExpensesForm = ({ formData, setFormData, editingId, setEditingId, expenses, setExpenses, showToast }: AddExpensesFormProps) => {
  const [errors, setErrors] = useState<FormErrors>({});

  const validateForm = () => {
    const newErrors: FormErrors = {};
    if (!formData.description.trim()) newErrors.description = "Description is required";
    if (!formData.amount || parseFloat(formData.amount) <= 0) newErrors.amount = "Amount must be greater than 0";
    if (!formData.category) newErrors.category = "Category is required";
    if (!formData.date) newErrors.date = "Date is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (!validateForm()) {
      showToast("Please fix the errors in the form", "error");
      return;
    }

    const expenseData: Expense = { 
      ...formData, 
      amount: parseFloat(formData.amount), 
      id: editingId || Date.now() 
    };

    if (editingId) {
      setExpenses((prev) => prev.map((exp) => exp.id === editingId ? expenseData : exp));
      setEditingId(null);
      showToast("Entry updated successfully", "success");
    } else {
      setExpenses([...expenses, expenseData]);
      showToast(`${formData.type === "income" ? "Income" : "Expense"} added successfully`, "success");
    }

    setFormData({ description: "", amount: "", category: "", date: "", type: "expense" });
    setErrors({});
  };

  const cancelEdit = () => {
    setFormData({ description: "", amount: "", category: "", date: "", type: "expense" });
    setEditingId(null);
    setErrors({});
    showToast("Edit cancelled", "info");
  }

  return (
    <div className='bg-zinc-900 border border-zinc-800 rounded-3xl p-6 lg:p-8 shadow-2xl'>
      <div className='text-xl font-bold text-white mb-6 flex items-center'>
        <div className='p-2 bg-indigo-500/10 rounded-xl mr-3'>
          <Plus className='w-5 h-5 text-indigo-400' />
        </div>
        {editingId ? "Edit Entry" : "Add New Entry"}
      </div>

      <div className='space-y-5'>
        {/* Type Selector */}
        <div>
          <label className='block text-zinc-400 text-xs font-semibold mb-2 uppercase tracking-wider'>Transaction Type</label>
          <div className='flex space-x-3 bg-zinc-950 p-1 rounded-2xl border border-zinc-800'>
            <label className={`flex-1 flex items-center justify-center py-3 rounded-xl cursor-pointer transition-all ${formData.type === "expense" ? "bg-zinc-800 text-white shadow-sm border border-zinc-700" : "text-zinc-400 hover:text-zinc-200"}`}>
              <input type="radio" name='type' value="expense" className='sr-only' checked={formData.type === "expense"}
                onChange={(e) => { setFormData({ ...formData, type: e.target.value, category: "" }); setErrors({}); }} />
              <TrendingDown className={`w-4 h-4 mr-2 ${formData.type === "expense" ? 'text-rose-400' : ''}`} />
              <span className='font-medium text-sm'>Expense</span>
            </label>

            <label className={`flex-1 flex items-center justify-center py-3 rounded-xl cursor-pointer transition-all ${formData.type === "income" ? "bg-zinc-800 text-white shadow-sm border border-zinc-700" : "text-zinc-400 hover:text-zinc-200"}`}>
              <input type="radio" name='type' value="income" checked={formData.type === "income"} className='sr-only'
                onChange={(e) => { setFormData({ ...formData, type: e.target.value, category: "" }); setErrors({}); }} />
              <TrendingUp className={`w-4 h-4 mr-2 ${formData.type === "income" ? 'text-emerald-400' : ''}`} />
              <span className='font-medium text-sm'>Income</span>
            </label>
          </div>
        </div>

        {/* Description */}
        <div>
          <label className='block text-zinc-400 text-xs font-semibold mb-2 uppercase tracking-wider'>Description</label>
          <input
            type='text' value={formData.description} placeholder="e.g., Grocery shopping"
            onChange={(e) => {
              setFormData({ ...formData, description: e.target.value });
              if (errors.description) setErrors({ ...errors, description: "" });
            }}
            className={`w-full px-4 py-3 bg-zinc-950 border rounded-xl text-white placeholder-zinc-600 focus:outline-none focus:ring-1 transition-all ${errors.description ? "border-rose-500 focus:ring-rose-500" : "border-zinc-800 focus:border-indigo-500 focus:ring-indigo-500"}`} 
          />
          {errors.description && <p className='text-rose-400 text-xs mt-1.5 flex items-center'><AlertCircle className='w-3 h-3 mr-1' />{errors.description}</p>}
        </div>

        {/* Amount */}
        <div>
          <label className='block text-zinc-400 text-xs font-semibold mb-2 uppercase tracking-wider'>Amount</label>
          <div className='relative'>
            <span className='absolute left-4 top-1/2 transform -translate-y-1/2 text-zinc-500 font-medium'>$</span>
            <input
              type='number' value={formData.amount} step="0.01" placeholder="0.00"
              onChange={(e) => {
                setFormData({ ...formData, amount: e.target.value });
                if (errors.amount) setErrors({ ...errors, amount: "" });
              }}
              className={`w-full pl-8 pr-4 py-3 bg-zinc-950 border rounded-xl text-white placeholder-zinc-600 focus:outline-none focus:ring-1 transition-all ${errors.amount ? "border-rose-500 focus:ring-rose-500" : "border-zinc-800 focus:border-indigo-500 focus:ring-indigo-500"}`} 
            />
          </div>
          {errors.amount && <p className='text-rose-400 text-xs mt-1.5 flex items-center'><AlertCircle className='w-3 h-3 mr-1' />{errors.amount}</p>}
        </div>

        <div className="grid grid-cols-2 gap-4">
          {/* Category */}
          <div>
            <label className='block text-zinc-400 text-xs font-semibold mb-2 uppercase tracking-wider'>Category</label>
            <select
              value={formData.category}
              onChange={(e) => {
                setFormData({ ...formData, category: e.target.value });
                if (errors.category) setErrors({ ...errors, category: "" });
              }}
              className={`w-full px-4 py-3 bg-zinc-950 border rounded-xl text-white focus:outline-none focus:ring-1 transition-all appearance-none ${errors.category ? "border-rose-500 focus:ring-rose-500" : "border-zinc-800 focus:border-indigo-500 focus:ring-indigo-500"}`}>
              <option value="">Select...</option>
              {categories[formData.type as ExpenseType].map((cat) => (
                <option key={cat} value={cat} className='bg-zinc-900'>{cat}</option>
              ))}
            </select>
            {errors.category && <p className='text-rose-400 text-xs mt-1.5 flex items-center'><AlertCircle className='w-3 h-3 mr-1' />{errors.category}</p>}
          </div>

          {/* Date */}
          <div>
            <label className='block text-zinc-400 text-xs font-semibold mb-2 uppercase tracking-wider'>Date</label>
            <input
              type="date" value={formData.date}
              onChange={(e) => {
                setFormData({ ...formData, date: e.target.value });
                if (errors.date) setErrors({ ...errors, date: "" });
              }}
              className={`w-full px-4 py-3 bg-zinc-950 border rounded-xl text-white focus:outline-none focus:ring-1 transition-all ${errors.date ? "border-rose-500 focus:ring-rose-500" : "border-zinc-800 focus:border-indigo-500 focus:ring-indigo-500"}`} 
            />
            {errors.date && <p className='text-rose-400 text-xs mt-1.5 flex items-center'><AlertCircle className='w-3 h-3 mr-1' />{errors.date}</p>}
          </div>
        </div>

        <div className='pt-2 flex gap-3'>
          <button type='button' onClick={handleSubmit} className='flex-1 bg-indigo-600 text-white py-3 px-6 rounded-xl font-medium hover:bg-indigo-500 transition-colors shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:ring-offset-zinc-900'>
            {editingId ? "Update Entry" : "Add Entry"}
          </button>

          {editingId && (
            <button type='button' onClick={cancelEdit} className='px-6 py-3 border border-zinc-700 text-zinc-300 rounded-xl hover:bg-zinc-800 hover:text-white transition-colors focus:outline-none'>
              Cancel
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

export default AddExpensesForm