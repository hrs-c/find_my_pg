import axios from 'axios';

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8080/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Attach JWT token to every request if available
apiClient.interceptors.request.use(
  (config) => {
    try {
      const saved = localStorage.getItem('findmypg_user');
      if (saved) {
        const user = JSON.parse(saved);
        if (user?.token) {
          config.headers['Authorization'] = `Bearer ${user.token}`;
        }
      }
    } catch (_) {
      // ignore JSON parse errors
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Handle 401/403 globally — clear stale session
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401 || error.response?.status === 403) {
      // Token expired or unauthorized — do NOT auto-redirect; just propagate
      console.warn('API auth error:', error.response.status);
    }
    return Promise.reject(error);
  }
);

export default apiClient;
