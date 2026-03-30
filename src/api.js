import axios from 'axios'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000'

const api = axios.create({
  baseURL: `${API_URL}/api`,
  headers: {
    'Content-Type': 'application/json'
  }
})

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

export const auth = {
  signup: (data) => api.post('/auth/signup', data),
  login: (data) => api.post('/auth/login', data)
}

export const minerals = {
  getAll: (params) => api.get('/minerals', { params }),
  getById: (id) => api.get(`/minerals/${id}`)
}

export const scans = {
  create: (formData) => api.post('/scan', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  }),
  getHistory: () => api.get('/scans/history'),
  getById: (id) => api.get(`/scans/${id}`),
  exportPdf: (id) => api.get(`/export/pdf/${id}`)
}

export const admin = {
  getStats: () => api.get('/admin/stats'),
  createMineral: (data) => api.post('/admin/minerals', data),
  updateMineral: (id, data) => api.put(`/admin/minerals/${id}`, data),
  deleteMineral: (id) => api.delete(`/admin/minerals/${id}`),
  addMarketPrice: (data) => api.post('/admin/market-prices', data)
}

export const community = {
  getScans: () => api.get('/community/scans'),
  verify: (scanId, data) => api.post(`/community/verify/${scanId}`, data)
}

export const marketPrices = {
  getAll: () => api.get('/market-prices')
}

export default api