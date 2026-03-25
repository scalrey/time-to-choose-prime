import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api/v1',
  withCredentials: true,
  headers: { 'Accept': 'application/json', 'Content-Type': 'application/json' },
});

api.interceptors.request.use((config) => {
  const locale = localStorage.getItem('i18nextLng') || 'pt';
  config.headers['Accept-Language'] = locale;
  return config;
});

export default api;
