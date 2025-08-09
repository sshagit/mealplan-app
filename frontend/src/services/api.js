import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

// Create axios instance with base configuration
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add auth token to requests if available
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('authToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle auth errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('authToken');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  register: (userData) => api.post('/users/register', userData),
  login: (credentials) => api.post('/users/login', credentials),
  getProfile: (userId) => api.get(`/users/${userId}`),
  updatePreferences: (userId, preferences) => 
    api.put(`/users/${userId}/preferences`, preferences),
};

// Recipe API
export const recipeAPI = {
  getRecipes: (params = {}) => {
    const searchParams = new URLSearchParams();
    Object.entries(params).forEach(([key, value]) => {
      if (value) searchParams.append(key, value);
    });
    return api.get(`/recipes?${searchParams.toString()}`);
  },
  
  getRecipeById: (id) => api.get(`/recipes/${id}`),
  
  getRandomRecipes: (mealType, params = {}) => {
    const searchParams = new URLSearchParams();
    Object.entries(params).forEach(([key, value]) => {
      if (value) searchParams.append(key, value);
    });
    return api.get(`/recipes/random/${mealType}?${searchParams.toString()}`);
  },
  
  addRecipe: (recipe) => api.post('/recipes', recipe),
  
  markRecipeSelected: (id) => api.post(`/recipes/${id}/select`),
};

// Meal Plan API
export const mealPlanAPI = {
  generateMealPlan: (data) => api.post('/mealplans/generate', data),
  
  saveMealPlan: (data) => api.post('/mealplans/save', data),
  
  getMealPlan: (userId, date) => 
    api.get(`/mealplans/${userId}/${date}`),
  
  getMealPlans: (userId, params = {}) => {
    const searchParams = new URLSearchParams();
    Object.entries(params).forEach(([key, value]) => {
      if (value) searchParams.append(key, value);
    });
    return api.get(`/mealplans/${userId}?${searchParams.toString()}`);
  },
  
  markMealConsumed: (mealPlanId, mealType) => 
    api.post(`/mealplans/${mealPlanId}/consume`, { mealType }),
};

// Utility functions for API calls
export const handleAPIError = (error) => {
  console.error('API Error:', error);
  
  if (error.response) {
    // Server responded with error status
    return {
      message: error.response.data?.error || 'An error occurred',
      status: error.response.status,
    };
  } else if (error.request) {
    // Request made but no response received
    return {
      message: 'Network error. Please check your connection.',
      status: 0,
    };
  } else {
    // Something else happened
    return {
      message: error.message || 'An unexpected error occurred',
      status: -1,
    };
  }
};

// Generic API call wrapper with error handling
export const apiCall = async (apiFunction, ...args) => {
  try {
    const response = await apiFunction(...args);
    return { data: response.data, error: null };
  } catch (error) {
    return { data: null, error: handleAPIError(error) };
  }
};

export default api;
