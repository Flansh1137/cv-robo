import React, { useState, useEffect } from 'react'
import { dashboardService } from '../services/dashboardServices'

const Dashboard = () => {
  const [stats, setStats] = useState(null)
  const [recentAnalyses, setRecentAnalyses] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadDashboardData()
  }, [])

  const loadDashboardData = async () => {
    try {
      const [statsData, recentData] = await Promise.all([
        dashboardService.getStats(),
        dashboardService.getRecentAnalyses()
      ])
      setStats(statsData)
      setRecentAnalyses(recentData)
    } catch (error) {
      console.error('Failed to load dashboard data:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-500"></div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold mb-2">Dashboard</h1>
        <p className="text-gray-400 mb-8">Welcome to your career dashboard</p>
        
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="card text-center">
            <div className="text-3xl mb-2">📊</div>
            <h3 className="text-lg font-semibold mb-1">Total Analyses</h3>
            <p className="text-2xl font-bold text-purple-400">{stats?.total_analyses || 0}</p>
          </div>
          
          <div className="card text-center">
            <div className="text-3xl mb-2">⭐</div>
            <h3 className="text-lg font-semibold mb-1">Average Score</h3>
            <p className="text-2xl font-bold text-green-400">{stats?.average_score || 0}%</p>
          </div>
          
          <div className="card text-center">
            <div className="text-3xl mb-2">📝</div>
            <h3 className="text-lg font-semibold mb-1">Resumes Built</h3>
            <p className="text-2xl font-bold text-blue-400">{stats?.resumes_built || 0}</p>
          </div>
          
          <div className="card text-center">
            <div className="text-3xl mb-2">💼</div>
            <h3 className="text-lg font-semibold mb-1">Jobs Found</h3>
            <p className="text-2xl font-bold text-orange-400">{stats?.jobs_found || 0}</p>
          </div>
        </div>
        
        {/* Recent Activity */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="card">
            <h3 className="text-xl font-semibold mb-4">Recent Activity</h3>
            {recentAnalyses.length > 0 ? (
              <div className="space-y-3">
                {recentAnalyses.map((analysis, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-700 rounded">
                    <div>
                      <p className="font-medium">{analysis.filename}</p>
                      <p className="text-sm text-gray-400">{analysis.job_role}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-purple-400">{analysis.score}%</p>
                      <p className="text-sm text-gray-400">{new Date(analysis.date).toLocaleDateString()}</p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-400 text-center py-4">No recent analyses</p>
            )}
          </div>
          
          <div className="card">
            <h3 className="text-xl font-semibold mb-4">Quick Actions</h3>
            <div className="space-y-3">
              <a href="/analyzer" className="block p-4 bg-purple-600 hover:bg-purple-700 rounded-lg text-center transition-colors">
                <div className="text-2xl mb-2">🔍</div>
                <div className="font-semibold">Analyze Resume</div>
              </a>
              
              <a href="/builder" className="block p-4 bg-blue-600 hover:bg-blue-700 rounded-lg text-center transition-colors">
                <div className="text-2xl mb-2">📝</div>
                <div className="font-semibold">Build Resume</div>
              </a>
              
              <a href="/jobs" className="block p-4 bg-green-600 hover:bg-green-700 rounded-lg text-center transition-colors">
                <div className="text-2xl mb-2">💼</div>
                <div className="font-semibold">Find Jobs</div>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard