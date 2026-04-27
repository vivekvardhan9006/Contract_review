import React, { useState, useEffect } from 'react'
import { NavLink, useNavigate, useLocation } from 'react-router-dom'
import { UploadCloud, Folder, ClipboardList, Shield, LogOut, User, Moon, Sun, Clock, FileText, CheckCircle2 } from 'lucide-react'
import { useAuth } from '../../hooks/useAuth'
import { useTheme } from '../../hooks/useTheme'
import { apiService } from '../../services/api'
import { motion, AnimatePresence } from 'framer-motion'

const AppLayout = ({ children, setAnalysisData }) => {
  const { user, logout } = useAuth()
  const { darkMode, toggleTheme } = useTheme()
  const navigate = useNavigate()
  const location = useLocation()
  
  const [recentActivity, setRecentActivity] = useState([])
  const [profileOpen, setProfileOpen] = useState(false)

  useEffect(() => {
    fetchRecentActivity()
  }, [location.pathname]) // Refresh on navigation

  const fetchRecentActivity = async () => {
    try {
      const data = await apiService.getUploads('', 5)
      setRecentActivity(data)
    } catch (error) {
      console.error('Failed to fetch recent activity:', error)
    }
  }

  const handleActivityClick = async (activity) => {
    try {
      const fullData = await apiService.getAnalysis(activity._id)
      setAnalysisData(fullData)
      navigate('/dashboard')
    } catch (err) {
      console.error(err)
    }
  }

  const navItems = [
    { name: 'New Analysis', path: '/', icon: UploadCloud },
    { name: 'My Uploads', path: '/my-uploads', icon: FileText },
    { name: 'My Contracts', path: '/my-contracts', icon: Folder },
    { name: 'Requests', path: '/requests', icon: ClipboardList },
  ]

  return (
    <div className="flex h-screen bg-gray-50 dark:bg-[#0f1117] text-gray-900 dark:text-gray-100 overflow-hidden font-sans">
      
      {/* LEFT SIDEBAR */}
      <motion.aside 
        initial={{ x: -300 }}
        animate={{ x: 0 }}
        className="w-[280px] flex-none bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl border-r border-gray-200 dark:border-gray-800 flex flex-col z-20 shadow-[4px_0_24px_rgba(0,0,0,0.02)] dark:shadow-[4px_0_24px_rgba(0,0,0,0.2)]"
      >
        {/* Brand */}
        <div className="h-20 flex items-center px-6 border-b border-gray-200/50 dark:border-gray-800/50">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => navigate('/')}>
            <div className="bg-gradient-to-br from-blue-500 to-indigo-600 p-2 rounded-xl shadow-lg shadow-blue-500/20">
              <Shield className="text-white" size={24} />
            </div>
            <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-300">
              ContractGuard
            </span>
          </div>
        </div>

        {/* Primary Navigation */}
        <div className="px-4 py-6 space-y-2 flex-none">
          <p className="px-2 text-xs font-bold uppercase tracking-wider text-gray-400 dark:text-gray-500 mb-3">Workspace</p>
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) => `
                flex items-center gap-3 px-3 py-3 rounded-xl transition-all duration-300 relative group
                ${isActive 
                  ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 font-medium shadow-sm' 
                  : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-white'
                }
              `}
            >
              {({ isActive }) => (
                <>
                  {isActive && (
                    <motion.div
                      layoutId="active-nav-bg"
                      className="absolute inset-0 bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200/50 dark:border-gray-700/50 -z-10"
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    />
                  )}
                  <item.icon size={20} className={isActive ? 'text-blue-500' : 'opacity-70 group-hover:opacity-100'} />
                  {item.name}
                </>
              )}
            </NavLink>
          ))}
        </div>

        {/* Recent Activity */}
        <div className="flex-1 overflow-y-auto custom-scrollbar px-4 pb-6">
          <p className="px-2 text-xs font-bold uppercase tracking-wider text-gray-400 dark:text-gray-500 mb-3 flex items-center gap-2">
            <Clock size={14} /> Recent Activity
          </p>
          <div className="space-y-1">
            {recentActivity.length === 0 ? (
              <p className="text-sm text-gray-400 px-2 italic">No recent activity</p>
            ) : (
              recentActivity.map(activity => (
                <button
                  key={activity._id}
                  onClick={() => handleActivityClick(activity)}
                  className="w-full text-left px-3 py-2.5 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors group flex flex-col gap-1"
                >
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300 truncate group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    {activity.filename}
                  </span>
                  <span className="text-xs text-gray-500 flex items-center gap-1">
                    <span className={`w-1.5 h-1.5 rounded-full ${activity.status === 'Completed' ? 'bg-emerald-500' : activity.status === 'Pending Review' ? 'bg-amber-500' : 'bg-blue-500'}`}></span>
                    {activity.status}
                  </span>
                </button>
              ))
            )}
          </div>
        </div>

        {/* Bottom Profile */}
        <div className="p-4 border-t border-gray-200/50 dark:border-gray-800/50 relative">
          <button 
            onClick={() => setProfileOpen(!profileOpen)}
            className="w-full flex items-center gap-3 p-2 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
          >
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-100 to-blue-100 dark:from-indigo-900/50 dark:to-blue-900/50 flex items-center justify-center text-blue-600 dark:text-blue-400 font-bold border border-blue-200 dark:border-blue-800">
              {user?.name?.charAt(0) || 'U'}
            </div>
            <div className="flex-1 text-left">
              <p className="text-sm font-bold text-gray-900 dark:text-white truncate">{user?.name || 'User'}</p>
              <p className="text-xs text-gray-500 truncate">{user?.email}</p>
            </div>
          </button>

          <AnimatePresence>
            {profileOpen && (
              <motion.div 
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                className="absolute bottom-full left-4 right-4 mb-2 bg-white dark:bg-gray-800 rounded-xl shadow-xl border border-gray-200 dark:border-gray-700 overflow-hidden z-50"
              >
                <div className="p-2 space-y-1">
                  <button onClick={toggleTheme} className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700/50 text-sm text-gray-700 dark:text-gray-200 transition-colors">
                    {darkMode ? <Sun size={16} /> : <Moon size={16} />}
                    {darkMode ? 'Light Mode' : 'Dark Mode'}
                  </button>
                  <button onClick={logout} className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 text-sm text-red-600 dark:text-red-400 transition-colors">
                    <LogOut size={16} />
                    Sign Out
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.aside>

      {/* MAIN CONTENT AREA */}
      <main className="flex-1 min-w-0 bg-gray-50/50 dark:bg-[#0f1117] relative overflow-hidden">
        <div className="h-full overflow-auto relative">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="h-full"
          >
            {children}
          </motion.div>
        </div>
      </main>

    </div>
  )
}

export default AppLayout
