import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

export const apiClient = axios.create({
  baseURL: API_URL
});

apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authAPI = {
  login: (email, password) => apiClient.post('/auth/login', { email, password }),
  register: (data) => apiClient.post('/auth/register', data),
  verify: () => apiClient.get('/auth/verify')
};

export const userAPI = {
  getProfile: (id) => apiClient.get(`/users/${id}`),
  updateProfile: (id, data) => apiClient.put(`/users/${id}`, data),
  getLeaderboard: () => apiClient.get('/users/leaderboard/monthly')
};

export const scoreAPI = {
  createScore: (data) => apiClient.post('/scores', data),
  getUserScores: (userId) => apiClient.get(`/scores/user/${userId}`),
  getScore: (id) => apiClient.get(`/scores/${id}`),
  updateScore: (id, data) => apiClient.put(`/scores/${id}`, data),
  deleteScore: (id) => apiClient.delete(`/scores/${id}`)
};

export const charityAPI = {
  getCharities: (params) => apiClient.get('/charities', { params }),
  getCharity: (id) => apiClient.get(`/charities/${id}`)
};

export const drawAPI = {
  getCurrentDraw: () => apiClient.get('/draws/current'),
  getDraw: (month) => apiClient.get(`/draws/${month}`),
  getAllDraws: (params) => apiClient.get('/draws', { params }),
  checkEligibility: (userId) => apiClient.get(`/draws/user/${userId}/eligibility`)
};

export const subscriptionAPI = {
  createSubscription: (data) => apiClient.post('/subscriptions', data),
  getSubscription: (userId) => apiClient.get(`/subscriptions/${userId}`),
  cancelSubscription: (id) => apiClient.put(`/subscriptions/${id}/cancel`)
};

export const adminAPI = {
  getStats: () => apiClient.get('/admin/stats'),
  getUsers: (params) => apiClient.get('/admin/users', { params }),
  createDraw: (data) => apiClient.post('/admin/draws/create', data),
  executeDraw: (id) => apiClient.put(`/admin/draws/${id}/execute`)
};
