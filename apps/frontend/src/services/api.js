import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
  headers: { 'Content-Type': 'application/json' },
});

// Interceptor: attach JWT token
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('accessToken');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Interceptor: refresh token on 401
api.interceptors.response.use(
  (res) => res,
  async (error) => {
    const originalRequest = error.config;
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      try {
        const refreshToken = localStorage.getItem('refreshToken');
        const { data } = await axios.post('/api/auth/refresh', { refreshToken });
        localStorage.setItem('accessToken', data.accessToken);
        localStorage.setItem('refreshToken', data.refreshToken);
        originalRequest.headers.Authorization = `Bearer ${data.accessToken}`;
        return api(originalRequest);
      } catch {
        localStorage.removeItem('accessToken');
        localStorage.removeItem('refreshToken');
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  },
);

// ---- Auth ----
export const authAPI = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
  me: () => api.get('/auth/me'),
};

// ---- Pins ----
export const pinsAPI = {
  getAll: (cursor) => api.get('/pins', { params: { cursor } }),
  getById: (id) => api.get(`/pins/${id}`),
  create: (data) => api.post('/pins', data),
  update: (id, data) => api.patch(`/pins/${id}`, data),
  delete: (id) => api.delete(`/pins/${id}`),
  like: (id) => api.post(`/pins/${id}/like`),
  unlike: (id) => api.delete(`/pins/${id}/like`),
  save: (id) => api.post(`/pins/${id}/save`),
  byCategory: (slug) => api.get(`/pins/category/${slug}`),
  byUser: (userId) => api.get(`/pins/user/${userId}`),
};

// ---- Search ----
export const searchAPI = {
  all: (q, type) => api.get('/search', { params: { q, type } }),
  pins: (q, category) => api.get('/search/pins', { params: { q, category } }),
  products: (q, min, max) => api.get('/search/products', { params: { q, min, max } }),
  users: (q) => api.get('/search/users', { params: { q } }),
  boards: (q) => api.get('/search/boards', { params: { q } }),
  suggestions: (q) => api.get('/search/suggestions', { params: { q } }),
};

// ---- Categories ----
export const categoriesAPI = {
  getAll: () => api.get('/categories'),
  getBySlug: (slug) => api.get(`/categories/${slug}`),
  seed: () => api.post('/categories/seed'),
};

// ---- Products ----
export const productsAPI = {
  getAll: () => api.get('/products'),
  getById: (id) => api.get(`/products/${id}`),
  create: (data) => api.post('/products', data),
};

// ---- Cart ----
export const cartAPI = {
  get: () => api.get('/cart'),
  add: (productId, quantity) => api.post('/cart/add', { productId, quantity }),
  remove: (productId) => api.delete(`/cart/item/${productId}`),
  clear: () => api.delete('/cart/clear'),
};

// ---- Orders ----
export const ordersAPI = {
  create: (shippingAddress) => api.post('/orders', { shippingAddress }),
  my: () => api.get('/orders/my'),
};

// ---- Users ----
export const usersAPI = {
  getById: (id) => api.get(`/users/${id}`),
  update: (id, data) => api.patch(`/users/${id}`, data),
  follow: (id) => api.post(`/users/${id}/follow`),
  unfollow: (id) => api.delete(`/users/${id}/follow`),
};

// ---- Upload ----
export const uploadAPI = {
  image: (file) => {
    const fd = new FormData(); fd.append('file', file);
    return api.post('/upload/image', fd, { headers: { 'Content-Type': 'multipart/form-data' } });
  },
  video: (file) => {
    const fd = new FormData(); fd.append('file', file);
    return api.post('/upload/video', fd, { headers: { 'Content-Type': 'multipart/form-data' } });
  },
};

// ---- Notifications ----
export const notificationsAPI = {
  getAll: () => api.get('/notifications'),
  markRead: () => api.patch('/notifications/read'),
  unreadCount: () => api.get('/notifications/unread-count'),
};

export default api;
