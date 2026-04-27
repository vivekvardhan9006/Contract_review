import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { apiService } from '../services/api'
import { ClipboardList, Clock, Search, AlertCircle, CheckCircle2, ChevronRight, Zap } from 'lucide-react'
import LoadingSpinner from '../components/common/LoadingSpinner'

const RequestsPage = ({ setAnalysisData }) => {
  const [requests, setRequests] = useState([])
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()

  const [currentTime, setCurrentTime] = useState(new Date())

  useEffect(() => {
    fetchRequests()
    
    // Live timer
    const timer = setInterval(() => setCurrentTime(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])

  const fetchRequests = async () => {
    try {
      setLoading(true)
      const data = await apiService.getRequests()
      setRequests(data)
    } catch (error) {
      console.error('Failed to fetch requests:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleView = async (id) => {
    try {
      const data = await apiService.getAnalysis(id)
      setAnalysisData(data)
      navigate('/dashboard')
    } catch (error) {
      console.error('Failed to load analysis:', error)
    }
  }

  const handleResolve = async (id) => {
    try {
      await apiService.resolveReview(id)
      setRequests(requests.filter(r => r._id !== id))
    } catch (error) {
      console.error('Failed to resolve review:', error)
    }
  }

  const getStatusDisplay = (status, requestedAt) => {
    if (status === 'Pending Review') {
      let hours = 48, minutes = 0, seconds = 0;
      if (requestedAt) {
        const elapsed = (currentTime - new Date(requestedAt)) / 1000;
        const remaining = Math.max(0, (48 * 3600) - elapsed);
        hours = Math.floor(remaining / 3600);
        minutes = Math.floor((remaining % 3600) / 60);
        seconds = Math.floor(remaining % 60);
      }
      return (
        <span className="flex items-center gap-1.5 px-3 py-1 bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-400 rounded-full text-sm font-medium border border-amber-200 dark:border-amber-800">
          <Clock size={14} className="animate-pulse" /> 
          Pending Review ({hours}h {minutes}m left)
        </span>
      );
    }
    
    if (status === 'Needs Fix') {
      return (
        <span className="flex items-center gap-1.5 px-3 py-1 bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-400 rounded-full text-sm font-medium border border-red-200 dark:border-red-800">
          <AlertCircle size={14} /> 
          Needs Fix
        </span>
      );
    }
    
    return null;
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
    <div className="h-full flex flex-col p-8">
      <div className="mb-8 flex items-end justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
            <ClipboardList className="text-blue-500" size={32} />
            Requests
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2 text-lg">
            Contracts pending legal review or AI auto-fixes.
          </p>
        </div>
      </div>

      <div className="flex-1 bg-white dark:bg-gray-900 rounded-3xl shadow-sm border border-gray-200 dark:border-gray-800 overflow-hidden relative">
        {loading ? (
          <div className="flex justify-center items-center h-full">
            <LoadingSpinner message="Loading requests..." />
          </div>
        ) : requests.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-center p-8">
            <div className="w-20 h-20 bg-blue-50 dark:bg-blue-900/20 text-blue-500 rounded-full flex items-center justify-center mb-6">
              <CheckCircle2 size={40} />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">All caught up!</h3>
            <p className="text-gray-500 dark:text-gray-400 text-lg max-w-md">
              You don't have any contracts pending review. Contracts marked for review will appear here.
            </p>
          </div>
        ) : (
          <div className="overflow-y-auto h-full p-6">
            <div className="grid grid-cols-1 gap-4">
              {requests.map(request => (
                <div 
                  key={request._id}
                  className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 hover:border-blue-300 dark:hover:border-blue-700 rounded-2xl p-5 flex items-center justify-between group transition-all hover:shadow-lg hover:-translate-y-0.5 cursor-pointer"
                  onClick={() => handleView(request._id)}
                >
                  <div className="flex items-center gap-5">
                    <div className="w-12 h-12 rounded-xl bg-blue-50 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400">
                      <Zap size={24} />
                    </div>
                    <div>
                      <h3 className="font-bold text-lg text-gray-900 dark:text-white mb-1 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                        {request.filename}
                      </h3>
                      <div className="flex items-center gap-3 text-sm text-gray-500 dark:text-gray-400">
                        <span>Requested {formatDate(request.reviewRequestedAt || request.createdAt)}</span>
                        <span className="w-1 h-1 rounded-full bg-gray-300 dark:bg-gray-600"></span>
                        <span className="font-medium text-gray-700 dark:text-gray-300">Score: {request.risk_score}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    {getStatusDisplay(request.status, request.reviewRequestedAt)}
                    <button 
                      onClick={(e) => { e.stopPropagation(); handleResolve(request._id); }}
                      className="w-10 h-10 rounded-full bg-emerald-50 dark:bg-emerald-900/30 flex items-center justify-center text-emerald-500 hover:bg-emerald-100 dark:hover:bg-emerald-900/50 hover:text-emerald-600 transition-colors"
                      title="Resolve Review"
                    >
                      <CheckCircle2 size={20} />
                    </button>
                    <button className="w-10 h-10 rounded-full bg-gray-50 dark:bg-gray-700/50 flex items-center justify-center text-gray-400 group-hover:bg-blue-50 dark:group-hover:bg-blue-900/40 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                      <ChevronRight size={20} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default RequestsPage
