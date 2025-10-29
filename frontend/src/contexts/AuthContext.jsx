import React, { createContext, useState, useContext, useEffect } from 'react'
import { authService } from '../services/authService'

const AuthContext = createContext()

export function useAuth() {
  return useContext(AuthContext)
}

export function AuthProvider({ children }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const token = localStorage.getItem('auth_token')
    if (token) {
      // For now, just set authenticated if token exists
      // In production, you'd verify the token with the backend
      setIsAuthenticated(true)
      setUser({ email: 'user@example.com' }) // Temporary user data
    }
    setLoading(false)
  }, [])

  const login = async (email, password) => {
    try {
      const response = await authService.login(email, password)
      if (response.access_token) {
        localStorage.setItem('auth_token', response.access_token)
        setIsAuthenticated(true)
        setUser(response.user)
        return { success: true }
      } else {
        return { success: false, error: 'No token received' }
      }
    } catch (error) {
      console.error('Login error:', error)
      const errorMessage = error.response?.data?.detail || error.message || 'Login failed'
      return { success: false, error: errorMessage }
    }
  }

  const register = async (email, password) => {
    try {
      const response = await authService.register(email, password)
      return { success: true, message: response.message }
    } catch (error) {
      console.error('Registration error:', error)
      const errorMessage = error.response?.data?.detail || error.message || 'Registration failed'
      return { success: false, error: errorMessage }
    }
  }

  const logout = () => {
    localStorage.removeItem('auth_token')
    setIsAuthenticated(false)
    setUser(null)
  }

  const value = {
    isAuthenticated,
    user,
    login,
    register,
    logout,
    loading
  }

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  )
}