import React, { useState, useMemo } from 'react'
import { Shield, TrendingUp, Download, ArrowLeft, Filter } from 'lucide-react'
import RiskScoreCard from '../components/analysis/RiskScoreCard'
import ClauseBreakdownTable from '../components/analysis/ClauseBreakdownTable'
import RiskHeatmap from '../components/analysis/RiskHeatmap'
import ContractViewer from '../components/analysis/ContractViewer'
import ClauseExplorer from '../components/analysis/ClauseExplorer'
import PDFExport from '../components/export/PDFExport'

const DashboardPage = ({ analysisData, onNavigate }) => {
  const [showExportModal, setShowExportModal] = useState(false)
  const [selectedClauseId, setSelectedClauseId] = useState(null)
  const [activeFilter, setActiveFilter] = useState(null)

  const clauses = analysisData?.clauses || []

  const filteredClauses = useMemo(() => {
    if (!activeFilter) return clauses;
    return clauses.filter(c => c.risk_level === activeFilter);
  }, [clauses, activeFilter]);

  const handleFilterClick = (level) => {
    setActiveFilter(prev => prev === level ? null : level);
  }

  const selectedClause = useMemo(() => {
    return clauses.find(c => c.id === selectedClauseId) || null;
  }, [clauses, selectedClauseId]);

  return (
    <div className="h-screen flex flex-col bg-gradient-to-br from-blue-50/50 via-indigo-50/30 to-purple-50/50 dark:from-gray-900 dark:via-gray-900/95 dark:to-gray-800 overflow-hidden">
      {/* Top Navbar */}
      <header className="flex-none h-20 px-8 glass-panel border-b-0 flex items-center justify-between z-20">
        <div className="flex items-center gap-6">
          <button
            onClick={() => onNavigate('landing')}
            className="flex items-center gap-2 px-4 py-2 text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-all btn-hover"
          >
            <ArrowLeft size={20} />
            Back
          </button>
          <div className="h-8 w-px bg-gray-300 dark:bg-gray-700"></div>
          <div>
            <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400">
              Contract Intelligence
            </h1>
            <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">
              {analysisData?.filename || 'Analyzing Contract Document'}
            </p>
          </div>
        </div>
        <div className="flex gap-4">
          <button
            onClick={() => setShowExportModal(true)}
            className="flex items-center gap-2 px-6 py-2.5 bg-gradient-to-r from-indigo-500 to-blue-600 hover:from-indigo-600 hover:to-blue-700 text-white font-semibold rounded-xl shadow-lg hover:shadow-indigo-500/30 transition-all hover-lift"
          >
            <Download size={18} />
            Export Report
          </button>
        </div>
      </header>

      {/* Main Split Screen */}
      <main className="flex-1 flex gap-6 p-6 overflow-hidden relative">
        
        {/* LEFT PANE - Contract Document */}
        <section className="w-1/2 h-full rounded-2xl flex flex-col relative fade-in" style={{ animationDelay: '0.1s' }}>
           <ContractViewer 
             clauses={clauses} 
             selectedClauseId={selectedClauseId} 
             onSelectClause={setSelectedClauseId} 
           />
        </section>

        {/* RIGHT PANE - Analytics & Details */}
        <section className={`transition-all duration-500 ease-out flex-1 h-full overflow-y-auto custom-scrollbar space-y-6 fade-in pr-2 ${selectedClauseId ? 'w-[calc(50%-450px)]' : 'w-1/2'}`} style={{ animationDelay: '0.2s' }}>
          
          {/* Risk Filter Cards */}
          <div className="grid xl:grid-cols-2 gap-4">
            <RiskScoreCard
              score={analysisData?.risk_score || 0}
              title="Overall Risk Severity"
              icon={Shield}
            />
            <RiskScoreCard
              score={analysisData?.compliance_score || 0}
              title="Compliance Score"
              icon={TrendingUp}
            />
          </div>

          <div className="glass-panel p-6 rounded-2xl space-y-6">
             <div className="flex justify-between items-end">
               <h3 className="text-lg font-bold text-gray-800 dark:text-white flex items-center gap-2">
                 <Filter size={18} className="text-blue-500"/> Risk Categories
               </h3>
               {activeFilter && (
                 <button onClick={() => setActiveFilter(null)} className="text-xs text-blue-500 hover:underline">
                   Clear Filter
                 </button>
               )}
             </div>
             
             {/* Interactive Hazard Filter Cards */}
             <div className="grid grid-cols-3 gap-4">
                <div 
                   onClick={() => handleFilterClick('Low')}
                   className={`p-4 rounded-xl cursor-pointer border transition-all duration-300 ${activeFilter === 'Low' ? 'bg-emerald-100/50 dark:bg-emerald-900/40 border-emerald-400 shadow-md ring-2 ring-emerald-500/30 scale-[1.02]' : 'glass-panel hover-scale border-transparent dark:border-transparent'} text-center`}
                >
                  <span className="text-emerald-600 dark:text-emerald-400 font-bold block mb-1">Low Risk</span>
                  <span className="text-3xl font-black text-gray-800 dark:text-white">
                     {clauses.filter(c => c.risk_level === 'Low').length}
                  </span>
                </div>
                <div 
                   onClick={() => handleFilterClick('Medium')}
                   className={`p-4 rounded-xl cursor-pointer border transition-all duration-300 ${activeFilter === 'Medium' ? 'bg-amber-100/50 dark:bg-amber-900/40 border-amber-400 shadow-md ring-2 ring-amber-500/30 scale-[1.02]' : 'glass-panel hover-scale border-transparent dark:border-transparent'} text-center`}
                >
                  <span className="text-amber-600 dark:text-amber-400 font-bold block mb-1">Medium Risk</span>
                  <span className="text-3xl font-black text-gray-800 dark:text-white">
                     {clauses.filter(c => c.risk_level === 'Medium').length}
                  </span>
                </div>
                <div 
                   onClick={() => handleFilterClick('High')}
                   className={`p-4 rounded-xl cursor-pointer border transition-all duration-300 ${activeFilter === 'High' ? 'bg-red-100/50 dark:bg-red-900/40 border-red-400 shadow-md ring-2 ring-red-500/30 scale-[1.02]' : 'glass-panel hover-scale border-transparent dark:border-transparent'} text-center`}
                >
                  <span className="text-red-500 dark:text-red-400 font-bold block mb-1">High Risk</span>
                  <span className="text-3xl font-black text-gray-800 dark:text-white">
                     {clauses.filter(c => c.risk_level === 'High').length}
                  </span>
                </div>
             </div>
          </div>

          <div className="glass-panel p-6 rounded-2xl">
            <h3 className="text-lg font-bold text-gray-800 dark:text-white mb-4">Risk Distribution Heatmap</h3>
            <RiskHeatmap 
               clauses={filteredClauses} 
               onClauseClick={(id) => setSelectedClauseId(id)}
            />
          </div>

          <div className="glass-panel p-6 rounded-2xl mb-24 lg:mb-0">
            <h3 className="text-lg font-bold text-gray-800 dark:text-white mb-4">
              {activeFilter ? `${activeFilter} Risk Clauses` : 'All Clauses'}
            </h3>
            <ClauseBreakdownTable 
               clauses={filteredClauses} 
               onSelectClause={(id) => setSelectedClauseId(id)}
               selectedClauseId={selectedClauseId}
            />
          </div>
          
        </section>

        {/* Inline sliding Clause Details Panel when selected */}
        {selectedClause && (
           <aside className="w-[420px] h-full flex-shrink-0 relative fade-in slide-up ml-4">
             <ClauseExplorer clause={selectedClause} onClose={() => setSelectedClauseId(null)} />
           </aside>
        )}
      </main>

      {/* Export Modal */}
      {showExportModal && (
        <PDFExport
          analysisData={analysisData}
          onClose={() => setShowExportModal(false)}
        />
      )}
    </div>
  )
}

export default DashboardPage
