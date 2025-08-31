import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor
api.interceptors.request.use(
  (config) => {
    console.log(`Making ${config.method?.toUpperCase()} request to ${config.url}`);
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor
api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    console.error('API Error:', error.response?.data || error.message);
    return Promise.reject(error);
  }
);

// API functions
export const productAPI = {
  // Get all products with optional filtering
  getProducts: (params = {}) => {
    return api.get('/products', { params });
  },

  // Get single product by ID
  getProduct: (id) => {
    return api.get(`/products/${id}`);
  },

  // Get categories
  getCategories: () => {
    return api.get('/products/categories/list');
  },

  // Get brands
  getBrands: () => {
    return api.get('/products/brands/list');
  },
};

export const uploadAPI = {
  // Upload image file
  uploadImage: (formData) => {
    return api.post('/upload', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
  },

  // Process image from URL
  processImageUrl: (imageUrl) => {
    return api.post('/upload/url', { imageUrl });
  },
};

export const searchAPI = {
  // Search for similar products
  searchSimilar: (searchData) => {
    return api.post('/search', searchData);
  },

  // Get search suggestions
  getSuggestions: (query) => {
    return api.get('/search/suggestions', { params: { q: query } });
  },
};

export const healthAPI = {
  // Health check
  checkHealth: () => {
    return api.get('/health');
  },
};

export default api;
