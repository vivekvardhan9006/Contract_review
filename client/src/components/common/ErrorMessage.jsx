import React from 'react'
import { X } from 'lucide-react'

const ErrorMessage = ({ message, onClose }) => {
  if (!message) return null

  return (
    <div className="fixed top-4 right-4 max-w-md animate-slide-down z-50">
      <div className="bg-red-50 dark:bg-red-900 border border-red-200 dark:border-red-700 rounded-lg p-4 flex items-start gap-3">
        <div className="flex-1">
          <h3 className="font-semibold text-red-800 dark:text-red-200">Error</h3>
          <p className="text-red-700 dark:text-red-300 text-sm mt-1">{message}</p>
        </div>
        {onClose && (
          <button
            onClick={onClose}
            className="text-red-600 dark:text-red-400 hover:text-red-800 dark:hover:text-red-300"
          >
            <X size={18} />
          </button>
        )}
      </div>
    </div>
  )
}

export default ErrorMessage
