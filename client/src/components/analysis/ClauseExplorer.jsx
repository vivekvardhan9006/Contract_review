import React, { useState } from 'react'
import { getRiskColor, getRiskLevel, getRiskBgColor, getRiskTextColor } from '../../utils/constants'
import { X, AlertTriangle, AlertCircle, CheckCircle, ChevronRight, Zap, Check } from 'lucide-react'

const ClauseExplorer = ({ clause, onClose }) => {
  const [requestSent, setRequestSent] = useState(false)
  const level = getRiskLevel(clause.risk_score)
  const bgColor = getRiskBgColor(clause.risk_score)
  const textColor = getRiskTextColor(clause.risk_score)

  const handleRequestReview = () => {
    setRequestSent(true)
    setTimeout(() => setRequestSent(false), 3000)
  }

  const icons = {
    'Low': <CheckCircle size={28} />,
    'Medium': <AlertCircle size={28} />,
    'High': <AlertTriangle size={28} />,
  }

  return (
    <div className="h-full w-full glass-panel border border-white/30 dark:border-gray-700/60 rounded-2xl flex flex-col overflow-hidden shadow-2xl relative">
      
      {/* Highlight Top Border based on Risk */}
      <div 
        className="absolute top-0 left-0 right-0 h-1" 
        style={{ backgroundColor: getRiskColor(clause.risk_score) }} 
      />

      <div className="flex-none sticky top-0 backdrop-blur-xl bg-white/40 dark:bg-gray-800/40 border-b border-gray-200/50 dark:border-gray-700/50 p-5 flex items-center justify-between z-10">
        <h2 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-300">Clause Details</h2>
        <button
          onClick={onClose}
          className="p-1.5 hover:bg-gray-200/50 dark:hover:bg-gray-700/50 rounded-lg text-gray-500 transition-all btn-hover"
        >
          <X size={20} />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar">
        
        {/* Risk Metrics */}
        <div className="grid grid-cols-2 gap-4">
          {/* Risk Level */}
          <div className={`rounded-2xl p-4 ${bgColor} border border-current border-opacity-10 shadow-sm relative overflow-hidden group`}>
            <div className="absolute -right-4 -bottom-4 opacity-5 group-hover:scale-110 transition-transform">
               {icons[level]}
            </div>
            <div className={`flex flex-col gap-1 ${textColor}`}>
              <div className="flex items-center gap-2">
                 {icons[level]}
                 <p className="text-xs font-bold uppercase tracking-widest opacity-80">Risk Level</p>
              </div>
              <p className="text-3xl font-black mt-1 tracking-tight">{level}</p>
            </div>
          </div>

          {/* Risk Score */}
          <div className="rounded-2xl p-4 bg-blue-50/50 dark:bg-blue-900/30 border border-blue-200/50 dark:border-blue-800/50 backdrop-blur-sm shadow-sm flex flex-col justify-center relative overflow-hidden">
             
             <p className="text-xs font-bold uppercase tracking-widest text-blue-700 dark:text-blue-300 opacity-80 mb-2">Severity Score</p>
             <div className="flex items-end gap-1">
                <p className="text-4xl font-extrabold text-blue-900 dark:text-blue-100">{clause.risk_score}</p>
                <span className="text-blue-700/50 font-bold mb-1">/100</span>
             </div>
             
             <div className="absolute right-0 top-0 bottom-0 w-24">
                <svg className="w-full h-full transform -rotate-90 scale-90 opacity-20">
                  <circle cx="50%" cy="50%" r="30%" fill="none" stroke="currentColor" strokeWidth="6" className="text-blue-500" />
                  <circle cx="50%" cy="50%" r="30%" fill="none" stroke={getRiskColor(clause.risk_score)} strokeWidth="6" strokeDasharray={`${2 * Math.PI * 30 * (clause.risk_score / 100)} 1000`} strokeLinecap="round" className="transition-all duration-1000 delay-300" />
                </svg>
             </div>
          </div>
        </div>

        {/* AI Explanation Insight */}
        <div className="bg-gradient-to-br from-indigo-50/50 to-purple-50/50 dark:from-indigo-900/20 dark:to-purple-900/20 rounded-2xl p-5 border border-indigo-100/50 dark:border-indigo-800/30 shadow-sm relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-5 text-indigo-500">
             <Zap size={64} />
          </div>
          <h3 className="text-sm font-bold text-indigo-900 dark:text-indigo-200 mb-3 flex items-center gap-2 uppercase tracking-wide">
            <Zap size={16} className="text-indigo-500"/> AI Explanation
          </h3>
          <p className="text-gray-700 dark:text-gray-300 leading-relaxed relative z-10 text-[15px]">
            {clause.explanation}
          </p>
        </div>

        {/* Action Recommendation */}
        <div className="rounded-2xl p-5 border shadow-sm transition-all border-gray-200/50 dark:border-gray-700/50 bg-white/40 dark:bg-gray-800/40">
          <h3 className="text-sm font-bold text-gray-800 dark:text-gray-200 mb-3 uppercase tracking-wide">
            Suggested Action
          </h3>
          <div className="flex items-start gap-3">
             <div className="mt-0.5">
                <ChevronRight size={18} className={textColor} />
             </div>
             <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                {level === 'High'
                  ? 'This clause introduces critical liability. It requires immediate attention and strict revision before proceeding. Escalate to legal counsel.'
                  : level === 'Medium'
                  ? 'Review this clause carefully. Consider negotiating modifications to reduce ambiguity and cap potential obligations.'
                  : 'This clause is generally standard and acceptable. Monitor for any specific operational constraints.'}
             </p>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="flex-none p-5 bg-gray-50/50 dark:bg-gray-800/50 backdrop-blur-md border-t border-gray-200/50 dark:border-gray-700/50 mt-auto">
        <button 
          onClick={handleRequestReview}
          disabled={requestSent}
          className={`w-full py-3 text-white font-bold rounded-xl shadow-lg transition-all flex justify-center items-center gap-2 ${
            requestSent 
              ? 'bg-emerald-500 cursor-not-allowed shadow-emerald-500/30' 
              : 'bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 hover:shadow-xl hover:-translate-y-0.5'
          }`}
        >
          {requestSent ? (
            <>
              <Check size={20} className="animate-fade-in" />
              Review Requested
            </>
          ) : (
            'Request Legal Review'
          )}
        </button>
      </div>
    </div>
  )
}

export default ClauseExplorer
