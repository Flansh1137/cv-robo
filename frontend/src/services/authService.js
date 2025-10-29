import api from './api'

export const authService = {
  login: (email, password) => 
    api.post('/auth/login', { email, password }).then(res => res.data),
  
  register: (email, password) => 
    api.post('/auth/register', { email, password }).then(res => res.data)
}