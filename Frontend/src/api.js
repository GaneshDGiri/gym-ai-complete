import axios from 'axios';

const api = axios.create({
  // Ensure this matches your server.js port (5000)
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    // The backend uses 'x-auth-token' or 'Authorization' header
    config.headers['x-auth-token'] = token; 
  }
  return config;
});

export default api;