import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { apiService } from '../services/api'
import { DEMO_ANALYSIS } from '../utils/constants'
import FileUploadBox from '../components/upload/FileUploadBox'
import LoadingSpinner from '../components/common/LoadingSpinner'
import ErrorMessage from '../components/common/ErrorMessage'
import RecentActivityFeed from '../components/dashboard/RecentActivityFeed'
import { Shield, Zap, BarChart3, FileText } from 'lucide-react'

const LandingPage = ({ setAnalysisData }) => {
  const { isAuthenticated, token } = useAuth()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const handleAnalyze = async (file, text, filename) => {
    setError('')
    setLoading(true)

    try {
      let response
      
      if (file) {
        response = await apiService.analyzeContract(file, filename, token)
      } else if (text) {
        response = await apiService.analyzeTextContract(text, filename, token)
      }

      if (response) {
        setAnalysisData(response)
        navigate('/dashboard')
      }
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const handleDemo = () => {
    setAnalysisData(DEMO_ANALYSIS)
    navigate('/dashboard')
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
        {/* Hero Section */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16">
          <div className="text-center animate-fade-in">
            <div className="inline-block bg-gradient-to-r from-blue-100 to-purple-100 dark:from-blue-900 dark:to-purple-900 px-4 py-2 rounded-full mb-6">
              <span className="text-blue-600 dark:text-blue-300 font-semibold text-sm">AI-Powered Contract Analysis</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6 leading-tight">
              Smart Contract <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Risk Analysis</span>
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-400 mb-8 max-w-2xl mx-auto">
              Analyze contracts instantly with AI. Identify risks, compliance issues, and get actionable insights in seconds.
            </p>
            <div className="flex gap-4 justify-center">
              <button
                onClick={() => navigate('/signup')}
                className="px-8 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold rounded-lg hover:shadow-lg transition-all hover-lift"
              >
                Get Started Free
              </button>
              <button
                onClick={() => navigate('/login')}
                className="px-8 py-3 border-2 border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white font-semibold rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-all"
              >
                Sign In
              </button>
            </div>
          </div>

          {/* Features */}
          <div className="grid md:grid-cols-4 gap-6 mt-20">
            {[
              { icon: <Shield size={32} />, title: 'Risk Detection', desc: 'Identify potential legal and compliance risks' },
              { icon: <Zap size={32} />, title: 'Instant Analysis', desc: 'Get results in seconds, not hours' },
              { icon: <BarChart3 size={32} />, title: 'Visual Reports', desc: 'Beautiful heatmaps and visualizations' },
              { icon: <FileText size={32} />, title: 'PDF Export', desc: 'Download detailed analysis reports' }
            ].map((feature, i) => (
              <div key={i} className="bg-white dark:bg-gray-800 p-6 rounded-xl hover-lift">
                <div className="text-blue-600 dark:text-blue-400 mb-4">{feature.icon}</div>
                <h3 className="font-bold text-gray-900 dark:text-white mb-2">{feature.title}</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  // Authenticated Landing Page
  return (
    <div className="h-full p-8 flex flex-col items-center justify-center animate-fade-in">
      {error && <ErrorMessage message={error} onClose={() => setError('')} />}
      
      <div className="w-full max-w-4xl mx-auto flex flex-col items-center">
        <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-3xl shadow-2xl shadow-blue-500/30 flex items-center justify-center mb-8 transform -rotate-6">
          <Shield className="text-white" size={40} />
        </div>
        
        <h1 className="text-4xl font-black text-gray-900 dark:text-white mb-4 tracking-tight text-center">
          How can I help you today?
        </h1>
        <p className="text-gray-500 dark:text-gray-400 text-lg mb-12 text-center max-w-xl">
          Upload a contract or paste text to get an instant AI risk analysis, suggested fixes, and compliance score.
        </p>

        {loading ? (
          <div className="flex flex-col items-center justify-center py-20">
            <LoadingSpinner message="Analyzing contract with AI..." />
          </div>
        ) : (
          <div className="w-full space-y-8">
            <div className="bg-white dark:bg-gray-800 rounded-3xl p-2 shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.1)] border border-gray-100 dark:border-gray-700 transition-transform hover:scale-[1.01] duration-300">
              <FileUploadBox onAnalyze={handleAnalyze} disabled={loading} />
            </div>

            <div className="flex justify-center mt-8">
              <button
                onClick={handleDemo}
                className="px-6 py-3 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 font-semibold rounded-2xl hover:border-blue-300 dark:hover:border-blue-700 hover:text-blue-600 dark:hover:text-blue-400 transition-all shadow-sm flex items-center gap-2 group"
              >
                <Zap size={18} className="group-hover:text-amber-500 transition-colors" />
                Try Demo Analysis
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default LandingPage
