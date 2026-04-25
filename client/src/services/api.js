const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

const getHeaders = (token) => {
  const headers = {
    'Content-Type': 'application/json',
  }
  
  if (token) {
    headers['Authorization'] = `Bearer ${token}`
  }
  
  return headers
}

export const apiService = {
  // Auth endpoints
  signup: async (email, password, name) => {
    try {
      const response = await fetch(`${API_BASE_URL}/auth/signup`, {
        method: 'POST',
        headers: getHeaders(),
        body: JSON.stringify({ email, password, name })
      })
      
      if (!response.ok) {
        const error = await response.json()
        throw new Error(error.message || 'Signup failed')
      }
      
      return await response.json()
    } catch (error) {
      throw error
    }
  },

  login: async (email, password) => {
    try {
      const response = await fetch(`${API_BASE_URL}/auth/login`, {
        method: 'POST',
        headers: getHeaders(),
        body: JSON.stringify({ email, password })
      })
      
      if (!response.ok) {
        const error = await response.json()
        throw new Error(error.message || 'Login failed')
      }
      
      return await response.json()
    } catch (error) {
      throw error
    }
  },

  googleLogin: async (credential) => {
    try {
      const response = await fetch(`${API_BASE_URL}/auth/google`, {
        method: 'POST',
        headers: getHeaders(),
        body: JSON.stringify({ credential })
      })
      
      if (!response.ok) {
        const error = await response.json()
        throw new Error(error.message || 'Google Login failed')
      }
      
      return await response.json()
    } catch (error) {
      throw error
    }
  },

  // Contract endpoints
  analyzeContract: async (file, filename, token) => {
    try {
      const formData = new FormData()
      formData.append('file', file)
      formData.append('filename', filename)
      
      const response = await fetch(`${API_BASE_URL}/contracts/analyze`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`
        },
        body: formData
      })
      
      if (!response.ok) {
        const error = await response.json()
        throw new Error(error.message || 'Analysis failed')
      }
      
      return await response.json()
    } catch (error) {
      throw error
    }
  },

  analyzeTextContract: async (text, filename, token) => {
    try {
      const response = await fetch(`${API_BASE_URL}/contracts/analyze-text`, {
        method: 'POST',
        headers: getHeaders(token),
        body: JSON.stringify({ text, filename })
      })
      
      if (!response.ok) {
        const error = await response.json()
        throw new Error(error.message || 'Analysis failed')
      }
      
      return await response.json()
    } catch (error) {
      throw error
    }
  },

  getAnalysis: async (analysisId, token) => {
    try {
      const response = await fetch(`${API_BASE_URL}/contracts/${analysisId}`, {
        headers: getHeaders(token)
      })
      
      if (!response.ok) {
        throw new Error('Failed to fetch analysis')
      }
      
      return await response.json()
    } catch (error) {
      throw error
    }
  }
}

export default apiService
