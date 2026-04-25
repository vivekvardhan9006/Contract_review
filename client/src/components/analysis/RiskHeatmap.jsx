import React, { useState } from 'react'
import { getRiskColor } from '../../utils/constants'

const RiskHeatmap = ({ clauses = [], onClauseClick }) => {
  const [hoveredClause, setHoveredClause] = useState(null)

  // Use uniform blocks for each clause for aesthetic rather than character length
  // The user requested visually engaging items
  const totalLength = clauses.length || 1
  
  return (
    <div className="flex flex-col gap-6 w-full">
      
      {/* Heatmap Bar */}
      <div className="relative h-14 bg-gray-100/50 dark:bg-gray-800/50 backdrop-blur-sm rounded-xl overflow-hidden border border-gray-200/50 dark:border-gray-700/50 shadow-inner p-1 flex gap-1">
        {clauses.map((clause) => {
          return (
            <div
              key={clause.id}
              onClick={() => onClauseClick && onClauseClick(clause.id)}
              className="relative h-full flex-1 rounded-lg heatmap-cell transition-all duration-300 hover:opacity-100 hover:scale-[1.02] cursor-pointer shadow-sm z-0 hover:z-10 group"
              style={{
                backgroundColor: getRiskColor(clause.risk_score),
                opacity: hoveredClause === null || hoveredClause?.id === clause.id ? 0.9 : 0.4
              }}
              onMouseEnter={() => setHoveredClause(clause)}
              onMouseLeave={() => setHoveredClause(null)}
            >
              <div className="absolute inset-0 bg-white/10 opacity-0 hover:opacity-100 transition-opacity rounded-lg mix-blend-overlay"></div>
              
              {/* Tooltip */}
              <div 
                className={`absolute bottom-full left-1/2 transform -translate-x-1/2 mb-3 bg-gray-900/90 dark:bg-black/90 backdrop-blur-md text-white px-4 py-3 rounded-xl shadow-2xl w-64 border border-gray-700/50 pointer-events-none transition-all duration-200 z-50 ${hoveredClause?.id === clause.id ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'}`}
              >
                <div className="flex items-center gap-2 mb-2">
                  <span className="w-2 h-2 rounded-full" style={{ backgroundColor: getRiskColor(clause.risk_score) }}></span>
                  <p className="font-bold text-sm tracking-wide">{clause.risk_level} Risk</p>
                  <span className="ml-auto font-black">{clause.risk_score}%</span>
                </div>
                <p className="text-gray-300 text-xs leading-relaxed line-clamp-3">{clause.text}</p>
                <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-4 h-4 bg-gray-900/90 dark:bg-black/90 rotate-45 border-r border-b border-gray-700/50"></div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Legend & Stats via small compact pills */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex gap-4">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-emerald-500 rounded-full shadow-[0_0_8px_rgba(16,185,129,0.5)]"></div>
            <span className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Low</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-amber-500 rounded-full shadow-[0_0_8px_rgba(245,158,11,0.5)]"></div>
            <span className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Medium</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-red-500 rounded-full shadow-[0_0_8px_rgba(239,68,68,0.5)]"></div>
            <span className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">High</span>
          </div>
        </div>
        <p className="text-xs font-medium text-gray-400">
          Showing {clauses.length} clause(s)
        </p>
      </div>

    </div>
  )
}

export default RiskHeatmap
