import React from 'react'
import { getRiskColor, getRiskBgColor } from '../../utils/constants'

const ClauseBreakdownTable = ({ clauses = [], onSelectClause, selectedClauseId }) => {
  return (
    <div className="overflow-x-auto rounded-xl border border-gray-200/50 dark:border-gray-700/50 shadow-inner">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="bg-gray-50/50 dark:bg-gray-800/50 backdrop-blur-md border-b border-gray-200/50 dark:border-gray-700/50">
            <th className="px-6 py-4 text-xs tracking-wider uppercase text-gray-500 dark:text-gray-400 font-bold">Clause Text</th>
            <th className="px-6 py-4 text-xs tracking-wider uppercase text-gray-500 dark:text-gray-400 font-bold">Severity</th>
            <th className="px-6 py-4 text-xs tracking-wider uppercase text-gray-500 dark:text-gray-400 font-bold">Score</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100/50 dark:divide-gray-700/50">
          {clauses.map((clause) => {
             const isSelected = clause.id === selectedClauseId;
             return (
              <tr 
                key={clause.id}
                onClick={() => onSelectClause(clause.id)}
                className={`transition-all duration-300 cursor-pointer ${
                  isSelected 
                    ? 'bg-blue-50/50 dark:bg-blue-900/20' 
                    : 'hover:bg-gray-50/50 dark:hover:bg-gray-700/30 bg-transparent'
                }`}
              >
                <td className="px-6 py-4 w-1/2">
                  <p className={`text-sm font-medium line-clamp-2 ${isSelected ? 'text-gray-900 dark:text-white' : 'text-gray-700 dark:text-gray-300'}`}>
                    {clause.text}
                  </p>
                </td>
                <td className="px-6 py-4">
                  <span
                    className="px-3 py-1 rounded-full text-xs font-bold shadow-sm"
                    style={{
                      color: getRiskColor(clause.risk_score),
                      backgroundColor: `${getRiskColor(clause.risk_score)}20`,
                      border: `1px solid ${getRiskColor(clause.risk_score)}40`
                    }}
                  >
                    {clause.risk_level}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-20 bg-gray-200/50 dark:bg-gray-700/50 backdrop-blur-sm rounded-full h-1.5 overflow-hidden shadow-inner">
                      <div
                        className="h-full transition-all duration-1000 ease-out"
                        style={{
                          width: `${clause.risk_score}%`,
                          backgroundColor: getRiskColor(clause.risk_score),
                          boxShadow: `0 0 8px ${getRiskColor(clause.risk_score)}`
                        }}
                      />
                    </div>
                    <span className="text-sm font-bold text-gray-700 dark:text-gray-300 min-w-[2rem]">
                      {clause.risk_score}%
                    </span>
                  </div>
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
      {clauses.length === 0 && (
        <div className="p-8 text-center text-gray-500 dark:text-gray-400 font-medium">
          No clauses found for the selected filter.
        </div>
      )}
    </div>
  )
}

export default ClauseBreakdownTable
