import React from 'react'

const LoadingSpinner = ({ size = 'md', message = 'Loading...' }) => {
  const sizeClasses = {
    sm: 'w-8 h-8',
    md: 'w-12 h-12',
    lg: 'w-16 h-16'
  }

  return (
    <div className="flex flex-col items-center justify-center gap-3">
      <div className={`${sizeClasses[size]} border-4 border-gray-200 dark:border-gray-700 border-t-blue-500 rounded-full spinner`}></div>
      {message && <p className="text-gray-600 dark:text-gray-400 text-sm">{message}</p>}
    </div>
  )
}

export default LoadingSpinner
