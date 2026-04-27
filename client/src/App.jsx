import React, { useState, useCallback } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import { ThemeProvider } from './context/ThemeContext'
import { useAuth } from './hooks/useAuth'
import LandingPage from './pages/LandingPage'
import SignupPage from './pages/SignupPage'
import LoginPage from './pages/LoginPage'
import DashboardPage from './pages/DashboardPage'
import MyUploadsPage from './pages/MyUploadsPage'
import MyContractsPage from './pages/MyContractsPage'
import RequestsPage from './pages/RequestsPage'
import Header from './components/common/Header'
import AppLayout from './components/layout/AppLayout'
import './styles/animations.css'

function ProtectedRoute({ children }) {
  const { isAuthenticated, loading } = useAuth()
  
  if (loading) return null;
  if (!isAuthenticated) return <Navigate to="/login" />
  return children;
}

function AppContent() {
  const { isAuthenticated, loading } = useAuth()
  const [analysisData, setAnalysisData] = useState(null)

  // Hardcoded local state for accepted contracts and review-later uploads
  const [acceptedContracts, setAcceptedContracts] = useState([])
  const [reviewLaterUploads, setReviewLaterUploads] = useState([])

  // Accept contract → move to My Contracts (hardcoded for now, DB later)
  const handleAcceptContract = useCallback(async (contractData) => {
    const contractEntry = {
      ...contractData,
      _id: contractData._id || `contract_${Date.now()}`,
      contractStatus: 'Active',
      isSaved: true,
      savedAt: new Date().toISOString(),
      createdAt: contractData.createdAt || new Date().toISOString(),
      tags: [],
      tasks: [],
      isArchived: false,
    }
    setAcceptedContracts(prev => {
      // Avoid duplicates
      if (prev.find(c => c._id === contractEntry._id)) return prev;
      return [contractEntry, ...prev]
    })
    // Also remove from reviewLaterUploads if it was there
    setReviewLaterUploads(prev => prev.filter(u => u._id !== contractEntry._id))
  }, [])

  // Review Later → move to My Uploads (hardcoded for now, DB later)
  const handleReviewLater = useCallback((contractData) => {
    const uploadEntry = {
      ...contractData,
      _id: contractData._id || `upload_${Date.now()}`,
      status: 'Completed',
      isSaved: false,
      createdAt: contractData.createdAt || new Date().toISOString(),
    }
    setReviewLaterUploads(prev => {
      // Avoid duplicates
      if (prev.find(u => u._id === uploadEntry._id)) return prev;
      return [uploadEntry, ...prev]
    })
  }, [])

  // Move from My Uploads to My Contracts
  const handleMoveToContracts = useCallback((uploadData) => {
    handleAcceptContract(uploadData)
  }, [handleAcceptContract])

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

  // Define public routes
  const publicRoutes = (
    <Routes>
      <Route path="/" element={<LandingPage setAnalysisData={setAnalysisData} />} />
      <Route path="/login" element={!isAuthenticated ? <LoginPage /> : <Navigate to="/" />} />
      <Route path="/signup" element={!isAuthenticated ? <SignupPage /> : <Navigate to="/" />} />
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );

  // If not authenticated, render public routes directly
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-white dark:bg-bg-dark transition-colors flex flex-col">
        <Header />
        <div className="flex-grow">
          {publicRoutes}
        </div>
      </div>
    )
  }

  // If authenticated, wrap in AppLayout
  return (
    <AppLayout setAnalysisData={setAnalysisData}>
      <Routes>
        <Route path="/" element={<LandingPage setAnalysisData={setAnalysisData} />} />
        
        <Route path="/dashboard" element={
          <ProtectedRoute>
            {analysisData ? (
              <DashboardPage 
                analysisData={analysisData} 
                onAcceptContract={handleAcceptContract}
                onReviewLater={handleReviewLater}
              />
            ) : (
              <Navigate to="/" />
            )}
          </ProtectedRoute>
        } />
        <Route path="/my-uploads" element={
          <ProtectedRoute>
            <MyUploadsPage 
              setAnalysisData={setAnalysisData} 
              localUploads={reviewLaterUploads}
              onMoveToContracts={handleMoveToContracts}
              onRemoveLocalUpload={(id) => setReviewLaterUploads(prev => prev.filter(u => u._id !== id))}
            />
          </ProtectedRoute>
        } />
        <Route path="/my-contracts" element={
          <ProtectedRoute>
            <MyContractsPage 
              setAnalysisData={setAnalysisData} 
              localContracts={acceptedContracts}
              onUpdateLocalContracts={setAcceptedContracts}
            />
          </ProtectedRoute>
        } />
        <Route path="/requests" element={
          <ProtectedRoute>
            <RequestsPage setAnalysisData={setAnalysisData} />
          </ProtectedRoute>
        } />
        
        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </AppLayout>
  )
}

function App() {
  return (
    <Router>
      <AuthProvider>
        <ThemeProvider>
          <AppContent />
        </ThemeProvider>
      </AuthProvider>
    </Router>
  )
}

export default App
