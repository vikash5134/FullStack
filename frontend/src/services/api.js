import axios from 'axios';

const API = axios.create({
  baseURL: '/api'
});

// Add token to requests
API.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth APIs
export const register = (data) => API.post('/auth/register', data);
export const login = (data) => API.post('/auth/login', data);
export const getMe = () => API.get('/auth/me');

// Transaction APIs
export const getTransactions = (params) => API.get('/transactions', { params });
export const getTransaction = (id) => API.get(`/transactions/${id}`);
export const createTransaction = (data) => API.post('/transactions', data);
export const updateTransaction = (id, data) => API.put(`/transactions/${id}`, data);
export const deleteTransaction = (id) => API.delete(`/transactions/${id}`);
export const getDashboard = () => API.get('/transactions/dashboard');
export const getAnalytics = (params) => API.get('/transactions/analytics', { params });
export const exportTransactions = (params) => API.get('/transactions/export/csv', { params, responseType: 'blob' });
export const searchTransactions = (query) => API.get('/transactions/search', { params: { q: query } });

// Budget APIs
export const getBudgets = (params) => API.get('/budgets', { params });
export const createBudget = (data) => API.post('/budgets', data);
export const updateBudget = (id, data) => API.put(`/budgets/${id}`, data);
export const deleteBudget = (id) => API.delete(`/budgets/${id}`);

// Recurring Transaction APIs
export const getRecurringTransactions = () => API.get('/recurring');
export const createRecurringTransaction = (data) => API.post('/recurring', data);
export const updateRecurringTransaction = (id, data) => API.put(`/recurring/${id}`, data);
export const deleteRecurringTransaction = (id) => API.delete(`/recurring/${id}`);
export const processRecurringTransactions = () => API.post('/recurring/process');

// Goal APIs
export const getGoals = () => API.get('/goals');
export const createGoal = (data) => API.post('/goals', data);
export const updateGoal = (id, data) => API.put(`/goals/${id}`, data);
export const deleteGoal = (id) => API.delete(`/goals/${id}`);
export const contributeToGoal = (id, data) => API.post(`/goals/${id}/contribute`, data);

export default API;
