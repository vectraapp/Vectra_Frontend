import axios from 'axios';
// ── Real axios instance ───────────────────────────────────────────────────────
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8090/api/v1',
  headers: { 'Content-Type': 'application/json' },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(err);
  }
);

// ── Auth ──────────────────────────────────────────────────────────────────────
export const authAPI = {
  signup: (data) => api.post('/auth/signup', data),
  verifyOtp: (data) => api.post('/auth/verify-otp', data),
  resendOtp: (email) => api.post('/auth/verify/resend', { email }),
  signin: (data) => api.post('/auth/signin', data),
  signout: () => api.post('/auth/signout'),
  me: () => api.get('/auth/me'),
  forgotPassword: (email) => api.post('/auth/password/reset', { email }),
  googleSignIn: (redirectUrl) => api.post('/auth/google/web', { redirectUrl }),
};

// ── Data ─────────────────────────────────────────────────────────────────────
export const dataAPI = {
  universities: () => api.get('/data/universities'),
  faculties: (uniId) => api.get(`/data/faculties/${uniId}`),
  departments: (facId) => api.get(`/data/departments/${facId}`),
  courses: (deptId, level, semester) => {
    let url = `/data/courses/${deptId}`;
    const params = new URLSearchParams();
    if (level) params.set('level', level);
    if (semester) params.set('semester', semester);
    const qs = params.toString();
    return api.get(qs ? `${url}?${qs}` : url);
  },
  textbooks: (courseId) => api.get(`/data/courses/${courseId}/textbooks`),
  sessions: () => api.get('/data/sessions'),
};

// ── Questions ────────────────────────────────────────────────────────────────
export const questionsAPI = {
  list: (params) => api.get('/questions', { params }),
  get: (id) => api.get(`/questions/${id}`),
  adminPending: () => api.get('/questions/admin/pending'),
  approve: (id) => api.post(`/questions/admin/${id}/approve`),
  reject: (id, reason) => api.post(`/questions/admin/${id}/reject`, { reason }),
};

// ── Lectures ─────────────────────────────────────────────────────────────────
export const lecturesAPI = {
  list: () => api.get('/lectures'),
  get: (id) => api.get(`/lectures/${id}`),
  create: (data) => api.post('/lectures', data),
  update: (id, data) => api.put(`/lectures/${id}`, data),
  delete: (id) => api.delete(`/lectures/${id}`),
  process: (id) => api.post(`/lectures/${id}/process`),
};

// ── AI ────────────────────────────────────────────────────────────────────────
export const aiAPI = {
  chat: (lectureId, message, history = []) => api.post('/ai/chat', { lectureId, message, history }),
  recap: (lectureId) => api.post('/ai/recap', { lectureId }),
  getChatHistory: (lectureId) => api.get(`/ai/chat-history/${lectureId}`),
  clearChatHistory: (lectureId) => api.delete(`/ai/chat-history/${lectureId}`),
};

// ── Shares ────────────────────────────────────────────────────────────────────
export const sharesAPI = {
  create: (data) => api.post('/shares', data),
  getMyShares: () => api.get('/shares/my-shares'),
  getSharedWithMe: () => api.get('/shares/shared-with-me'),
  preview: (code) => api.get(`/shares/preview/${code}`),
  redeem: (code) => api.post('/shares/redeem', { code }),
  deactivate: (id) => api.put(`/shares/${id}/deactivate`),
};

// ── Uploads ───────────────────────────────────────────────────────────────────
export const uploadsAPI = {
  getMyUploads: () => api.get('/uploads/my-uploads'),
  adminPending: () => api.get('/uploads/admin/pending'),
  approve: (id) => api.post(`/uploads/admin/${id}/approve`),
  reject: (id, reason) => api.post(`/uploads/admin/${id}/reject`, { reason }),
};

// ── Users ─────────────────────────────────────────────────────────────────────
export const usersAPI = {
  getProfile: () => api.get('/users/profile'),
  updateProfile: (data) => api.put('/users/profile', data),
  getAll: () => api.get('/users/all'),
  updateRole: (id, role) => api.put(`/users/${id}/role`, { role }),
  suspend: (id) => api.post(`/users/${id}/suspend`),
  deleteAccount: () => api.delete('/users/account'),
};

// ── Groups ────────────────────────────────────────────────────────────────────
export const groupsAPI = {
  getMyGroups: () => api.get('/groups/my'),
  create: (data) => api.post('/groups', data),
  join: (inviteCode) => api.post('/groups/join', { inviteCode }),
  get: (id) => api.get(`/groups/${id}`),
  getMessages: (id) => api.get(`/groups/${id}/messages`),
  sendMessage: (id, content) => api.post(`/groups/${id}/messages`, { content }),
  leave: (id) => api.delete(`/groups/${id}/leave`),
  deleteGroup: (id) => api.delete(`/groups/${id}`),
};

// ── Admin ─────────────────────────────────────────────────────────────────────
export const adminAPI = {
  dashboard: () => api.get('/admin/dashboard'),
  activityLogs: (params) => api.get('/admin/activity-logs', { params }),
  analytics: () => api.get('/admin/analytics'),
};

// ── Streaks ───────────────────────────────────────────────────────────────────
export const streaksAPI = {
  get: () => api.get('/streaks'),
};

// ── Bookmarks ─────────────────────────────────────────────────────────────────
export const bookmarksAPI = {
  getAll: () => api.get('/bookmarks'),
  add: (data) => api.post('/bookmarks', data),
  remove: (id) => api.delete(`/bookmarks/${id}`),
};

export default api;
