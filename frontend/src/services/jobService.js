import api from './api'

export const jobService = {
  search: (keywords = '', location = '') => 
    api.get('/jobs/search', { params: { keywords, location } }).then(res => res.data),
  
  getRecommendations: () => 
    api.get('/jobs/recommendations').then(res => res.data),
  
  getSavedJobs: () => 
    api.get('/jobs/saved').then(res => res.data),
  
  saveJob: (jobId) => 
    api.post('/jobs/save', { job_id: jobId }).then(res => res.data)
}