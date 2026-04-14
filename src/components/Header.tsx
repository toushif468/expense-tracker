import { Wallet } from 'lucide-react'

const Header = () => {
  return (
    <div className='flex flex-col items-center text-center mb-8 pt-4'>
      <div className='flex items-center justify-center mb-4'>
        <div className='p-3 bg-zinc-900 border border-zinc-800 rounded-2xl shadow-sm'>
          <Wallet className='w-8 h-8 text-indigo-400' />
        </div>
      </div>
      <h1 className='text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-2'>
        Finance Management
      </h1>
      <p className='text-zinc-400 text-lg'>Master your finances with style.</p>
    </div>
  )
}

export default Header