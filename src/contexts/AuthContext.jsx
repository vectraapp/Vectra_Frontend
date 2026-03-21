import { createContext, useContext, useState, useEffect } from 'react';
import { authAPI } from '../services/api';
import { MOCK_USER, MOCK_ADMIN, delay } from '../services/mockData';

const IS_MOCK = import.meta.env.VITE_MOCK === 'true';

const AuthContext = createContext(null);

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (IS_MOCK) {
      const stored = localStorage.getItem('mock_user');
      if (stored) setUser(JSON.parse(stored));
      setLoading(false);
      return;
    }
    const token = localStorage.getItem('token');
    if (token) {
      authAPI.me()
        .then((res) => setUser(res.data?.data || res.data?.user || null))
        .catch(() => {
          localStorage.removeItem('token');
          localStorage.removeItem('user');
        })
        .finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, []);

  const signup = async ({ fullName, email, password }) => {
    if (IS_MOCK) {
      await delay(600);
      const u = { ...MOCK_USER, email, profile: { ...MOCK_USER.profile, display_name: fullName, email } };
      localStorage.setItem('mock_user', JSON.stringify(u));
      setUser(u);
      return u;
    }
    const res = await authAPI.signup({ fullName, email, password });
    const payload = res.data?.data || res.data;
    localStorage.setItem('token', payload.token);
    localStorage.setItem('user', JSON.stringify(payload.user));
    setUser(payload.user);
    return payload.user;
  };

  const login = async (email, password) => {
    if (IS_MOCK) {
      await delay(600);
      // admin@vectra.app → admin, anything else → student
      const u = email === 'admin@vectra.app' ? MOCK_ADMIN : { ...MOCK_USER, email, profile: { ...MOCK_USER.profile, email } };
      localStorage.setItem('mock_user', JSON.stringify(u));
      setUser(u);
      return u;
    }
    const res = await authAPI.signin({ email, password });
    const payload = res.data?.data || res.data;
    localStorage.setItem('token', payload.token);
    localStorage.setItem('user', JSON.stringify(payload.user));
    setUser(payload.user);
    return payload.user;
  };

  const logout = async () => {
    if (IS_MOCK) {
      localStorage.removeItem('mock_user');
      setUser(null);
      return;
    }
    try { await authAPI.signout(); } catch { /* ignore */ }
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
  };

  const refreshUser = async () => {
    if (IS_MOCK) return user;
    try {
      const res = await authAPI.me();
      const u = res.data?.data || res.data?.user || null;
      setUser(u);
      return u;
    } catch { return user; }
  };

  const isAdmin = user?.role === 'admin' || user?.role === 'super_admin' ||
    user?.profile?.role === 'admin' || user?.profile?.role === 'super_admin';

  return (
    <AuthContext.Provider value={{ user, loading, login, signup, logout, refreshUser, isAuthenticated: !!user, isAdmin }}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContext;
