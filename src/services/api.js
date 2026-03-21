import axios from 'axios';
import {
  MOCK_UNIVERSITIES, MOCK_FACULTIES, MOCK_DEPARTMENTS, MOCK_COURSES,
  MOCK_QUESTIONS, MOCK_LECTURES, MOCK_GROUPS, MOCK_MESSAGES, MOCK_SHARES,
  MOCK_UPLOADS, MOCK_ADMIN_STATS, MOCK_ADMIN_USERS, MOCK_ACTIVITY_LOGS,
  MOCK_PENDING_QUESTIONS, MOCK_PENDING_UPLOADS, MOCK_USER, delay,
  MOCK_ANALYTICS, MOCK_STUDY_STREAK, MOCK_BOOKMARKS, MOCK_DOWNLOADS, MOCK_DOWNLOAD_STATS,
} from './mockData';

const IS_MOCK = import.meta.env.VITE_MOCK === 'true';

// ── Real axios instance ───────────────────────────────────────────────────────
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://10.225.222.66:8080/api/v1',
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

// ── Mock helper — wraps dummy data in axios-like response shape ───────────────
const mock = (data) => delay(350).then(() => ({ data: { success: true, data } }));

// ── Auth ──────────────────────────────────────────────────────────────────────
export const authAPI = IS_MOCK ? {
  signup: () => mock(null),
  signin: () => mock(null),
  signout: () => mock(null),
  me: () => mock(MOCK_USER),
  forgotPassword: () => mock({ message: 'Reset email sent' }),
} : {
  signup: (data) => api.post('/auth/signup', data),
  signin: (data) => api.post('/auth/signin', data),
  signout: () => api.post('/auth/signout'),
  me: () => api.get('/auth/me'),
  forgotPassword: (email) => api.post('/auth/password/reset', { email }),
};

// ── Data ─────────────────────────────────────────────────────────────────────
export const dataAPI = IS_MOCK ? {
  universities: () => mock(MOCK_UNIVERSITIES),
  faculties: (uniId) => mock(MOCK_FACULTIES[uniId] || []),
  departments: (facId) => mock(MOCK_DEPARTMENTS[facId] || []),
  courses: (deptId, level, semester) => {
    let list = MOCK_COURSES[deptId] || [];
    if (level) list = list.filter(c => c.level === level);
    if (semester) list = list.filter(c => c.semester === semester);
    return mock(list);
  },
  textbooks: () => mock([]),
  sessions: () => mock(['2024/2025', '2023/2024', '2022/2023', '2021/2022']),
} : {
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
export const questionsAPI = IS_MOCK ? {
  list: ({ courseCode } = {}) => {
    const list = courseCode
      ? MOCK_QUESTIONS.filter(q => q.course_code === courseCode)
      : MOCK_QUESTIONS;
    return mock(list);
  },
  get: (id) => mock(MOCK_QUESTIONS.find(q => q.id === id) || null),
  adminPending: () => mock(MOCK_PENDING_QUESTIONS),
  approve: (id) => mock({ id }),
  reject: (id) => mock({ id }),
} : {
  list: (params) => api.get('/questions', { params }),
  get: (id) => api.get(`/questions/${id}`),
  adminPending: () => api.get('/questions/admin/pending'),
  approve: (id) => api.post(`/questions/admin/${id}/approve`),
  reject: (id, reason) => api.post(`/questions/admin/${id}/reject`, { reason }),
};

// ── Lectures ─────────────────────────────────────────────────────────────────
export const lecturesAPI = IS_MOCK ? {
  list: () => mock(MOCK_LECTURES),
  get: (id) => mock(MOCK_LECTURES.find(l => l.id === id) || null),
  create: (data) => mock({ id: 'new-lec', ...data }),
  update: (id, data) => mock({ id, ...data }),
  delete: () => mock(null),
  process: (id) => mock({ id, status: 'processing' }),
} : {
  list: () => api.get('/lectures'),
  get: (id) => api.get(`/lectures/${id}`),
  create: (data) => api.post('/lectures', data),
  update: (id, data) => api.put(`/lectures/${id}`, data),
  delete: (id) => api.delete(`/lectures/${id}`),
  process: (id) => api.post(`/lectures/${id}/process`),
};

// ── AI ────────────────────────────────────────────────────────────────────────
export const aiAPI = IS_MOCK ? {
  chat: (lectureId, message) => mock({
    reply: `This is a mock AI response to: "${message}". In a real environment, this would be powered by Claude AI with context from your lectures and course materials.`,
    lectureId,
  }),
  recap: () => mock({ recap: 'Mock lecture recap: Key topics covered include process management, scheduling algorithms, and memory management.' }),
  getChatHistory: () => mock([]),
  clearChatHistory: () => mock(null),
} : {
  chat: (lectureId, message, history = []) => api.post('/ai/chat', { lectureId, message, history }),
  recap: (lectureId) => api.post('/ai/recap', { lectureId }),
  getChatHistory: (lectureId) => api.get(`/ai/chat-history/${lectureId}`),
  clearChatHistory: (lectureId) => api.delete(`/ai/chat-history/${lectureId}`),
};

// ── Shares ────────────────────────────────────────────────────────────────────
export const sharesAPI = IS_MOCK ? {
  create: (data) => mock({ code: 'NEW001', ...data }),
  getMyShares: () => mock(MOCK_SHARES.myShares),
  getSharedWithMe: () => mock(MOCK_SHARES.sharedWithMe),
  preview: (code) => mock({ code, resource_title: 'Shared Resource', resource_type: 'question' }),
  redeem: () => mock({ message: 'Redeemed successfully' }),
  deactivate: (id) => mock({ id }),
} : {
  create: (data) => api.post('/shares', data),
  getMyShares: () => api.get('/shares/my-shares'),
  getSharedWithMe: () => api.get('/shares/shared-with-me'),
  preview: (code) => api.get(`/shares/preview/${code}`),
  redeem: (code) => api.post('/shares/redeem', { code }),
  deactivate: (id) => api.put(`/shares/${id}/deactivate`),
};

// ── Uploads ───────────────────────────────────────────────────────────────────
export const uploadsAPI = IS_MOCK ? {
  getMyUploads: () => mock(MOCK_UPLOADS),
  adminPending: () => mock(MOCK_PENDING_UPLOADS),
  approve: (id) => mock({ id }),
  reject: (id) => mock({ id }),
} : {
  getMyUploads: () => api.get('/uploads/my-uploads'),
  adminPending: () => api.get('/uploads/admin/pending'),
  approve: (id) => api.post(`/uploads/admin/${id}/approve`),
  reject: (id, reason) => api.post(`/uploads/admin/${id}/reject`, { reason }),
};

// ── Users ─────────────────────────────────────────────────────────────────────
export const usersAPI = IS_MOCK ? {
  getProfile: () => mock(MOCK_USER.profile),
  updateProfile: (data) => mock({ ...MOCK_USER.profile, ...data }),
  getAll: () => mock(MOCK_ADMIN_USERS),
  updateRole: (id, role) => mock({ id, role }),
  suspend: (id) => mock({ id }),
  deleteAccount: () => mock(null),
} : {
  getProfile: () => api.get('/users/profile'),
  updateProfile: (data) => api.put('/users/profile', data),
  getAll: () => api.get('/users'),
  updateRole: (id, role) => api.put(`/users/${id}/role`, { role }),
  suspend: (id) => api.put(`/users/${id}/suspend`),
  deleteAccount: () => api.delete('/users/account'),
};

// ── Groups ────────────────────────────────────────────────────────────────────
const _mockGroups = [...MOCK_GROUPS];
export const groupsAPI = IS_MOCK ? {
  getMyGroups: () => mock(_mockGroups),
  create: (data) => {
    const g = { id: `grp-${Date.now()}`, ...data, member_count: 1, invite_code: Math.random().toString(36).slice(2, 8).toUpperCase(), created_at: new Date().toISOString() };
    _mockGroups.push(g);
    return mock(g);
  },
  join: () => mock({ message: 'Joined successfully' }),
  get: (id) => mock(_mockGroups.find(g => g.id === id) || null),
  getMessages: (id) => mock(MOCK_MESSAGES[id] || []),
  sendMessage: (id, content) => mock({ id: `m-${Date.now()}`, group_id: id, user_id: 'mock-user-001', sender_name: 'Demo Student', content, created_at: new Date().toISOString() }),
  leave: () => mock(null),
  deleteGroup: () => mock(null),
} : {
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
export const adminAPI = IS_MOCK ? {
  dashboard: () => mock(MOCK_ADMIN_STATS),
  activityLogs: () => mock(MOCK_ACTIVITY_LOGS),
  analytics: () => mock(MOCK_ANALYTICS),
} : {
  dashboard: () => api.get('/admin/dashboard'),
  activityLogs: (params) => api.get('/admin/activity-logs', { params }),
  analytics: () => api.get('/admin/analytics'),
};

// ── Streaks ───────────────────────────────────────────────────────────────────
export const streaksAPI = IS_MOCK ? {
  get: () => mock(MOCK_STUDY_STREAK),
} : {
  get: () => api.get('/streaks'),
};

// ── Bookmarks ─────────────────────────────────────────────────────────────────
export const bookmarksAPI = IS_MOCK ? {
  getAll: () => mock(MOCK_BOOKMARKS),
  add: (data) => mock({ id: `bm-${Date.now()}`, ...data, bookmarked_at: new Date().toISOString() }),
  remove: (id) => mock({ id }),
} : {
  getAll: () => api.get('/bookmarks'),
  add: (data) => api.post('/bookmarks', data),
  remove: (id) => api.delete(`/bookmarks/${id}`),
};

// ── Downloads ─────────────────────────────────────────────────────────────────
export const downloadsAPI = IS_MOCK ? {
  getAll: () => mock({ files: MOCK_DOWNLOADS, stats: MOCK_DOWNLOAD_STATS }),
  remove: (id) => mock({ id }),
} : {
  getAll: () => api.get('/downloads'),
  remove: (id) => api.delete(`/downloads/${id}`),
};

export default api;
