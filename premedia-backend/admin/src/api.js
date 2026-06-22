const API_BASE = import.meta.env.VITE_API_BASE_URL || '';

export { API_BASE };

export function getToken() {
  return localStorage.getItem('premedia_admin_token');
}

export function setToken(token) {
  if (token) localStorage.setItem('premedia_admin_token', token);
  else localStorage.removeItem('premedia_admin_token');
}

async function refreshAccessToken() {
  const res = await fetch(`${API_BASE}/api/v1/auth/refresh`, {
    method: 'POST',
    credentials: 'include',
  });
  const json = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(json.error || 'Session expired');
  setToken(json.data.accessToken);
  return json.data.accessToken;
}

async function request(path, options = {}, retried = false) {
  const headers = { ...options.headers };
  const isForm = options.body instanceof FormData;
  if (options.body != null && !isForm) {
    headers['Content-Type'] = 'application/json';
  }

  const token = getToken();
  if (token) headers.Authorization = `Bearer ${token}`;

  const res = await fetch(`${API_BASE}${path}`, { ...options, headers, credentials: 'include' });
  const json = await res.json().catch(() => ({}));

  if (res.status === 401 && !retried && !path.startsWith('/api/v1/auth/')) {
    try {
      await refreshAccessToken();
      return request(path, options, true);
    } catch {
      setToken(null);
      if (typeof window !== 'undefined' && !window.location.pathname.endsWith('/login')) {
        window.location.href = `${import.meta.env.BASE_URL}login?expired=1`;
      }
      throw new Error('登入已過期，請重新登入後再試');
    }
  }

  if (!res.ok) {
    const msg =
      json.error === 'Invalid token' || json.error === 'Authentication required'
        ? '登入已過期，請重新登入後再試'
        : json.error || json.message || 'Request failed';
    const err = new Error(msg);
    err.status = res.status;
    throw err;
  }
  return json;
}

export const api = {
  login: (email, password) =>
    request('/api/v1/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) }),
  refreshSession: () => refreshAccessToken().then(() => api.me()),
  me: () => request('/api/v1/auth/me'),
  changePassword: (currentPassword, newPassword) =>
    request('/api/v1/auth/password', { method: 'PUT', body: JSON.stringify({ currentPassword, newPassword }) }),
  upload: (file) => {
    const form = new FormData();
    form.append('file', file);
    return request('/api/v1/admin/upload', { method: 'POST', body: form });
  },
  getDashboard: () => request('/api/v1/admin/dashboard'),
  getArticles: () => request('/api/v1/admin/articles'),
  getArticle: (id) => request(`/api/v1/admin/articles/${id}`),
  createArticle: (data) => request('/api/v1/admin/articles', { method: 'POST', body: JSON.stringify(data) }),
  updateArticle: (id, data) => request(`/api/v1/admin/articles/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  deleteArticle: (id) => request(`/api/v1/admin/articles/${id}`, { method: 'DELETE' }),
  getCategories: () => request('/api/v1/admin/categories'),
  createCategory: (data) => request('/api/v1/admin/categories', { method: 'POST', body: JSON.stringify(data) }),
  updateCategory: (id, data) => request(`/api/v1/admin/categories/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  deleteCategory: (id) => request(`/api/v1/admin/categories/${id}`, { method: 'DELETE' }),
  getVideos: () => request('/api/v1/admin/videos'),
  getVideo: (id) => request(`/api/v1/admin/videos/${id}`),
  createVideo: (data) => request('/api/v1/admin/videos', { method: 'POST', body: JSON.stringify(data) }),
  updateVideo: (id, data) => request(`/api/v1/admin/videos/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  deleteVideo: (id) => request(`/api/v1/admin/videos/${id}`, { method: 'DELETE' }),
  getCourses: () => request('/api/v1/admin/courses'),
  getCourse: (id) => request(`/api/v1/admin/courses/${id}`),
  createCourse: (data) => request('/api/v1/admin/courses', { method: 'POST', body: JSON.stringify(data) }),
  updateCourse: (id, data) => request(`/api/v1/admin/courses/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  deleteCourse: (id) => request(`/api/v1/admin/courses/${id}`, { method: 'DELETE' }),
  getSolutions: () => request('/api/v1/admin/solutions'),
  getSolution: (id) => request(`/api/v1/admin/solutions/${id}`),
  createSolution: (data) => request('/api/v1/admin/solutions', { method: 'POST', body: JSON.stringify(data) }),
  updateSolution: (id, data) => request(`/api/v1/admin/solutions/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  deleteSolution: (id) => request(`/api/v1/admin/solutions/${id}`, { method: 'DELETE' }),
  getNewsletter: () => request('/api/v1/admin/newsletter'),
  getConsultations: () => request('/api/v1/admin/consultations'),
  updateConsultation: (id, data) =>
    request(`/api/v1/admin/consultations/${id}`, { method: 'PATCH', body: JSON.stringify(data) }),
  getServiceTimeline: () => request('/api/v1/admin/service-timeline'),
  createServiceTimeline: (data) =>
    request('/api/v1/admin/service-timeline', { method: 'POST', body: JSON.stringify(data) }),
  updateServiceTimeline: (id, data) =>
    request(`/api/v1/admin/service-timeline/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  deleteServiceTimeline: (id) => request(`/api/v1/admin/service-timeline/${id}`, { method: 'DELETE' }),
  getSettings: () => request('/api/v1/admin/settings'),
  updateSetting: (key, value) =>
    request(`/api/v1/admin/settings/${key}`, { method: 'PUT', body: JSON.stringify({ value }) }),
  getAbout: () => request('/api/v1/admin/about'),
  updateAbout: (data) => request('/api/v1/admin/about', { method: 'PUT', body: JSON.stringify(data) }),
  getAdBanner: () => request('/api/v1/admin/ad-banner'),
  updateAdBanner: (data) => request('/api/v1/admin/ad-banner', { method: 'PUT', body: JSON.stringify(data) }),
  getSiteContent: () => request('/api/v1/admin/site-content'),
  updateSiteContent: (data) => request('/api/v1/admin/site-content', { method: 'PUT', body: JSON.stringify(data) }),
  getUsers: () => request('/api/v1/admin/users'),
  createUser: (data) => request('/api/v1/admin/users', { method: 'POST', body: JSON.stringify(data) }),
  updateUser: (id, data) => request(`/api/v1/admin/users/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  resetUserPassword: (id, password) =>
    request(`/api/v1/admin/users/${id}/password`, { method: 'PUT', body: JSON.stringify({ password }) }),
  deleteUser: (id) => request(`/api/v1/admin/users/${id}`, { method: 'DELETE' }),
};
