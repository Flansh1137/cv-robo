import api from './api'

export const dashboardService = {
  getStats: () => api.get('/dashboard/stats').then(res => res.data),
  
  getRecentAnalyses: () => api.get('/dashboard/recent-analyses').then(res => res.data),
  
  getAnalytics: () => api.get('/dashboard/analytics').then(res => res.data)
}