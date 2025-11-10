import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:5000/api',
});

api.interceptors.request.use((config) => {
  const stored = localStorage.getItem('user');
  if (stored) {
    const { token } = JSON.parse(stored);
    if (token) config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const CardAPI = {
  create: (data) => api.post('/cards', data),
  list: () => api.get('/cards'),
  update: (id, data) => api.put(`/cards/${id}`, data),
  remove: (id) => api.delete(`/cards/${id}`),
  get: (id) => api.get(`/cards/${id}`),
  getPublic: (slug) => api.get(`/cards/public/${slug}`),
};

export default api;
