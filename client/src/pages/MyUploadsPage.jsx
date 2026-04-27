import React, { useState, useEffect, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { apiService } from '../services/api'
import { UploadCloud, Search, Filter, Eye, FolderHeart, Trash2, Clock, CheckCircle2, AlertCircle, Database } from 'lucide-react'
import LoadingSpinner from '../components/common/LoadingSpinner'
import toast from 'react-hot-toast'

const MyUploadsPage = ({ setAnalysisData, localUploads = [], onMoveToContracts, onRemoveLocalUpload }) => {
  const [uploads, setUploads] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')
  const navigate = useNavigate()

  useEffect(() => {
    fetchUploads()
  }, [])

  const fetchUploads = async () => {
    try {
      setLoading(true)
      const data = await apiService.getUploads()
      setUploads(data)
    } catch (error) {
      console.error('Failed to fetch uploads:', error)
    } finally {
      setLoading(false)
    }
  }

  // Merge server uploads with local "review later" uploads
  const allUploads = useMemo(() => {
    const serverIds = new Set(uploads.map(u => u._id))
    const uniqueLocal = localUploads.filter(lu => !serverIds.has(lu._id))
    return [...uniqueLocal, ...uploads]
  }, [uploads, localUploads])

  const handleView = async (upload) => {
    try {
      // If it's a local upload, use data directly
      if (localUploads.find(lu => lu._id === upload._id)) {
        setAnalysisData(upload)
        navigate('/dashboard')
        return
      }
      const data = await apiService.getAnalysis(upload._id)
      setAnalysisData(data)
      navigate('/dashboard')
    } catch (error) {
      console.error('Failed to load analysis:', error)
    }
  }

  const handleAddToContracts = (upload) => {
    if (onMoveToContracts) {
      onMoveToContracts(upload)
      toast.success(`"${upload.filename}" moved to My Contracts!`)
    }
  }

  const handleSave = async (id) => {
    try {
      await apiService.saveUploadToContracts(id)
      // Update local state to show it's saved
      setUploads(uploads.map(u => u._id === id ? { ...u, isSaved: true } : u))
    } catch (error) {
      console.error('Failed to save contract:', error)
    }
  }

  const handleDelete = async (upload) => {
    if (!window.confirm('Are you sure you want to delete this upload?')) return
    
    // If it's a local upload, remove from local state
    if (localUploads.find(lu => lu._id === upload._id)) {
      if (onRemoveLocalUpload) {
        onRemoveLocalUpload(upload._id)
      }
      toast.success('Upload removed.')
      return
    }
    
    try {
      await apiService.deleteUpload(upload._id)
      setUploads(uploads.filter(u => u._id !== upload._id))
    } catch (error) {
      console.error('Failed to delete upload:', error)
    }
  }

  const filteredUploads = useMemo(() => {
    return allUploads.filter(upload => {
      const matchesSearch = upload.filename?.toLowerCase().includes(searchQuery.toLowerCase())
      const matchesStatus = statusFilter === 'All' || upload.status === statusFilter
      return matchesSearch && matchesStatus
    })
  }, [allUploads, searchQuery, statusFilter])

  const isLocalUpload = (upload) => {
    return localUploads.some(lu => lu._id === upload._id)
  }

  const getStatusBadge = (status, isLocal = false) => {
    if (isLocal) {
      return (
        <span className="flex items-center gap-1.5 px-3 py-1 bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400 rounded-full text-sm font-medium">
          <Clock size={14} /> Pending Review
        </span>
      )
    }
    switch (status) {
      case 'Completed':
        return (
          <span className="flex items-center gap-1.5 px-3 py-1 bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400 rounded-full text-sm font-medium">
            <CheckCircle2 size={14} /> Completed
          </span>
        )
      case 'Processing':
        return (
          <span className="flex items-center gap-1.5 px-3 py-1 bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400 rounded-full text-sm font-medium">
            <Clock size={14} className="animate-spin" /> Processing
          </span>
        )
      case 'Failed':
        return (
          <span className="flex items-center gap-1.5 px-3 py-1 bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400 rounded-full text-sm font-medium">
            <AlertCircle size={14} /> Failed
          </span>
        )
      case 'Pending Review':
        return (
          <span className="flex items-center gap-1.5 px-3 py-1 bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400 rounded-full text-sm font-medium">
            <Clock size={14} /> Pending Review
          </span>
        )
      case 'Needs Fix':
        return (
          <span className="flex items-center gap-1.5 px-3 py-1 bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400 rounded-full text-sm font-medium">
            <AlertCircle size={14} /> Needs Fix
          </span>
        )
      case 'Saved':
        return (
          <span className="flex items-center gap-1.5 px-3 py-1 bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-400 rounded-full text-sm font-medium">
            <FolderHeart size={14} /> Saved
          </span>
        )
      default:
        return null
    }
  }

  const formatDate = (dateString) => {
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(new Date(dateString))
  }

  return (
    <div className="h-full bg-gray-50 dark:bg-bg-dark overflow-y-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
              <UploadCloud className="text-blue-500" size={32} />
              My Uploads
            </h1>
            <p className="text-gray-600 dark:text-gray-400 mt-1">
              View and manage your contract analysis history. Review contracts and add them to your workspace.
            </p>
          </div>
          
          <button
            onClick={() => navigate('/')}
            className="px-5 py-2.5 bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white font-medium rounded-xl shadow-md transition-all hover-lift"
          >
            New Analysis
          </button>
        </div>

        {/* Filters and Search */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-700 p-4 mb-6 flex flex-col sm:flex-row gap-4 items-center justify-between z-10 relative">
          <div className="relative w-full sm:w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Search by filename..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900 dark:text-white transition-all"
            />
          </div>
          <div className="flex items-center gap-3 w-full sm:w-auto">
            <Filter className="text-gray-400" size={20} />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full sm:w-40 px-4 py-2 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900 dark:text-white appearance-none cursor-pointer"
            >
              <option value="All">All Statuses</option>
              <option value="Completed">Completed</option>
              <option value="Processing">Processing</option>
              <option value="Failed">Failed</option>
            </select>
          </div>
        </div>

        {/* Data Table */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden relative z-0">
          {loading ? (
            <div className="flex justify-center items-center h-64">
              <LoadingSpinner message="Loading uploads..." />
            </div>
          ) : filteredUploads.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-64 text-center">
              <div className="w-16 h-16 bg-blue-50 dark:bg-blue-900/30 text-blue-500 rounded-full flex items-center justify-center mb-4">
                <UploadCloud size={32} />
              </div>
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">No uploads found</h3>
              <p className="text-gray-500 dark:text-gray-400 max-w-sm">
                {searchQuery || statusFilter !== 'All' 
                  ? "We couldn't find any uploads matching your filters."
                  : "You haven't uploaded any contracts yet."}
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto custom-scrollbar">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-gray-50 dark:bg-gray-900/50 border-b border-gray-200 dark:border-gray-700">
                    <th className="px-6 py-4 text-sm font-semibold text-gray-600 dark:text-gray-300">Filename</th>
                    <th className="px-6 py-4 text-sm font-semibold text-gray-600 dark:text-gray-300">Upload Date</th>
                    <th className="px-6 py-4 text-sm font-semibold text-gray-600 dark:text-gray-300">Status</th>
                    <th className="px-6 py-4 text-sm font-semibold text-gray-600 dark:text-gray-300">Risk Score</th>
                    <th className="px-6 py-4 text-sm font-semibold text-gray-600 dark:text-gray-300 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                  {filteredUploads.map((upload) => {
                    const isLocal = isLocalUpload(upload)
                    return (
                      <tr key={upload._id} className={`hover:bg-gray-50/50 dark:hover:bg-gray-700/30 transition-colors group ${isLocal ? 'bg-amber-50/30 dark:bg-amber-900/5' : ''}`}>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${isLocal ? 'bg-amber-50 dark:bg-amber-900/20 text-amber-600 dark:text-amber-400' : 'bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400'}`}>
                              <UploadCloud size={20} />
                            </div>
                            <div>
                              <span className="font-medium text-gray-900 dark:text-white max-w-[200px] truncate block" title={upload.filename}>
                                {upload.filename}
                              </span>
                              {isLocal && (
                                <span className="text-xs text-amber-600 dark:text-amber-400 font-medium">Review Later</span>
                              )}
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-600 dark:text-gray-400 whitespace-nowrap">
                          {formatDate(upload.createdAt)}
                        </td>
                        <td className="px-6 py-4">
                          {getStatusBadge(upload.status, isLocal)}
                        </td>
                        <td className="px-6 py-4">
                          {(upload.status === 'Completed' || isLocal) && upload.risk_score != null ? (
                            <div className="flex items-center gap-2">
                              <div className="w-16 h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                                <div 
                                  className={`h-full rounded-full ${
                                    upload.risk_score > 70 ? 'bg-red-500' : upload.risk_score > 40 ? 'bg-amber-500' : 'bg-emerald-500'
                                  }`}
                                  style={{ width: `${upload.risk_score}%` }}
                                />
                              </div>
                              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                                {upload.risk_score}
                              </span>
                            </div>
                          ) : (
                            <span className="text-sm text-gray-400">-</span>
                          )}
                        </td>
                        <td className="px-6 py-4 text-right">
                          <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                            {/* View Analysis */}
                            {(upload.status === 'Completed' || isLocal) && (
                              <button
                                onClick={() => handleView(upload)}
                                className="p-2 text-gray-500 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/30 dark:hover:text-blue-400 rounded-lg transition-all"
                                title="View Analysis"
                              >
                                <Eye size={18} />
                              </button>
                            )}
                            {/* Add to My Contracts */}
                            {(upload.status === 'Completed' || isLocal) && !upload.isSaved && (
                              <button
                                onClick={() => handleAddToContracts(upload)}
                                className="flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium text-emerald-600 hover:text-emerald-700 bg-emerald-50 hover:bg-emerald-100 dark:bg-emerald-900/20 dark:hover:bg-emerald-900/40 dark:text-emerald-400 rounded-lg transition-all"
                                title="Add to My Contracts"
                              >
                                <Database size={16} />
                                <span className="hidden lg:inline">Add to Contracts</span>
                              </button>
                            )}
                            {/* Delete */}
                            <button
                              onClick={() => handleDelete(upload)}
                              className="p-2 text-gray-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/30 dark:hover:text-red-400 rounded-lg transition-all"
                              title="Delete"
                            >
                              <Trash2 size={18} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default MyUploadsPage
