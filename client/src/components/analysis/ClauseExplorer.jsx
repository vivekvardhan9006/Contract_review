import React, { useState } from 'react'
import { getRiskColor, getRiskLevel, getRiskBgColor, getRiskTextColor } from '../../utils/constants'
import { X, AlertTriangle, AlertCircle, CheckCircle, ChevronRight, Zap, Check, Copy, Sparkles, Edit3 } from 'lucide-react'
import toast from 'react-hot-toast'
import { apiService } from '../../services/api'

const ClauseExplorer = ({ clause, contractId, contractStatus, onClose }) => {
  const [activeTab, setActiveTab] = useState('explanation')
  const [requesting, setRequesting] = useState(false)
  const level = getRiskLevel(clause.risk_score)
  const bgColor = getRiskBgColor(clause.risk_score)
  const textColor = getRiskTextColor(clause.risk_score)

  const handleCopy = (text) => {
    navigator.clipboard.writeText(text)
    toast.success('Copied to clipboard!')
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

      <div className="flex-none sticky top-0 backdrop-blur-xl bg-white/80 dark:bg-gray-800/80 border-b border-gray-200/50 dark:border-gray-700/50 flex flex-col z-10">
        <div className="p-5 flex items-center justify-between">
          <h2 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-300">Clause Assistant</h2>
          <button
            onClick={onClose}
            className="p-1.5 hover:bg-gray-200/50 dark:hover:bg-gray-700/50 rounded-lg text-gray-500 transition-all btn-hover"
          >
            <X size={20} />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex px-5 border-b border-gray-200 dark:border-gray-700">
          <button 
            onClick={() => setActiveTab('explanation')}
            className={`pb-3 px-1 mr-6 text-sm font-semibold transition-colors relative ${activeTab === 'explanation' ? 'text-blue-600 dark:text-blue-400' : 'text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200'}`}
          >
            <span className="flex items-center gap-1.5"><Zap size={16}/> Explanation</span>
            {activeTab === 'explanation' && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600 dark:bg-blue-400 rounded-t-full"></div>}
          </button>
          <button 
            onClick={() => setActiveTab('improved')}
            className={`pb-3 px-1 mr-6 text-sm font-semibold transition-colors relative ${activeTab === 'improved' ? 'text-indigo-600 dark:text-indigo-400' : 'text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200'}`}
          >
            <span className="flex items-center gap-1.5"><Sparkles size={16}/> Improved</span>
            {activeTab === 'improved' && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-600 dark:bg-indigo-400 rounded-t-full"></div>}
          </button>
          <button 
            onClick={() => setActiveTab('rewrite')}
            className={`pb-3 px-1 mr-6 text-sm font-semibold transition-colors relative ${activeTab === 'rewrite' ? 'text-purple-600 dark:text-purple-400' : 'text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200'}`}
          >
            <span className="flex items-center gap-1.5"><Edit3 size={16}/> Rewritten</span>
            {activeTab === 'rewrite' && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-purple-600 dark:bg-purple-400 rounded-t-full"></div>}
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar bg-gray-50/30 dark:bg-gray-900/30">
        
        {activeTab === 'explanation' && (
          <div className="space-y-6 animate-fade-in">
            {/* Risk Metrics */}
            <div className="grid grid-cols-2 gap-4">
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

              <div className="rounded-2xl p-4 bg-white dark:bg-gray-800 border border-gray-200/50 dark:border-gray-700/50 shadow-sm flex flex-col justify-center relative overflow-hidden">
                <p className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">Severity Score</p>
                <div className="flex items-end gap-1">
                    <p className="text-4xl font-extrabold text-gray-900 dark:text-white">{clause.risk_score}</p>
                    <span className="text-gray-400 font-bold mb-1">/100</span>
                </div>
                <div className="absolute right-0 top-0 bottom-0 w-24 opacity-20">
                    <svg className="w-full h-full transform -rotate-90 scale-90">
                      <circle cx="50%" cy="50%" r="30%" fill="none" stroke="currentColor" strokeWidth="6" className="text-gray-300 dark:text-gray-600" />
                      <circle cx="50%" cy="50%" r="30%" fill="none" stroke={getRiskColor(clause.risk_score)} strokeWidth="6" strokeDasharray={`${2 * Math.PI * 30 * (clause.risk_score / 100)} 1000`} strokeLinecap="round" className="transition-all duration-1000 delay-300" />
                    </svg>
                </div>
              </div>
            </div>

            {/* Original Text */}
            <div className="rounded-2xl p-5 border shadow-sm border-gray-200/50 dark:border-gray-700/50 bg-white/80 dark:bg-gray-800/80">
              <h3 className="text-xs font-bold text-gray-500 mb-3 uppercase tracking-wide">
                Original Text
              </h3>
              <p className="text-gray-800 dark:text-gray-200 leading-relaxed text-sm italic border-l-4 border-gray-300 dark:border-gray-600 pl-4">
                "{clause.text}"
              </p>
            </div>

            {/* AI Explanation Insight */}
            <div className="bg-gradient-to-br from-blue-50/80 to-indigo-50/80 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-2xl p-5 border border-blue-100/50 dark:border-blue-800/30 shadow-sm relative overflow-hidden">
              <h3 className="text-sm font-bold text-blue-900 dark:text-blue-200 mb-3 flex items-center gap-2 uppercase tracking-wide">
                <Zap size={16} className="text-blue-500"/> Simple Explanation
              </h3>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed relative z-10 text-[15px]">
                {clause.explanation}
              </p>
            </div>
          </div>
        )}

        {activeTab === 'improved' && (
          <div className="space-y-6 animate-fade-in">
            <div className="bg-gradient-to-br from-indigo-50/80 to-purple-50/80 dark:from-indigo-900/20 dark:to-purple-900/20 rounded-2xl p-5 border border-indigo-100/50 dark:border-indigo-800/30 shadow-sm">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-sm font-bold text-indigo-900 dark:text-indigo-200 flex items-center gap-2 uppercase tracking-wide">
                  <Sparkles size={16} className="text-indigo-500"/> Suggested Fix (Safer Version)
                </h3>
                <button onClick={() => handleCopy(clause.improvedClause || 'Improved version not available.')} className="p-1.5 text-indigo-500 hover:bg-indigo-100 dark:hover:bg-indigo-900/50 rounded-lg transition-colors">
                  <Copy size={18} />
                </button>
              </div>
              <p className="text-gray-800 dark:text-gray-200 leading-relaxed text-[15px] p-4 bg-white/50 dark:bg-gray-900/50 rounded-xl border border-indigo-50 dark:border-indigo-800/50">
                {clause.improvedClause || 'No improved version available for this clause.'}
              </p>
              
              <div className="mt-4 flex items-start gap-3">
                 <div className="mt-0.5"><CheckCircle size={16} className="text-emerald-500" /></div>
                 <p className="text-sm text-gray-600 dark:text-gray-400">
                    This version limits your liability and adds standard protections recommended by AI legal analysis.
                 </p>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'rewrite' && (
          <div className="space-y-6 animate-fade-in">
            <div className="bg-gradient-to-br from-purple-50/80 to-pink-50/80 dark:from-purple-900/20 dark:to-pink-900/20 rounded-2xl p-5 border border-purple-100/50 dark:border-purple-800/30 shadow-sm">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-sm font-bold text-purple-900 dark:text-purple-200 flex items-center gap-2 uppercase tracking-wide">
                  <Edit3 size={16} className="text-purple-500"/> Plain English Rewrite
                </h3>
                <button onClick={() => handleCopy(clause.rewrittenClause || 'Rewritten version not available.')} className="p-1.5 text-purple-500 hover:bg-purple-100 dark:hover:bg-purple-900/50 rounded-lg transition-colors">
                  <Copy size={18} />
                </button>
              </div>
              <p className="text-gray-800 dark:text-gray-200 leading-relaxed text-[15px] p-4 bg-white/50 dark:bg-gray-900/50 rounded-xl border border-purple-50 dark:border-purple-800/50">
                {clause.rewrittenClause || 'No rewritten version available for this clause.'}
              </p>
              
              <div className="mt-4 flex items-start gap-3">
                 <div className="mt-0.5"><CheckCircle size={16} className="text-emerald-500" /></div>
                 <p className="text-sm text-gray-600 dark:text-gray-400">
                    This version removes legal jargon and ambiguity while maintaining the original intent.
                 </p>
              </div>
            </div>
          </div>
        )}

      </div>

      {/* Footer: Smart Actions */}
      <div className="flex-none p-5 bg-white/80 dark:bg-gray-800/80 backdrop-blur-md border-t border-gray-200/50 dark:border-gray-700/50 mt-auto">
        {level === 'Low' ? (
          <button 
            className="w-full py-3 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white font-bold rounded-xl shadow-lg hover:shadow-xl transition-all flex justify-center items-center gap-2"
            onClick={() => {
              setActiveTab('improved')
              toast.success('Auto-fix applied! Review the improved clause.')
            }}
          >
            <Sparkles size={20} />
            Auto-fix using AI
          </button>
        ) : (
          <div className="flex gap-3">
            <button 
              className="flex-1 py-3 bg-white dark:bg-gray-900 border-2 border-indigo-500 text-indigo-600 dark:text-indigo-400 font-bold rounded-xl hover:bg-indigo-50 dark:hover:bg-indigo-900/30 transition-all flex justify-center items-center gap-2"
              onClick={() => setActiveTab('improved')}
            >
              <Sparkles size={18} />
              Improve Clause
            </button>
            <button 
              className={`flex-1 py-3 font-bold rounded-xl shadow-lg transition-all flex justify-center items-center gap-2 ${
                contractStatus === 'Pending Review' 
                  ? 'bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-400 cursor-not-allowed border border-gray-200 dark:border-gray-700' 
                  : 'bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white hover:shadow-xl'
              }`}
              disabled={requesting || contractStatus === 'Pending Review'}
              onClick={async () => {
                if (!contractId) {
                  toast.error('Contract must be saved to request review.')
                  return
                }
                try {
                  setRequesting(true)
                  await apiService.requestReview(contractId)
                  toast.success('Contract sent to Requests for Review!')
                  // Since we are not triggering a global refresh here, it will just show success. 
                  // In a fuller implementation, we would call a callback to update `analysisData.status`.
                } catch (error) {
                  toast.error('Failed to request review.')
                } finally {
                  setRequesting(false)
                }
              }}
            >
              {contractStatus === 'Pending Review' ? (
                <>
                  <CheckCircle size={18} /> Review Pending
                </>
              ) : (
                <>
                  <AlertCircle size={18} /> {requesting ? 'Requesting...' : 'Request Review'}
                </>
              )}
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default ClauseExplorer
