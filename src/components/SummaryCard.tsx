import { DollarSign, TrendingDown, TrendingUp } from 'lucide-react'
import React from 'react'

interface SummaryCardProps {
  totalIncome: number
  totalExpenses: number
  balance: number
}

const SummaryCard: React.FC<SummaryCardProps> = ({ totalIncome, totalExpenses, balance }) => {
  return (
    <div className='grid grid-cols-1 md:grid-cols-3 gap-4 mb-8'>
      {/* Income Card */}
      <div className='bg-zinc-900 border border-zinc-800 rounded-3xl p-6 relative overflow-hidden group hover:border-zinc-700 transition-colors'>
        <div className='flex items-center justify-between relative z-10'>
          <div>
            <p className='text-zinc-400 text-xs font-semibold uppercase tracking-wider mb-1'>Total Income</p>
            <p className='text-3xl font-bold text-emerald-400'>
              ${totalIncome.toFixed(2)}
            </p>
          </div>
          <div className='p-3 bg-emerald-500/10 rounded-xl'>
            <TrendingUp className='w-6 h-6 text-emerald-400' />
          </div>
        </div>
        <div className="absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 bg-emerald-500/5 rounded-full blur-2xl group-hover:bg-emerald-500/10 transition-colors"></div>
      </div>

      {/* Expense Card */}
      <div className='bg-zinc-900 border border-zinc-800 rounded-3xl p-6 relative overflow-hidden group hover:border-zinc-700 transition-colors'>
        <div className='flex items-center justify-between relative z-10'>
          <div>
            <p className='text-zinc-400 text-xs font-semibold uppercase tracking-wider mb-1'>Total Expense</p>
            <p className='text-3xl font-bold text-rose-400'>
              ${totalExpenses.toFixed(2)}
            </p>
          </div>
          <div className='p-3 bg-rose-500/10 rounded-xl'>
            <TrendingDown className='w-6 h-6 text-rose-400' />
          </div>
        </div>
        <div className="absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 bg-rose-500/5 rounded-full blur-2xl group-hover:bg-rose-500/10 transition-colors"></div>
      </div>

      {/* Balance Card */}
      <div className='bg-zinc-900 border border-zinc-800 rounded-3xl p-6 relative overflow-hidden group hover:border-zinc-700 transition-colors'>
        <div className='flex items-center justify-between relative z-10'>
          <div>
            <p className='text-zinc-400 text-xs font-semibold uppercase tracking-wider mb-1'>Net Balance</p>
            <p className={`text-3xl font-bold ${balance >= 0 ? 'text-white' : 'text-rose-400'}`}>
              ${Math.abs(balance).toFixed(2)}
            </p>
          </div>
          <div className={`p-3 rounded-xl ${balance >= 0 ? 'bg-indigo-500/10' : 'bg-rose-500/10'}`}>
            <DollarSign className={`w-6 h-6 ${balance >= 0 ? 'text-indigo-400' : 'text-rose-400'}`} />
          </div>
        </div>
        <div className={`absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 rounded-full blur-2xl transition-colors ${balance >= 0 ? 'bg-indigo-500/5 group-hover:bg-indigo-500/10' : 'bg-rose-500/5 group-hover:bg-rose-500/10'}`}></div>
      </div>
    </div>
  )
}

export default SummaryCard