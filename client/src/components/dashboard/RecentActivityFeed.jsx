import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { apiService } from '../../services/api';
import { Clock, FolderHeart, UploadCloud, AlertCircle, CheckCircle2, FileText, ChevronRight } from 'lucide-react';
import LoadingSpinner from '../common/LoadingSpinner';

const RecentActivityFeed = ({ setAnalysisData }) => {
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchRecentActivity();
  }, []);

  const fetchRecentActivity = async () => {
    try {
      setLoading(true);
      // Fetch 5 most recent activities (which are currently uploads/analyses)
      const data = await apiService.getUploads('', 5);
      setActivities(data);
    } catch (error) {
      console.error('Failed to fetch recent activity:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleItemClick = async (activity) => {
    if (activity.isSaved) {
      // Could navigate to MyContracts, but we can also just view analysis
      try {
        const fullData = await apiService.getAnalysis(activity._id);
        setAnalysisData(fullData);
        navigate('/dashboard');
      } catch (err) {
        console.error(err);
      }
    } else if (activity.status === 'Completed') {
      try {
        const fullData = await apiService.getAnalysis(activity._id);
        setAnalysisData(fullData);
        navigate('/dashboard');
      } catch (err) {
        console.error(err);
      }
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffHours = Math.floor((now - date) / (1000 * 60 * 60));
    
    if (diffHours < 1) {
      const diffMins = Math.floor((now - date) / (1000 * 60));
      return `${diffMins || 1}m ago`;
    }
    if (diffHours < 24) return `${diffHours}h ago`;
    
    const diffDays = Math.floor(diffHours / 24);
    if (diffDays === 1) return 'Yesterday';
    if (diffDays < 7) return `${diffDays}d ago`;
    
    return new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric' }).format(date);
  };

  const getActivityIcon = (activity) => {
    if (activity.isSaved) return <FolderHeart className="text-indigo-500" size={18} />;
    if (activity.status === 'Completed') return <CheckCircle2 className="text-emerald-500" size={18} />;
    if (activity.status === 'Processing') return <Clock className="text-blue-500 animate-spin" size={18} />;
    return <AlertCircle className="text-red-500" size={18} />;
  };

  const getActivityText = (activity) => {
    if (activity.isSaved) return 'Saved to Contracts';
    if (activity.status === 'Completed') return 'Analysis Completed';
    if (activity.status === 'Processing') return 'Analysis Processing';
    return 'Analysis Failed';
  };

  if (loading) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-200 dark:border-gray-700 shadow-sm flex items-center justify-center min-h-[200px]">
        <LoadingSpinner message="Loading activity..." size="sm" />
      </div>
    );
  }

  if (activities.length === 0) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-200 dark:border-gray-700 shadow-sm text-center">
        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2 flex items-center justify-center gap-2">
          <Clock size={20} className="text-blue-500" /> Recent Activity
        </h3>
        <div className="py-8 flex flex-col items-center">
          <div className="w-12 h-12 bg-gray-100 dark:bg-gray-900 rounded-full flex items-center justify-center text-gray-400 mb-3">
            <FileText size={24} />
          </div>
          <p className="text-gray-500 dark:text-gray-400 text-sm">No recent activity found.</p>
          <p className="text-gray-400 dark:text-gray-500 text-xs mt-1">Upload a contract to get started.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-sm overflow-hidden flex flex-col h-full animate-fade-in">
      <div className="p-5 border-b border-gray-100 dark:border-gray-700/50 flex justify-between items-center bg-gray-50/50 dark:bg-gray-900/20">
        <h3 className="text-lg font-bold text-gray-900 dark:text-white flex items-center gap-2">
          <Clock size={20} className="text-blue-500" /> Recent Activity
        </h3>
        <button 
          onClick={() => navigate('/my-uploads')}
          className="text-sm font-medium text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 flex items-center"
        >
          View All <ChevronRight size={16} />
        </button>
      </div>
      
      <div className="flex-1 overflow-y-auto p-2 custom-scrollbar">
        <ul className="space-y-1">
          {activities.map((activity) => (
            <li key={activity._id}>
              <div 
                onClick={() => handleItemClick(activity)}
                className={`p-3 rounded-xl flex items-start gap-4 transition-colors ${activity.status === 'Completed' || activity.isSaved ? 'cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700/50' : 'opacity-80'}`}
              >
                <div className="mt-1 w-8 h-8 rounded-full bg-gray-100 dark:bg-gray-900 flex items-center justify-center flex-none">
                  {getActivityIcon(activity)}
                </div>
                
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-gray-900 dark:text-white truncate">
                    {activity.filename}
                  </p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-xs font-medium text-gray-600 dark:text-gray-300">
                      {getActivityText(activity)}
                    </span>
                    <span className="w-1 h-1 rounded-full bg-gray-300 dark:bg-gray-600"></span>
                    <span className="text-xs text-gray-500 dark:text-gray-400">
                      {formatDate(activity.createdAt)}
                    </span>
                  </div>
                </div>
                
                {(activity.status === 'Completed' || activity.isSaved) && (
                  <div className="flex-none self-center text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity hidden sm:block">
                    <ChevronRight size={16} />
                  </div>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default RecentActivityFeed;
