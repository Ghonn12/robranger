import axios from 'axios';

/**
 * Axios API instance configured for the RobRangers backend.
 * Currently uses mock data — swap BASE_URL when backend is ready.
 */
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor — attach auth token
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('robrangers_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Response interceptor — handle errors
api.interceptors.response.use(
  (response) => response.data,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('robrangers_token');
      window.location.href = '/login';
    }
    return Promise.reject(error.response?.data || error.message);
  }
);

// ===== API Functions (mock-ready) =====

export const authAPI = {
  login: (credentials) => api.post('/auth/login', credentials),
  register: (data) => api.post('/auth/register', data),
  forgotPassword: (email) => api.post('/auth/forgot-password', { email }),
  getProfile: () => api.get('/auth/profile'),
};

export const modulesAPI = {
  getAll: () => api.get('/modules'),
  getById: (id) => api.get(`/modules/${id}`),
  updateProgress: (id, data) => api.patch(`/modules/${id}/progress`, data),
};

export const challengesAPI = {
  getAll: () => api.get('/challenges'),
  getById: (id) => api.get(`/challenges/${id}`),
  submit: (id, data) => api.post(`/challenges/${id}/submit`, data),
};

export const projectsAPI = {
  getAll: (params) => api.get('/projects', { params }),
  getById: (id) => api.get(`/projects/${id}`),
  like: (id) => api.post(`/projects/${id}/like`),
};

export const mentorAPI = {
  sendMessage: (message) => api.post('/mentor/chat', { message }),
  getConversations: () => api.get('/mentor/conversations'),
  getMessages: (conversationId) => api.get(`/mentor/conversations/${conversationId}`),
};

export const progressAPI = {
  getStats: () => api.get('/progress/stats'),
  getAchievements: () => api.get('/progress/achievements'),
  getLeaderboard: () => api.get('/progress/leaderboard'),
};

export default api;
