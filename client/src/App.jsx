import React, { useState, useEffect } from 'react'
import { AuthProvider } from './context/AuthContext'
import { ThemeProvider } from './context/ThemeContext'
import { useAuth } from './hooks/useAuth'
import LandingPage from './pages/LandingPage'
import SignupPage from './pages/SignupPage'
import LoginPage from './pages/LoginPage'
import DashboardPage from './pages/DashboardPage'
import Header from './components/common/Header'
import './styles/animations.css'

function AppContent() {
  const { isAuthenticated, loading } = useAuth()
  const [currentPage, setCurrentPage] = useState('landing')
  const [analysisData, setAnalysisData] = useState(null)

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-white dark:bg-bg-dark">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-gray-200 dark:border-gray-700 border-t-blue-500 rounded-full spinner"></div>
          <p className="text-gray-600 dark:text-gray-400">Loading...</p>
        </div>
      </div>
    )
  }

  const renderPage = () => {
    if (!isAuthenticated) {
      if (currentPage === 'login') {
        return <LoginPage onNavigate={setCurrentPage} />
      }
      if (currentPage === 'signup') {
        return <SignupPage onNavigate={setCurrentPage} />
      }
      return <LandingPage onNavigate={setCurrentPage} />
    }

    if (currentPage === 'dashboard' && analysisData) {
      return <DashboardPage analysisData={analysisData} onNavigate={setCurrentPage} />
    }

    return <LandingPage onNavigate={setCurrentPage} setAnalysisData={setAnalysisData} />
  }

  return (
    <div className="min-h-screen bg-white dark:bg-bg-dark transition-colors">
      {isAuthenticated && <Header onNavigate={setCurrentPage} />}
      {renderPage()}
    </div>
  )
}

function App() {
  return (
    <AuthProvider>
      <ThemeProvider>
        <AppContent />
      </ThemeProvider>
    </AuthProvider>
  )
}

export default App
