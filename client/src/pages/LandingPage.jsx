import React, { useState } from 'react'
import { useAuth } from '../hooks/useAuth'
import { apiService } from '../services/api'
import { DEMO_ANALYSIS } from '../utils/constants'
import FileUploadBox from '../components/upload/FileUploadBox'
import LoadingSpinner from '../components/common/LoadingSpinner'
import ErrorMessage from '../components/common/ErrorMessage'
import { Shield, Zap, BarChart3, FileText } from 'lucide-react'

const LandingPage = ({ onNavigate, setAnalysisData }) => {
  const { isAuthenticated, token } = useAuth()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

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
        onNavigate('dashboard')
      }
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const handleDemo = () => {
    setAnalysisData(DEMO_ANALYSIS)
    onNavigate('dashboard')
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
                onClick={() => onNavigate('signup')}
                className="px-8 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold rounded-lg hover:shadow-lg transition-all hover-lift"
              >
                Get Started Free
              </button>
              <button
                onClick={() => onNavigate('login')}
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
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 pt-8 px-4">
      {error && <ErrorMessage message={error} onClose={() => setError('')} />}
      
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12 animate-fade-in">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Analyze Your Contract
          </h1>
          <p className="text-gray-600 dark:text-gray-400 text-lg">
            Upload a PDF, Word document, or paste text to analyze for risks and compliance issues
          </p>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-20">
            <LoadingSpinner message="Analyzing contract..." />
          </div>
        ) : (
          <div className="space-y-8">
            <FileUploadBox onAnalyze={handleAnalyze} disabled={loading} />

            <div className="text-center">
              <p className="text-gray-600 dark:text-gray-400 mb-4">Want to see how it works?</p>
              <button
                onClick={handleDemo}
                className="px-6 py-2 border-2 border-blue-500 text-blue-600 dark:text-blue-400 font-semibold rounded-lg hover:bg-blue-50 dark:hover:bg-blue-900 transition-all"
              >
                Try Demo
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default LandingPage
