const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

// 🔐 Get token automatically
const getToken = () => localStorage.getItem('token')

// 🔐 Common headers
const getHeaders = (isJSON = true) => {
  const headers = {}

  if (isJSON) {
    headers['Content-Type'] = 'application/json'
  }

  const token = getToken()
  if (token) {
    headers['Authorization'] = `Bearer ${token}`
  }

  return headers
}

// 🔥 Handle response
const handleResponse = async (response) => {
  const data = await response.json()

  if (!response.ok) {
    throw new Error(data.error || data.message || 'Something went wrong')
  }

  return data
}

export const apiService = {

  // 🔐 AUTH

  signup: async (email, password, name) => {
    const response = await fetch(`${API_BASE_URL}/auth/signup`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify({ email, password, name })
    })

    return handleResponse(response)
  },

  login: async (email, password) => {
    const response = await fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify({ email, password })
    })

    return handleResponse(response)
  },

  googleLogin: async (credential) => {
    const response = await fetch(`${API_BASE_URL}/auth/google`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify({ credential })
    })

    return handleResponse(response)
  },

  // 📄 CONTRACT

  analyzeContract: async (file, filename) => {
    const formData = new FormData()
    formData.append('file', file)
    formData.append('filename', filename)

    const token = getToken()

    const response = await fetch(`${API_BASE_URL}/contracts/analyze`, {
      method: 'POST',
      headers: token ? { Authorization: `Bearer ${token}` } : {},
      body: formData
    })

    return handleResponse(response)
  },

  analyzeTextContract: async (text, filename) => {
    const response = await fetch(`${API_BASE_URL}/contracts/analyze-text`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify({ text, filename })
    })

    return handleResponse(response)
  },

  getAnalysis: async (analysisId) => {
    const response = await fetch(`${API_BASE_URL}/contracts/${analysisId}`, {
      headers: getHeaders()
    })

    return handleResponse(response)
  },

  // 📂 UPLOADS HISTORY

  getUploads: async (status = '', limit = null) => {
    let query = '';
    if (status) query += `status=${status}`;
    if (limit) query += `${query ? '&' : ''}limit=${limit}`;
    const queryString = query ? `?${query}` : '';
    
    const response = await fetch(`${API_BASE_URL}/uploads${queryString}`, {
      headers: getHeaders()
    });
    return handleResponse(response);
  },

  deleteUpload: async (id) => {
    const response = await fetch(`${API_BASE_URL}/uploads/${id}`, {
      method: 'DELETE',
      headers: getHeaders()
    });
    return handleResponse(response);
  },

  saveUploadToContracts: async (id) => {
    const response = await fetch(`${API_BASE_URL}/uploads/${id}/save`, {
      method: 'PATCH',
      headers: getHeaders()
    });
    return handleResponse(response);
  },

  // 📑 SAVED CONTRACTS WORKSPACE

  getSavedContracts: async () => {
    const response = await fetch(`${API_BASE_URL}/contracts/saved/all`, {
      headers: getHeaders()
    });
    return handleResponse(response);
  },

  getRequests: async () => {
    const response = await fetch(`${API_BASE_URL}/contracts/requests`, {
      headers: getHeaders()
    });
    return handleResponse(response);
  },

  updateContractStatus: async (id, status) => {
    const response = await fetch(`${API_BASE_URL}/contracts/${id}/status`, {
      method: 'PATCH',
      headers: getHeaders(),
      body: JSON.stringify({ status })
    });
    return handleResponse(response);
  },

  requestReview: async (id) => {
    const response = await fetch(`${API_BASE_URL}/contracts/${id}/request-review`, {
      method: 'PATCH',
      headers: getHeaders()
    });
    return handleResponse(response);
  },

  resolveReview: async (id) => {
    const response = await fetch(`${API_BASE_URL}/contracts/${id}/resolve`, {
      method: 'PATCH',
      headers: getHeaders()
    });
    return handleResponse(response);
  },

  updateContractLifecycle: async (id, data) => {
    const response = await fetch(`${API_BASE_URL}/contracts/${id}`, {
      method: 'PATCH',
      headers: getHeaders(),
      body: JSON.stringify(data)
    });
    return handleResponse(response);
  },

  addContractTask: async (id, title, dueDate) => {
    const response = await fetch(`${API_BASE_URL}/contracts/${id}/tasks`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify({ title, dueDate })
    });
    return handleResponse(response);
  },

  updateContractTask: async (id, taskId, updates) => {
    const response = await fetch(`${API_BASE_URL}/contracts/${id}/tasks/${taskId}`, {
      method: 'PATCH',
      headers: getHeaders(),
      body: JSON.stringify(updates)
    });
    return handleResponse(response);
  }
}

export default apiService