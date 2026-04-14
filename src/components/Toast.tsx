import { AlertCircle, Check, Info, X } from 'lucide-react'
// import React from 'react'
import type { ToastType } from '../App';

interface ToastProps {
  toasts: ToastType[];
  removeToast: (id: number) => void;
}

const Toast = ({ toasts, removeToast }: ToastProps) => {
  const getToastStyles = (type: string) => {
    switch (type) {
      case 'success': return 'bg-zinc-900 border-zinc-800 border-l-emerald-500 text-zinc-100';
      case 'error': return 'bg-zinc-900 border-zinc-800 border-l-rose-500 text-zinc-100';
      case 'info': return 'bg-zinc-900 border-zinc-800 border-l-indigo-500 text-zinc-100';
      default: return 'bg-zinc-900 border-zinc-800 border-l-zinc-500 text-zinc-100';
    }
  }

  const getIcon = (type: string) => {
    switch (type) {
      case 'success': return <Check className="w-5 h-5 mr-3 text-emerald-400 shrink-0" />;
      case 'error': return <AlertCircle className="w-5 h-5 mr-3 text-rose-400 shrink-0" />;
      case 'info': return <Info className="w-5 h-5 mr-3 text-indigo-400 shrink-0" />;
      default: return null;
    }
  }

  return (
    <div className="fixed top-4 right-4 z-50 space-y-3">
      {toasts.map((t) => (
        <div
          key={t.id}
          className={`flex items-center p-4 rounded-xl shadow-2xl border border-l-4 min-w-[300px] transform transition-all duration-300 ease-in-out ${getToastStyles(t.type)}`}
        >
          {getIcon(t.type)}
          
          <span className="mr-4 font-medium text-sm">{t.message}</span>

          <button
            onClick={() => removeToast(t.id)}
            className="ml-auto text-zinc-500 hover:text-zinc-300 bg-zinc-800/50 hover:bg-zinc-800 p-1 rounded-md transition-colors"
            aria-label="dismiss toast"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      ))}
    </div>
  );
};

export default Toast