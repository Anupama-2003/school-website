import axios from 'axios';

const API = axios.create({ baseURL: 'http://localhost:5000/api' });

// Attach token to every request automatically
API.interceptors.request.use((config) => {
  const token = localStorage.getItem('adminToken');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Redirect to login on 401
API.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem('adminToken');
      localStorage.removeItem('adminUser');
      window.location.href = '/admin/login';
    }
    return Promise.reject(err);
  }
);

export const loginAdmin   = (data)         => API.post('/auth/login', data);
export const getMe        = ()             => API.get('/auth/me');
export const updateProfile = (data)        => API.put('/auth/profile', data);
export const changePassword = (data)       => API.put('/auth/change-password', data);

// Re-export all other services through the same authenticated instance
export const apiClient = API;
