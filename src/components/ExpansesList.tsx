import { Calendar, DollarSign, Edit2, Tag, Trash2, TrendingDown, TrendingUp } from 'lucide-react'
import type { Expense } from '../types/expense';

interface ExpensesListProps {
  filterExpenses: Expense[];
  handleEdit: (expense: Expense) => void;
  handleDelete: (id: number) => void;
}

const ExpensesList = ({ filterExpenses, handleEdit, handleDelete }: ExpensesListProps) => {
  return (
    <div className='p-6 min-h-[400px]'>
      {filterExpenses.length === 0 ? (
        <div className='h-full flex flex-col items-center justify-center py-20 text-center'>
          <div className='p-5 bg-zinc-900 border border-zinc-800 rounded-full mb-4 shadow-sm'>
            <DollarSign className='w-8 h-8 text-zinc-500' />
          </div>
          <p className='text-zinc-200 font-medium text-lg mb-1'>No entries found</p>
          <p className='text-zinc-500 text-sm'>Start by adding your first transaction on the left.</p>
        </div>
      ) : (
        <div className='space-y-3'>
          {filterExpenses.map((exp) => (
            <div key={exp.id} className='group flex items-center justify-between p-4 bg-zinc-900/40 rounded-2xl border border-zinc-800/50 hover:bg-zinc-800/60 hover:border-zinc-700 transition-all duration-200'>

              <div className='flex items-center space-x-4'>
                <div className={`p-3 rounded-xl flex-shrink-0 ${exp.type === "income" ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20" : "bg-rose-500/10 text-rose-400 border border-rose-500/20"}`}>
                  {exp.type === "income" ? <TrendingUp className='h-5 w-5' /> : <TrendingDown className='h-5 w-5' />}
                </div>

                <div>
                  <p className='font-medium text-zinc-100'>{exp.description}</p>
                  <div className='flex items-center space-x-4 text-xs text-zinc-500 mt-1.5'>
                    <span className='flex items-center bg-zinc-800/50 px-2 py-0.5 rounded-md'>
                      <Tag className='w-3 h-3 mr-1.5' />
                      {exp.category}
                    </span>
                    <span className='flex items-center'>
                      <Calendar className='w-3 h-3 mr-1.5' />
                      {new Date(exp.date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                    </span>
                  </div>
                </div>
              </div>

              <div className='flex flex-col items-end space-y-2'>
                <span className={`font-semibold ${exp.type === "income" ? "text-emerald-400" : "text-rose-400"}`}>
                  {exp.type === "income" ? "+" : "-"}${exp.amount.toFixed(2)}
                </span>

                {/* Actions - show clearly on hover for desktop, always for mobile */}
                <div className='flex space-x-1 opacity-100 lg:opacity-0 group-hover:opacity-100 transition-opacity'>
                  <button onClick={() => handleEdit(exp)} className='p-1.5 text-zinc-500 hover:text-indigo-400 hover:bg-indigo-500/10 rounded-lg transition-colors'>
                    <Edit2 className='w-4 h-4' />
                  </button>
                  <button onClick={() => handleDelete(exp.id)} className='p-1.5 text-zinc-500 hover:text-rose-400 hover:bg-rose-500/10 rounded-lg transition-colors'>
                    <Trash2 className='w-4 h-4' />
                  </button>
                </div>
              </div>

            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default ExpensesList