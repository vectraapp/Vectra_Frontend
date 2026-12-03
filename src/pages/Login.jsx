import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  FiMail,
  FiLock,
  FiEye,
  FiEyeOff,
  FiAlertCircle,
  FiArrowLeft,
  FiUser,
  FiCheckCircle,
} from 'react-icons/fi';
import { toast } from 'react-toastify';
import { useAuth } from '../contexts/AuthContext';
import { authAPI } from '../services/api';

const TAB_SIGNIN = 'signin';
const TAB_SIGNUP = 'signup';
const TAB_FORGOT = 'forgot';

/* ─── Reusable field wrapper ─────────────────────────────────────── */
const FieldIcon = ({ icon: Icon }) => (
  <div className="absolute left-4 top-1/2 -translate-y-1/2 w-9 h-9 bg-gray-100 rounded-lg flex items-center justify-center pointer-events-none">
    <Icon className="text-gray-400" size={17} />
  </div>
);

/* ─── Error banner ───────────────────────────────────────────────── */
const ErrorBanner = ({ message }) =>
  message ? (
    <div className="flex items-center gap-3 p-4 bg-red-50 border border-red-100 rounded-xl text-red-600 text-sm">
      <FiAlertCircle className="flex-shrink-0" size={18} />
      {message}
    </div>
  ) : null;

/* ─── Google button ──────────────────────────────────────────────── */
const GoogleButton = () => {
  const { googleLogin } = useAuth();
  const [loading, setLoading] = useState(false);

  const handleClick = async () => {
    setLoading(true);
    try {
      await googleLogin();
    } catch {
      setLoading(false);
    }
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={loading}
      className="w-full flex items-center justify-center gap-3 py-3.5 px-4 border border-gray-200 rounded-xl bg-white hover:bg-gray-50 transition-colors disabled:opacity-60 text-sm font-semibold text-gray-700 shadow-sm"
    >
      {loading ? (
        <svg className="animate-spin h-5 w-5 text-gray-400" viewBox="0 0 24 24" fill="none">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
        </svg>
      ) : (
        <svg width="18" height="18" viewBox="0 0 48 48">
          <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/>
          <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/>
          <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/>
          <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/>
        </svg>
      )}
      Continue with Google
    </button>
  );
};

/* ─── Submit button ──────────────────────────────────────────────── */
const SubmitBtn = ({ loading, children }) => (
  <button
    type="submit"
    disabled={loading}
    className="w-full bg-accent text-white py-4 rounded-xl font-semibold hover:bg-accent/90 active:bg-accent/80 transition-colors disabled:opacity-50 flex items-center justify-center shadow-md"
  >
    {loading ? (
      <svg className="animate-spin h-5 w-5 text-white" viewBox="0 0 24 24" fill="none">
        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
      </svg>
    ) : (
      children
    )}
  </button>
);

/* ══════════════════════════════════════════════════════════════════ */
/*  Sign In Tab                                                        */
/* ══════════════════════════════════════════════════════════════════ */
const SignInTab = ({ onSwitchTab }) => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!email.trim() || !password) {
      setError('Please fill in all fields.');
      return;
    }
    setLoading(true);
    try {
      const user = await login(email.trim(), password);
      toast.success('Welcome back!');
      const role = user?.role || user?.profile?.role;
      if (role === 'admin' || role === 'super_admin') {
        navigate('/admin', { replace: true });
      } else {
        navigate(user?.onboardingCompleted ? '/my-courses' : '/onboarding', { replace: true });
      }
    } catch (err) {
      setError(err?.response?.data?.message || err.message || 'Invalid email or password.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <ErrorBanner message={error} />

      {/* Email */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">Email Address</label>
        <div className="relative">
          <FieldIcon icon={FiMail} />
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            autoComplete="email"
            className="w-full pl-16 pr-4 py-4 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all bg-gray-50 focus:bg-white text-sm"
          />
        </div>
      </div>

      {/* Password */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <label className="text-sm font-semibold text-gray-700">Password</label>
          <button
            type="button"
            onClick={() => onSwitchTab(TAB_FORGOT)}
            className="text-xs font-medium text-accent hover:underline"
          >
            Forgot password?
          </button>
        </div>
        <div className="relative">
          <FieldIcon icon={FiLock} />
          <input
            type={showPw ? 'text' : 'password'}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
            autoComplete="current-password"
            className="w-full pl-16 pr-12 py-4 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all bg-gray-50 focus:bg-white text-sm"
          />
          <button
            type="button"
            onClick={() => setShowPw((v) => !v)}
            className="absolute right-4 top-1/2 -translate-y-1/2 p-1.5 text-gray-400 hover:text-primary transition-colors"
          >
            {showPw ? <FiEyeOff size={18} /> : <FiEye size={18} />}
          </button>
        </div>
      </div>

      <SubmitBtn loading={loading}>Sign In</SubmitBtn>

      {/* Divider */}
      <div className="flex items-center gap-3 my-1">
        <div className="flex-1 h-px bg-gray-200" />
        <span className="text-xs text-gray-400 font-medium">or</span>
        <div className="flex-1 h-px bg-gray-200" />
      </div>

      <GoogleButton />

      <p className="text-center text-sm text-gray-500">
        No account?{' '}
        <button
          type="button"
          onClick={() => onSwitchTab(TAB_SIGNUP)}
          className="text-accent font-semibold hover:underline"
        >
          Create one
        </button>
      </p>
    </form>
  );
};

/* ══════════════════════════════════════════════════════════════════ */
/*  Sign Up Tab                                                        */
/* ══════════════════════════════════════════════════════════════════ */
const SignUpTab = ({ onSwitchTab }) => {
  const navigate = useNavigate();
  const { signup } = useAuth();
  const [form, setForm] = useState({ fullName: '', email: '', password: '', confirmPassword: '' });
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const set = (field) => (e) => setForm((prev) => ({ ...prev, [field]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    const { fullName, email, password, confirmPassword } = form;
    if (!fullName.trim() || !email.trim() || !password || !confirmPassword) {
      setError('Please fill in all fields.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }
    setLoading(true);
    try {
      await signup({ fullName: fullName.trim(), email: email.trim(), password });
      toast.success('Account created! Let\'s set up your profile.');
      navigate('/onboarding', { replace: true });
    } catch (err) {
      setError(err?.response?.data?.message || err.message || 'Sign up failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <ErrorBanner message={error} />

      {/* Full Name */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">Full Name</label>
        <div className="relative">
          <FieldIcon icon={FiUser} />
          <input
            type="text"
            value={form.fullName}
            onChange={set('fullName')}
            placeholder="Your full name"
            autoComplete="name"
            className="w-full pl-16 pr-4 py-4 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all bg-gray-50 focus:bg-white text-sm"
          />
        </div>
      </div>

      {/* Email */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">Email Address</label>
        <div className="relative">
          <FieldIcon icon={FiMail} />
          <input
            type="email"
            value={form.email}
            onChange={set('email')}
            placeholder="Enter your email"
            autoComplete="email"
            className="w-full pl-16 pr-4 py-4 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all bg-gray-50 focus:bg-white text-sm"
          />
        </div>
      </div>

      {/* Password */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">Password</label>
        <div className="relative">
          <FieldIcon icon={FiLock} />
          <input
            type={showPw ? 'text' : 'password'}
            value={form.password}
            onChange={set('password')}
            placeholder="At least 6 characters"
            autoComplete="new-password"
            className="w-full pl-16 pr-12 py-4 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all bg-gray-50 focus:bg-white text-sm"
          />
          <button
            type="button"
            onClick={() => setShowPw((v) => !v)}
            className="absolute right-4 top-1/2 -translate-y-1/2 p-1.5 text-gray-400 hover:text-primary transition-colors"
          >
            {showPw ? <FiEyeOff size={18} /> : <FiEye size={18} />}
          </button>
        </div>
      </div>

      {/* Confirm Password */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">Confirm Password</label>
        <div className="relative">
          <FieldIcon icon={FiLock} />
          <input
            type={showPw ? 'text' : 'password'}
            value={form.confirmPassword}
            onChange={set('confirmPassword')}
            placeholder="Re-enter your password"
            autoComplete="new-password"
            className="w-full pl-16 pr-4 py-4 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all bg-gray-50 focus:bg-white text-sm"
          />
        </div>
      </div>

      <SubmitBtn loading={loading}>Create Account</SubmitBtn>

      {/* Divider */}
      <div className="flex items-center gap-3 my-1">
        <div className="flex-1 h-px bg-gray-200" />
        <span className="text-xs text-gray-400 font-medium">or</span>
        <div className="flex-1 h-px bg-gray-200" />
      </div>

      <GoogleButton />

      <p className="text-center text-sm text-gray-500">
        Already have an account?{' '}
        <button
          type="button"
          onClick={() => onSwitchTab(TAB_SIGNIN)}
          className="text-accent font-semibold hover:underline"
        >
          Sign in
        </button>
      </p>
    </form>
  );
};

/* ══════════════════════════════════════════════════════════════════ */
/*  Forgot Password Tab                                                */
/* ══════════════════════════════════════════════════════════════════ */
const ForgotTab = ({ onSwitchTab }) => {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!email.trim()) {
      setError('Please enter your email address.');
      return;
    }
    setLoading(true);
    try {
      await authAPI.forgotPassword(email.trim());
      setSent(true);
    } catch (err) {
      setError(err?.response?.data?.message || err.message || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (sent) {
    return (
      <div className="text-center space-y-4">
        <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto">
          <FiCheckCircle className="text-accent" size={32} />
        </div>
        <h3 className="text-lg font-bold text-gray-800">Check your inbox</h3>
        <p className="text-sm text-gray-500 leading-relaxed">
          We sent a password reset link to <span className="font-semibold text-gray-700">{email}</span>.
          Check your email and follow the instructions.
        </p>
        <button
          onClick={() => onSwitchTab(TAB_SIGNIN)}
          className="w-full bg-accent text-white py-4 rounded-xl font-semibold hover:bg-accent/90 transition-colors mt-2"
        >
          Back to Sign In
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="text-center mb-2">
        <p className="text-sm text-gray-500 leading-relaxed">
          Enter your email address and we will send you a link to reset your password.
        </p>
      </div>

      <ErrorBanner message={error} />

      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">Email Address</label>
        <div className="relative">
          <FieldIcon icon={FiMail} />
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            autoComplete="email"
            className="w-full pl-16 pr-4 py-4 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all bg-gray-50 focus:bg-white text-sm"
          />
        </div>
      </div>

      <SubmitBtn loading={loading}>Send Reset Link</SubmitBtn>

      <p className="text-center text-sm text-gray-500">
        Remembered it?{' '}
        <button
          type="button"
          onClick={() => onSwitchTab(TAB_SIGNIN)}
          className="text-accent font-semibold hover:underline"
        >
          Sign in
        </button>
      </p>
    </form>
  );
};

/* ══════════════════════════════════════════════════════════════════ */
/*  Tab switcher                                                       */
/* ══════════════════════════════════════════════════════════════════ */
const TABS = [
  { id: TAB_SIGNIN, label: 'Sign In' },
  { id: TAB_SIGNUP, label: 'Sign Up' },
  { id: TAB_FORGOT, label: 'Forgot' },
];

/* ══════════════════════════════════════════════════════════════════ */
/*  Main Login Page                                                    */
/* ══════════════════════════════════════════════════════════════════ */
const Login = () => {
  const [activeTab, setActiveTab] = useState(TAB_SIGNIN);

  const headings = {
    [TAB_SIGNIN]: { title: 'Welcome Back', subtitle: 'Sign in to access your account' },
    [TAB_SIGNUP]: { title: 'Create Account', subtitle: 'Join thousands of Nigerian students' },
    [TAB_FORGOT]: { title: 'Reset Password', subtitle: 'We will help you get back in' },
  };

  const { title, subtitle } = headings[activeTab];

  return (
    <div className="min-h-screen bg-primary flex flex-col">
      {/* Header bar */}
      <div className="p-4 md:p-6">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link
            to="/"
            className="flex items-center gap-2 text-white/80 hover:text-white transition-colors text-sm font-medium"
          >
            <FiArrowLeft size={18} />
            Back to Home
          </Link>
          <Link to="/" className="text-xl font-bold text-white tracking-tight">
            Vectra
          </Link>
        </div>
      </div>

      {/* Card area */}
      <div className="flex-1 flex items-center justify-center p-4 pb-12">
        <div className="w-full max-w-md">
          {/* White card */}
          <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
            {/* Card header (gradient) */}
            <div className="bg-primary px-8 pt-8 pb-6 text-center">
              <div className="w-14 h-14 bg-white/15 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <FiUser className="text-white" size={26} />
              </div>
              <h1 className="text-2xl font-bold text-white">{title}</h1>
              <p className="text-white/70 text-sm mt-1">{subtitle}</p>
            </div>

            {/* Tab switcher */}
            <div className="flex bg-gray-100 mx-6 mt-6 rounded-xl p-1 gap-1">
              {TABS.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex-1 py-2.5 rounded-lg text-sm font-semibold transition-all ${
                    activeTab === tab.id
                      ? 'bg-white text-primary shadow-sm'
                      : 'text-gray-400 hover:text-gray-600'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Tab content */}
            <div className="p-6 md:p-8">
              {activeTab === TAB_SIGNIN && <SignInTab onSwitchTab={setActiveTab} />}
              {activeTab === TAB_SIGNUP && <SignUpTab onSwitchTab={setActiveTab} />}
              {activeTab === TAB_FORGOT && <ForgotTab onSwitchTab={setActiveTab} />}
            </div>
          </div>

          {/* Footer note */}
          <p className="text-center text-white/50 text-xs mt-6">
            By using Vectra you agree to our{' '}
            <a href="#" className="underline hover:text-white/80">Terms</a>{' '}
            and{' '}
            <a href="#" className="underline hover:text-white/80">Privacy Policy</a>.
          </p>
        </div>
      </div>

      {/* Decorative blobs */}
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-white/5 rounded-full blur-3xl -translate-x-1/2 translate-y-1/2" />
      </div>
    </div>
  );
};

export default Login;
