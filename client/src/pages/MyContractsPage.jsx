import React, { useState, useEffect, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { apiService } from '../services/api'
import { Folder, Search, Filter, Calendar, Clock, AlertTriangle, Shield, CheckCircle2, Tag, Plus, Target, ChevronRight, X } from 'lucide-react'
import LoadingSpinner from '../components/common/LoadingSpinner'

const MyContractsPage = ({ setAnalysisData, localContracts = [], onUpdateLocalContracts }) => {
  const [contracts, setContracts] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')
  const [selectedContract, setSelectedContract] = useState(null)
  
  // Task form state
  const [newTaskTitle, setNewTaskTitle] = useState('')
  const [newTaskDate, setNewTaskDate] = useState('')
  const [showTaskForm, setShowTaskForm] = useState(false)
  
  // Tag form state
  const [newTag, setNewTag] = useState('')
  const [showTagForm, setShowTagForm] = useState(false)

  const navigate = useNavigate()

  useEffect(() => {
    fetchContracts()
  }, [])

  const fetchContracts = async () => {
    try {
      setLoading(true)
      const data = await apiService.getSavedContracts()
      setContracts(data)
    } catch (error) {
      console.error('Failed to fetch contracts:', error)
    } finally {
      setLoading(false)
    }
  }

  // Merge server contracts with local accepted contracts
  const allContracts = useMemo(() => {
    const serverIds = new Set(contracts.map(c => c._id))
    const uniqueLocal = localContracts.filter(lc => !serverIds.has(lc._id))
    return [...uniqueLocal, ...contracts]
  }, [contracts, localContracts])

  const handleUpdateLifecycle = async (id, data) => {
    try {
      const updated = await apiService.updateContractLifecycle(id, data)
      setContracts(contracts.map(c => c._id === id ? updated : c))
      if (selectedContract?._id === id) {
        setSelectedContract(updated)
      }
    } catch (error) {
      console.error('Failed to update lifecycle:', error)
    }
  }

  const handleAddTask = async (e) => {
    e.preventDefault()
    if (!newTaskTitle || !selectedContract) return
    
    try {
      const updated = await apiService.addContractTask(selectedContract._id, newTaskTitle, newTaskDate || undefined)
      setContracts(contracts.map(c => c._id === selectedContract._id ? updated : c))
      setSelectedContract(updated)
      setNewTaskTitle('')
      setNewTaskDate('')
      setShowTaskForm(false)
    } catch (error) {
      console.error('Failed to add task:', error)
    }
  }

  const handleToggleTask = async (taskId, currentStatus) => {
    if (!selectedContract) return
    try {
      const updated = await apiService.updateContractTask(selectedContract._id, taskId, { completed: !currentStatus })
      setContracts(contracts.map(c => c._id === selectedContract._id ? updated : c))
      setSelectedContract(updated)
    } catch (error) {
      console.error('Failed to update task:', error)
    }
  }

  const handleAddTag = async (e) => {
    e.preventDefault()
    if (!newTag || !selectedContract) return
    
    const currentTags = selectedContract.tags || []
    if (currentTags.includes(newTag)) return
    
    const updatedTags = [...currentTags, newTag]
    try {
      const updated = await apiService.updateContractLifecycle(selectedContract._id, { tags: updatedTags })
      setContracts(contracts.map(c => c._id === selectedContract._id ? updated : c))
      setSelectedContract(updated)
      setNewTag('')
      setShowTagForm(false)
    } catch (error) {
      console.error('Failed to add tag:', error)
    }
  }

  const handleRemoveTag = async (tagToRemove) => {
    if (!selectedContract) return
    
    const updatedTags = (selectedContract.tags || []).filter(t => t !== tagToRemove)
    try {
      const updated = await apiService.updateContractLifecycle(selectedContract._id, { tags: updatedTags })
      setContracts(contracts.map(c => c._id === selectedContract._id ? updated : c))
      setSelectedContract(updated)
    } catch (error) {
      console.error('Failed to remove tag:', error)
    }
  }

  const handleViewAnalysis = () => {
    if (selectedContract) {
      setAnalysisData(selectedContract)
      navigate('/dashboard')
    }
  }

  const filteredContracts = useMemo(() => {
    return allContracts.filter(contract => {
      const matchesSearch = contract.filename?.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            (contract.tags || []).some(t => t.toLowerCase().includes(searchQuery.toLowerCase()))
      
      let matchesStatus = false;
      if (statusFilter === 'All') {
        matchesStatus = !contract.isArchived;
      } else if (statusFilter === 'Archived') {
        matchesStatus = contract.isArchived;
      } else {
        matchesStatus = !contract.isArchived && contract.contractStatus === statusFilter;
      }

      return matchesSearch && matchesStatus
    })
  }, [allContracts, searchQuery, statusFilter])

  const formatDate = (dateString) => {
    if (!dateString) return 'Not set'
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    }).format(new Date(dateString))
  }

  const getDerivedStatus = (contract) => {
    if (contract.isArchived) return 'Archived'
    if (contract.status === 'Deleted') return 'Expired' // We treat Deleted as Expired for UI
    if (contract.status === 'Pending Review') return 'Pending Review'
    if (contract.status === 'Needs Fix') return 'Needs Fix'
    return 'Active'
  }

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Active':
        return <span className="px-2 py-1 bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-400 rounded text-xs font-bold uppercase tracking-wider">Active</span>
      case 'Pending Review':
        return <span className="px-2 py-1 bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-400 rounded text-xs font-bold uppercase tracking-wider flex items-center gap-1"><Clock size={12}/> Pending Review</span>
      case 'Needs Fix':
        return <span className="px-2 py-1 bg-orange-100 text-orange-700 dark:bg-orange-900/40 dark:text-orange-400 rounded text-xs font-bold uppercase tracking-wider flex items-center gap-1"><AlertTriangle size={12}/> Needs Fix</span>
      case 'Expired':
        return <span className="px-2 py-1 bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-400 rounded text-xs font-bold uppercase tracking-wider">Expired</span>
      case 'Archived':
        return <span className="px-2 py-1 bg-gray-200 text-gray-700 dark:bg-gray-800 dark:text-gray-400 rounded text-xs font-bold uppercase tracking-wider">Archived</span>
      default:
        return <span className="px-2 py-1 bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-400 rounded text-xs font-bold uppercase tracking-wider">{status}</span>
    }
  }

  const renderTimer = (contract) => {
    if (contract.status !== 'Pending Review' || !contract.reviewRequestedAt) return null;
    const elapsed = (new Date() - new Date(contract.reviewRequestedAt)) / (1000 * 60 * 60);
    const hoursRemaining = Math.max(0, Math.floor(48 - elapsed));
    return (
      <div className="text-sm text-amber-600 dark:text-amber-400 font-medium flex items-center gap-1">
        <Clock size={14} className="animate-pulse" /> {hoursRemaining}h remaining
      </div>
    );
  }

  return (
    <div className="h-full bg-gray-50 dark:bg-bg-dark flex flex-col overflow-hidden">
      
      {/* Header */}
      <div className="flex-none bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 px-8 py-4 z-10">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
              <Folder className="text-blue-500" size={28} />
              My Contracts
            </h1>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input
                type="text"
                placeholder="Search contracts or tags..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-64 pl-10 pr-4 py-2 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm text-gray-900 dark:text-white transition-all"
              />
            </div>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-4 py-2 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm text-gray-900 dark:text-white appearance-none cursor-pointer"
            >
              <option value="All">All Active Statuses</option>
              <option value="Active">Active</option>
              <option value="Pending Review">Pending Review</option>
              <option value="Expired">Expired</option>
              <option value="Archived">Archived</option>
            </select>
          </div>
        </div>
      </div>

      {/* Main Content Split View */}
      <div className="flex-1 flex overflow-hidden">
        
        {/* Left List Pane */}
        <div className={`transition-all duration-300 flex-none bg-gray-50 dark:bg-gray-900/50 border-r border-gray-200 dark:border-gray-800 overflow-y-auto custom-scrollbar ${selectedContract ? 'w-[400px]' : 'w-full px-8 py-6'}`}>
          {loading ? (
            <div className="flex justify-center items-center h-full">
              <LoadingSpinner message="Loading contracts..." />
            </div>
          ) : filteredContracts.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center p-8">
              <div className="w-16 h-16 bg-blue-50 dark:bg-blue-900/30 text-blue-500 rounded-full flex items-center justify-center mb-4">
                <Folder size={32} />
              </div>
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">No saved contracts</h3>
              <p className="text-gray-500 dark:text-gray-400 max-w-sm">
                {searchQuery || statusFilter !== 'All' 
                  ? "No contracts match your filters."
                  : "Save an uploaded document to your workspace to manage it here."}
              </p>
            </div>
          ) : (
            <div className={`p-4 ${!selectedContract ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6' : 'space-y-3'}`}>
              {filteredContracts.map(contract => (
                <div 
                  key={contract._id}
                  onClick={() => setSelectedContract(contract)}
                  className={`cursor-pointer rounded-xl border transition-all duration-200 bg-white dark:bg-gray-800 
                    ${selectedContract?._id === contract._id 
                      ? 'border-blue-500 ring-1 ring-blue-500 shadow-md transform scale-[1.02]' 
                      : 'border-gray-200 dark:border-gray-700 hover:border-blue-300 dark:hover:border-blue-700 hover:shadow-md'
                    }
                    ${!selectedContract ? 'p-6 flex flex-col h-full' : 'p-4'}
                  `}
                >
                  <div className="flex justify-between items-start mb-3">
                    <h3 className={`font-bold text-gray-900 dark:text-white truncate pr-2 ${!selectedContract ? 'text-lg' : 'text-base'}`} title={contract.filename}>
                      {contract.filename}
                    </h3>
                    <div className="flex flex-col items-end gap-1">
                      {getStatusBadge(getDerivedStatus(contract))}
                      {renderTimer(contract)}
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4 mb-4 mt-auto">
                     <div className="flex flex-col">
                       <span className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wider font-semibold mb-1">Risk</span>
                       <span className={`text-lg font-bold ${contract.risk_score > 70 ? 'text-red-500' : contract.risk_score > 40 ? 'text-amber-500' : 'text-emerald-500'}`}>
                         {contract.risk_score}
                       </span>
                     </div>
                     <div className="h-8 w-px bg-gray-200 dark:bg-gray-700"></div>
                     <div className="flex flex-col">
                       <span className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wider font-semibold mb-1">Compliance</span>
                       <span className="text-lg font-bold text-blue-600 dark:text-blue-400">
                         {contract.compliance_score}
                       </span>
                     </div>
                  </div>

                  {(!selectedContract || selectedContract._id !== contract._id) && (
                    <div className="flex items-center text-sm text-gray-500 dark:text-gray-400 mt-2 gap-2">
                      <Clock size={14} /> 
                      <span>Saved {formatDate(contract.createdAt)}</span>
                    </div>
                  )}
                  
                  {(!selectedContract && contract.tags && contract.tags.length > 0) && (
                    <div className="flex flex-wrap gap-1 mt-3">
                      {contract.tags.map(tag => (
                        <span key={tag} className="px-2 py-0.5 bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-300 rounded text-xs">
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Right Detail Pane */}
        {selectedContract && (
          <div className="flex-1 bg-white dark:bg-gray-900 overflow-y-auto custom-scrollbar relative animate-fade-in">
            <div className="sticky top-0 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-800 p-6 z-20 flex justify-between items-center">
              <div>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">{selectedContract.filename}</h2>
                <div className="flex items-center gap-3">
                  {getStatusBadge(getDerivedStatus(selectedContract))}
                  <span className="text-sm text-gray-500 dark:text-gray-400 flex items-center gap-1">
                    <Clock size={14} /> Added {formatDate(selectedContract.createdAt)}
                  </span>
                </div>
              </div>
              <div className="flex gap-2">
                <button 
                  onClick={() => handleUpdateLifecycle(selectedContract._id, { isArchived: !selectedContract.isArchived })}
                  className="px-4 py-2 bg-gray-100 text-gray-600 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700 rounded-lg font-medium flex items-center gap-2 transition-colors"
                >
                  {selectedContract.isArchived ? 'Unarchive' : 'Archive'}
                </button>
                <button 
                  onClick={handleViewAnalysis}
                  className="px-4 py-2 bg-blue-50 text-blue-600 hover:bg-blue-100 dark:bg-blue-900/30 dark:text-blue-400 dark:hover:bg-blue-900/50 rounded-lg font-medium flex items-center gap-2 transition-colors"
                >
                  <Search size={18} /> View Full Analysis
                </button>
                <button onClick={() => setSelectedContract(null)} className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors">
                  <X size={20} />
                </button>
              </div>
            </div>

            <div className="p-8 max-w-5xl mx-auto grid grid-cols-1 xl:grid-cols-3 gap-8">
              
              {/* Left Column: Analysis & Lifecycle */}
              <div className="xl:col-span-2 space-y-8">
                
                {/* Section A: Analysis Summary */}
                <section className="bg-gray-50 dark:bg-gray-800/50 rounded-2xl p-6 border border-gray-100 dark:border-gray-800">
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                    <Shield className="text-blue-500" size={20} /> Analysis Overview
                  </h3>
                  
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
                    <div className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
                      <div className="text-sm text-gray-500 dark:text-gray-400 mb-1">Risk Score</div>
                      <div className={`text-2xl font-bold ${selectedContract.risk_score > 70 ? 'text-red-500' : selectedContract.risk_score > 40 ? 'text-amber-500' : 'text-emerald-500'}`}>
                        {selectedContract.risk_score}
                      </div>
                    </div>
                    <div className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
                      <div className="text-sm text-gray-500 dark:text-gray-400 mb-1">Compliance</div>
                      <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                        {selectedContract.compliance_score}
                      </div>
                    </div>
                    <div className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
                      <div className="text-sm text-gray-500 dark:text-gray-400 mb-1">Clauses</div>
                      <div className="text-2xl font-bold text-gray-900 dark:text-white">
                        {selectedContract.clauses?.length || 0}
                      </div>
                    </div>
                    <div className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
                      <div className="text-sm text-gray-500 dark:text-gray-400 mb-1">Risk Level</div>
                      <div className="text-lg font-bold text-gray-900 dark:text-white mt-1">
                        {selectedContract.risk_level || 'Unknown'}
                      </div>
                    </div>
                  </div>

                  {selectedContract.overall_explanation && (
                    <div className="bg-blue-50 dark:bg-blue-900/20 text-blue-800 dark:text-blue-200 p-4 rounded-xl text-sm leading-relaxed border border-blue-100 dark:border-blue-800">
                      <strong>AI Summary:</strong> {selectedContract.overall_explanation}
                    </div>
                  )}
                </section>

                {/* Section B: Lifecycle Automated Status */}
                <section className="bg-white dark:bg-gray-800/80 rounded-2xl p-6 border border-gray-200 dark:border-gray-700 shadow-sm">
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
                    <Calendar className="text-purple-500" size={20} /> Contract Lifecycle Status
                  </h3>

                  <div className="p-6 bg-gray-50 dark:bg-gray-900/50 rounded-xl border border-gray-200 dark:border-gray-700 flex flex-col sm:flex-row gap-6 items-center">
                    <div className="flex-1">
                      {getDerivedStatus(selectedContract) === 'Pending Review' ? (
                        <>
                          <div className="flex items-center gap-2 text-amber-600 dark:text-amber-400 font-bold mb-2 text-lg">
                            <Clock size={20} className="animate-pulse" /> Pending Review
                          </div>
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            This contract is currently under legal review or pending AI fixes. An auto-expiry timer of 48 hours is running. If not resolved, it will be automatically archived/deleted.
                          </p>
                          <div className="mt-4 flex items-center gap-2 text-amber-600 dark:text-amber-400 font-bold">
                            {renderTimer(selectedContract)}
                          </div>
                        </>
                      ) : getDerivedStatus(selectedContract) === 'Expired' ? (
                        <>
                          <div className="flex items-center gap-2 text-red-600 dark:text-red-400 font-bold mb-2 text-lg">
                            <AlertTriangle size={20} /> Contract Expired/Deleted
                          </div>
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            This contract exceeded the review time or was manually deleted.
                          </p>
                        </>
                      ) : (
                        <>
                          <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 font-bold mb-2 text-lg">
                            <CheckCircle2 size={20} /> Active Contract
                          </div>
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            This contract is active and valid.
                          </p>
                        </>
                      )}
                    </div>
                  </div>
                </section>

              </div>

              {/* Right Column: Tasks & Tags */}
              <div className="space-y-6">
                
                {/* Tags Section */}
                <section className="bg-white dark:bg-gray-800/80 rounded-2xl p-6 border border-gray-200 dark:border-gray-700 shadow-sm">
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white flex items-center gap-2">
                      <Tag className="text-indigo-500" size={18} /> Tags
                    </h3>
                    <button onClick={() => setShowTagForm(!showTagForm)} className="text-indigo-500 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 p-1 rounded">
                      <Plus size={18} />
                    </button>
                  </div>

                  {showTagForm && (
                    <form onSubmit={handleAddTag} className="mb-4 flex gap-2">
                      <input 
                        type="text" 
                        value={newTag}
                        onChange={(e) => setNewTag(e.target.value)}
                        placeholder="Add tag..."
                        className="flex-1 px-3 py-1.5 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg text-sm text-gray-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-indigo-500"
                        autoFocus
                      />
                      <button type="submit" className="px-3 py-1.5 bg-indigo-500 text-white text-sm rounded-lg hover:bg-indigo-600">Add</button>
                    </form>
                  )}

                  <div className="flex flex-wrap gap-2">
                    {(!selectedContract.tags || selectedContract.tags.length === 0) ? (
                      <span className="text-sm text-gray-500 italic">No tags added</span>
                    ) : (
                      selectedContract.tags.map(tag => (
                        <span key={tag} className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-indigo-50 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-300 text-sm font-medium border border-indigo-100 dark:border-indigo-800">
                          {tag}
                          <button onClick={() => handleRemoveTag(tag)} className="hover:text-indigo-900 dark:hover:text-indigo-100 focus:outline-none">
                            <X size={14} />
                          </button>
                        </span>
                      ))
                    )}
                  </div>
                </section>

                {/* Section C: Tasks & Reminders */}
                <section className="bg-white dark:bg-gray-800/80 rounded-2xl p-6 border border-gray-200 dark:border-gray-700 shadow-sm flex flex-col min-h-[300px]">
                  <div className="flex justify-between items-center mb-6">
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white flex items-center gap-2">
                      <Target className="text-emerald-500" size={20} /> Action Items
                    </h3>
                    <button 
                      onClick={() => setShowTaskForm(!showTaskForm)}
                      className="text-sm font-medium text-emerald-600 hover:text-emerald-700 dark:text-emerald-400 dark:hover:text-emerald-300 flex items-center gap-1"
                    >
                      <Plus size={16} /> New Task
                    </button>
                  </div>

                  {showTaskForm && (
                    <form onSubmit={handleAddTask} className="mb-6 p-4 bg-gray-50 dark:bg-gray-900/50 rounded-xl border border-gray-200 dark:border-gray-700 space-y-3">
                      <input 
                        type="text" 
                        value={newTaskTitle}
                        onChange={(e) => setNewTaskTitle(e.target.value)}
                        placeholder="Task description..."
                        required
                        className="w-full px-3 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-sm text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                      />
                      <div className="flex gap-2">
                        <input 
                          type="date" 
                          value={newTaskDate}
                          onChange={(e) => setNewTaskDate(e.target.value)}
                          className="flex-1 px-3 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-sm text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                        />
                        <button type="submit" className="px-4 py-2 bg-emerald-500 text-white text-sm font-medium rounded-lg hover:bg-emerald-600 transition-colors">
                          Add
                        </button>
                      </div>
                    </form>
                  )}

                  <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar space-y-3">
                    {(!selectedContract.tasks || selectedContract.tasks.length === 0) ? (
                      <div className="text-center py-8 text-gray-500 dark:text-gray-400 text-sm">
                        No tasks or reminders yet. Add one to track important dates!
                      </div>
                    ) : (
                      selectedContract.tasks.map(task => (
                        <div key={task._id} className={`p-3 rounded-xl border transition-all ${task.completed ? 'bg-gray-50 dark:bg-gray-900/30 border-gray-200 dark:border-gray-800 opacity-60' : 'bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 hover:shadow-sm'}`}>
                          <div className="flex items-start gap-3">
                            <button 
                              onClick={() => handleToggleTask(task._id, task.completed)}
                              className={`mt-0.5 flex-none w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors ${task.completed ? 'bg-emerald-500 border-emerald-500 text-white' : 'border-gray-300 dark:border-gray-600 hover:border-emerald-500'}`}
                            >
                              {task.completed && <CheckCircle2 size={12} />}
                            </button>
                            <div className="flex-1">
                              <p className={`text-sm font-medium ${task.completed ? 'text-gray-500 line-through' : 'text-gray-900 dark:text-white'}`}>
                                {task.title}
                              </p>
                              {task.dueDate && (
                                <p className={`text-xs mt-1 flex items-center gap-1 ${task.completed ? 'text-gray-400' : 'text-amber-600 dark:text-amber-400'}`}>
                                  <Clock size={12} /> Due {formatDate(task.dueDate)}
                                </p>
                              )}
                            </div>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </section>

              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default MyContractsPage
