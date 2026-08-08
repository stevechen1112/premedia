/**
 * API client for PRE MEDIA backend
 */

const API_BASE = import.meta.env.DEV
  ? (import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:3000')
  : '';

function getAccessToken() {
  return localStorage.getItem('premedia_access_token');
}

export function setAccessToken(token) {
  if (token) {
    localStorage.setItem('premedia_access_token', token);
  } else {
    localStorage.removeItem('premedia_access_token');
  }
}

async function request(path, options = {}) {
  const headers = {
    'Content-Type': 'application/json',
    ...options.headers,
  };

  const token = getAccessToken();
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers,
    credentials: 'include',
  });

  const json = await response.json().catch(() => ({}));

  if (!response.ok) {
    const error = new Error(json.error || 'Request failed');
    error.status = response.status;
    throw error;
  }

  return json;
}

export const api = {
  getCategories: () => request('/api/v1/categories'),
  getArticles: (params = {}) => {
    const query = new URLSearchParams(params).toString();
    return request(`/api/v1/articles${query ? `?${query}` : ''}`);
  },
  getArticle: (slug) => request(`/api/v1/articles/${slug}`),
  getVideos: () => request('/api/v1/videos'),
  getVideo: (slug) => request(`/api/v1/videos/${slug}`),
  getCourses: () => request('/api/v1/courses'),
  getSolutions: () => request('/api/v1/solutions'),
  getSolution: (slug) => request(`/api/v1/solutions/${slug}`),
  getServiceTimeline: () => request('/api/v1/service-timeline'),
  getSetting: (key) => request(`/api/v1/settings/${key}`),
  getAbout: () => request('/api/v1/about'),
  getAdBanner: () => request('/api/v1/ad-banner'),
  getSiteContent: () => request('/api/v1/site-content'),
  subscribeNewsletter: (email, source = 'sidebar') =>
    request('/api/v1/newsletter', {
      method: 'POST',
      body: JSON.stringify({ email, source }),
    }),
  submitConsultation: (data) =>
    request('/api/v1/consultations', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  login: (email, password) =>
    request('/api/v1/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    }),
  register: (email, password, name) =>
    request('/api/v1/auth/register', {
      method: 'POST',
      body: JSON.stringify({ email, password, name }),
    }),
  logout: () =>
    request('/api/v1/auth/logout', { method: 'POST' }).finally(() => setAccessToken(null)),
  me: () => request('/api/v1/auth/me'),
};

export { API_BASE };
