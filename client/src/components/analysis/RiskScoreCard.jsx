import React from 'react'
import AnimatedCounter from './AnimatedCounter'
import { getRiskColor, getRiskLevel } from '../../utils/constants'

const RiskScoreCard = ({ score, title = 'Risk Score', icon: Icon, onClick, isSelectable, active }) => {
  const color = getRiskColor(score)
  const level = getRiskLevel(score)

  return (
    <div 
      onClick={onClick}
      className={`glass-panel cursor-pointer rounded-2xl p-6 transition-all duration-300 ${
        isSelectable ? (active ? 'ring-2 ring-blue-500 scale-105 shadow-xl glass-panel-hover' : 'hover-scale opacity-70 hover:opacity-100') : 'hover-lift'
      }`}
    >
      <div className="flex items-start justify-between mb-4">
        <div>
          <p className="text-gray-500 dark:text-gray-400 text-sm font-semibold uppercase tracking-wider mb-2">{title}</p>
          <div className="text-5xl font-extrabold text-gray-900 dark:text-white flex items-baseline gap-1">
            <AnimatedCounter target={score} />
            <span className="text-gray-400 text-2xl font-medium">%</span>
          </div>
        </div>
        {Icon && (
          <div className="p-4 bg-gray-50/50 dark:bg-gray-800/50 backdrop-blur-sm rounded-xl text-gray-700 dark:text-gray-300 shadow-sm border border-gray-100 dark:border-gray-700">
            <Icon size={28} />
          </div>
        )}
      </div>

      <div className="flex items-center justify-between mt-6">
        <div className="flex-1">
          <div className="w-full bg-gray-100/50 dark:bg-gray-700/50 backdrop-blur-sm rounded-full h-3 overflow-hidden border border-gray-200/50 dark:border-gray-600/50 shadow-inner">
            <div
              className="h-full progress-fill transition-all duration-1000 ease-out"
              style={{
                width: `${score}%`,
                backgroundColor: color,
                boxShadow: `0 0 10px ${color}`
              }}
            />
          </div>
        </div>
        <span
          className="ml-4 px-4 py-1.5 rounded-full text-sm font-bold shadow-sm backdrop-blur-md"
          style={{
            color: color,
            backgroundColor: `${color}15`,
            border: `1px solid ${color}30`
          }}
        >
          {level}
        </span>
      </div>
    </div>
  )
}

export default RiskScoreCard
