import React, { useEffect, useRef } from 'react';
import { getRiskBgColor } from '../../utils/constants';

const ContractViewer = ({ clauses, selectedClauseId, onSelectClause }) => {
  const containerRef = useRef(null);

  useEffect(() => {
    if (selectedClauseId) {
      const element = document.getElementById(`viewer-clause-${selectedClauseId}`);
      if (element && containerRef.current) {
        // Scroll into view comfortably
        element.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
  }, [selectedClauseId]);

  return (
    <div 
      className="flex flex-col h-full bg-white/40 dark:bg-gray-900/40 backdrop-blur-xl border border-white/20 dark:border-gray-700/50 rounded-2xl shadow-[0_8px_32px_rgba(0,0,0,0.1)] overflow-hidden transition-all"
    >
      <div className="sticky top-0 z-10 bg-white/60 dark:bg-gray-800/60 backdrop-blur-md border-b border-gray-200/50 dark:border-gray-700/50 p-6 flex justify-between items-center">
        <h2 className="text-xl font-bold bg-gradient-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-300 bg-clip-text text-transparent">
          Document Viewer
        </h2>
        <div className="flex gap-2">
           <span className="text-xs font-semibold px-3 py-1 bg-gray-100/50 dark:bg-gray-800/50 rounded-full text-gray-500">
             {clauses?.length || 0} Identified Clauses
           </span>
        </div>
      </div>
      
      <div ref={containerRef} className="flex-1 overflow-y-auto p-6 space-y-4 custom-scrollbar scroll-smooth">
        {clauses?.map((clause) => {
          const isSelected = selectedClauseId === clause.id;
          
          let riskBg = '';
          let riskBorder = '';
          if (clause.risk_level === 'High') {
             riskBg = isSelected ? 'bg-red-500/10 dark:bg-red-500/20' : 'hover:bg-red-50 dark:hover:bg-red-900/20';
             riskBorder = isSelected ? 'border-red-500' : 'border-transparent';
          } else if (clause.risk_level === 'Medium') {
             riskBg = isSelected ? 'bg-amber-500/10 dark:bg-amber-500/20' : 'hover:bg-amber-50 dark:hover:bg-amber-900/20';
             riskBorder = isSelected ? 'border-amber-500' : 'border-transparent';
          } else {
             riskBg = isSelected ? 'bg-emerald-500/10 dark:bg-emerald-500/20' : 'hover:bg-emerald-50 dark:hover:bg-emerald-900/20';
             riskBorder = isSelected ? 'border-emerald-500' : 'border-transparent';
          }

          return (
            <div 
              key={clause.id} 
              id={`viewer-clause-${clause.id}`}
              onClick={() => onSelectClause(clause.id)}
              className={`p-4 rounded-xl cursor-pointer transition-all duration-300 border-l-4 ${riskBg} ${riskBorder} ${isSelected ? 'scale-[1.02] shadow-md' : 'scale-100 hover:shadow-sm hover:translate-x-1'}`}
            >
              <p className={`text-base leading-relaxed ${isSelected ? 'text-gray-900 dark:text-white font-medium' : 'text-gray-700 dark:text-gray-300'}`}>
                {clause.text}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ContractViewer;
