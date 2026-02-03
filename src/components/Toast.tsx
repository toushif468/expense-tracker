import { AlertCircle, Check, X } from 'lucide-react'
import React from 'react'

type Toast = { id: number; 
  message: string; 
  type: 'success' | 'error' | 'info' };
interface ToastProps {
  toasts: Toast[];
  removeToast: (id: number) => void;
}

const Toast = ({ toasts, removeToast }: ToastProps) => {

  // map method logic
  return (
    <div className="fixed top-4 right-4 z-50 space-y-2">
      {toasts.map((t) => (
        <div
          key={t.id}
          className={`flex items-center p-4 rounded-lg shadow-lg backdrop-blur-sm border transform transition-all duration-300 ease-in-out ${`Toast.type === "Success" ? bg-green-700 border-green-700 text-green-100 : bg-yellow-700 border-red-500 text-yellow-100`}`}
        >
          {t.type === 'success' && (
            <Check className="w-5 h-5 mr-2 shrink-0" />
          ) }
          {t.type === 'error' && (
            <AlertCircle className="w-5 h-5 mr-2 shrink-0" />
          ) }

          {t.type === 'info' && 
            <AlertCircle className="w-5 h-5 mr-2 shrink-0" />
          }

          <span className="mr-2">{t.message}</span>

          <button
            onClick={() => removeToast(t.id)}
            className="ml-auto text-gray-300 hover:text-white transition-colors"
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