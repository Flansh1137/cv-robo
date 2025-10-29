import api from './api'

export const resumeService = {
  // Job roles and categories
  getJobRoles: () => api.get('/resume/job-roles').then(res => res.data),
  
  // Resume analysis
  analyzeStandard: (file, jobCategory, jobRole) => {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('job_category', jobCategory);
    formData.append('job_role', jobRole);
    
    return api.post('/resume/analyze/standard', formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    }).then(res => res.data);
  },
  
  analyzeAI: (file, jobRole, customJobDescription = '') => {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('job_role', jobRole);
    formData.append('custom_job_description', customJobDescription);
    
    return api.post('/resume/analyze/ai', formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    }).then(res => res.data);
  }
}