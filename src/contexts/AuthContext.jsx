import { createContext, useContext, useState, useEffect } from 'react';
import { authAPI } from '../services/api';

const AuthContext = createContext(null);

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};

// Normalize user object from backend into a consistent shape
function normalizeUser(userData) {
  if (!userData) return null;
  const profile = userData.profile || {};
  return {
    ...userData,
    onboardingCompleted: profile.onboarding_completed || false,
    role: profile.role || userData.role || 'user',
  };
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // On mount: restore session from localStorage, or handle OAuth callback hash
  useEffect(() => {

    // Check for OAuth callback tokens in URL hash (#access_token=...&type=...)
    const hash = window.location.hash.substring(1);
    if (hash.includes('access_token') && hash.includes('type=')) {
      const params = new URLSearchParams(hash);
      const accessToken = params.get('access_token');
      const refreshToken = params.get('refresh_token');
      const type = params.get('type');

      // Only handle provider callbacks (not password recovery — that's handled by ResetPassword page)
      if (accessToken && type !== 'recovery') {
        localStorage.setItem('token', accessToken);
        if (refreshToken) localStorage.setItem('refresh_token', refreshToken);
        // Clear hash from URL
        window.history.replaceState(null, '', window.location.pathname);
        authAPI.me()
          .then((res) => {
            const u = normalizeUser(res.data?.data?.user || res.data?.data || null);
            setUser(u);
          })
          .catch(() => {
            localStorage.removeItem('token');
            localStorage.removeItem('refresh_token');
          })
          .finally(() => setLoading(false));
        return;
      }
    }

    const token = localStorage.getItem('token');
    if (token) {
      authAPI.me()
        .then((res) => {
          const u = normalizeUser(res.data?.data?.user || res.data?.data || null);
          setUser(u);
        })
        .catch(() => {
          localStorage.removeItem('token');
          localStorage.removeItem('refresh_token');
        })
        .finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, []);

  const signup = async ({ fullName, email, password }) => {
    const res = await authAPI.signup({
      email,
      password,
      displayName: fullName,
      termsAccepted: true,
    });
    const payload = res.data?.data;
    localStorage.setItem('token', payload.session.access_token);
    if (payload.session.refresh_token) {
      localStorage.setItem('refresh_token', payload.session.refresh_token);
    }
    const u = normalizeUser(payload.user);
    setUser(u);
    return u;
  };

  // Verify OTP after signup — returns session
  const verifyOtp = async (email, token) => {
    const res = await authAPI.verifyOtp({ email, token });
    const payload = res.data?.data;
    localStorage.setItem('token', payload.session.access_token);
    if (payload.session.refresh_token) {
      localStorage.setItem('refresh_token', payload.session.refresh_token);
    }
    const u = normalizeUser(payload.user);
    setUser(u);
    return u;
  };

  const login = async (email, password) => {
    const res = await authAPI.signin({ email, password });
    const payload = res.data?.data;
    localStorage.setItem('token', payload.session.access_token);
    if (payload.session.refresh_token) {
      localStorage.setItem('refresh_token', payload.session.refresh_token);
    }
    const u = normalizeUser(payload.user);
    setUser(u);
    return u;
  };

  // Google sign-in — redirects the browser to Google
  const googleLogin = async () => {
    const redirectUrl = `${window.location.origin}/auth/callback`;
    const res = await authAPI.googleSignIn(redirectUrl);
    const url = res.data?.data?.url;
    if (url) window.location.href = url;
  };

  const logout = async () => {
    try { await authAPI.signout(); } catch { /* ignore */ }
    localStorage.removeItem('token');
    localStorage.removeItem('refresh_token');
    setUser(null);
  };

  const refreshUser = async () => {
    try {
      const res = await authAPI.me();
      const u = normalizeUser(res.data?.data?.user || res.data?.data || null);
      setUser(u);
      return u;
    } catch { return user; }
  };

  const isAdmin = user?.role === 'admin' || user?.role === 'super_admin' ||
    user?.profile?.role === 'admin' || user?.profile?.role === 'super_admin';

  return (
    <AuthContext.Provider value={{
      user, loading, login, signup, verifyOtp, googleLogin, logout, refreshUser,
      isAuthenticated: !!user, isAdmin,
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContext;
