import axios from 'axios'

// Create axios instance with base configuration
const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  }
})

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// Response interceptor to handle errors
api.interceptors.response.use(
  (response) => {
    return response
  },
  (error) => {
    if (error.response?.status === 401) {
      // Token is invalid or expired
      localStorage.removeItem('token')
      localStorage.removeItem('user')
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)

// Auth API endpoints
export const authAPI = {
  login: (credentials) => api.post('/users/login', credentials),
  register: (userData) => api.post('/users', userData),
  getProfile: () => api.get('/users/me'),
  // refreshToken: () => api.post('/auth/refresh')
}

// Products API endpoints
export const productsAPI = {
  getAll: (pageId = 1, pageSize = 5) => api.get(`/products?page_id=${pageId}&page_size=${pageSize}`),
  getById: (id) => api.get(`/products/${id}`),
  getByCategory: (categoryName, pageId = 1, pageSize = 5) => api.get(`/products/category?category_name=${categoryName}&page_id=${pageId}&page_size=${pageSize}`),
  getMyProducts: (pageId = 1, pageSize = 5) => api.get(`/products/my?page_id=${pageId}&page_size=${pageSize}`),
  create: (formData) => api.post('/products', formData, {
    headers: {
      'Content-Type': 'multipart/form-data'
    }
  }),
  update: (id, formData) => api.put(`/products/${id}`, formData, {
    headers: {
      'Content-Type': 'multipart/form-data'
    }
  }),
  delete: (id) => api.delete(`/products/${id}`),
}

// Users API endpoints (for admin)
export const usersAPI = {
  getAll: () => api.get('/admin/users'),
}

// Categories API endpoints
export const categoriesAPI = {
  getAll: (pageId = 1, pageSize = 5) => api.get(`/categories?page_id=${pageId}&page_size=${pageSize}`),
  create: (category) => api.post('/categories', category),
  update: (id, category) => api.put(`/categories/${id}`, category),
  delete: (id) => api.delete(`/categories/${id}`)
}

export default api
