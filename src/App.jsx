import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import { AuthProvider, useAuth } from './contexts/AuthContext';

// Auth + landing
import Home from './pages/Home';
import Login from './pages/Login';
import Onboarding from './pages/Onboarding';

// Main app
import MyCourses from './pages/MyCourses';
import Browse from './pages/Browse';
import CoursePage from './pages/CoursePage';
import Lectures from './pages/Lectures';
import LecturePage from './pages/LecturePage';
import AIChat from './pages/AIChat';
import StudyGroups from './pages/StudyGroups';
import StudyGroupChat from './pages/StudyGroupChat';
import Sharing from './pages/Sharing';
import Uploads from './pages/Uploads';
import Profile from './pages/Profile';
import Settings from './pages/Settings';

// Admin
import AdminDashboard from './pages/admin/Dashboard';
import AdminUsers from './pages/admin/Users';
import AdminQuestions from './pages/admin/Questions';
import AdminUploads from './pages/admin/Uploads';
import Analytics from './pages/admin/Analytics';

// Extra features
import StudyStreaks from './pages/StudyStreaks';
import Bookmarks from './pages/Bookmarks';
import Downloads from './pages/Downloads';
import RepeatedQuestions from './pages/RepeatedQuestions';

// Legal
import Terms from './pages/legal/Terms';
import Privacy from './pages/legal/Privacy';

// Auth flows
import ResetPassword from './pages/ResetPassword';

const Spinner = () => (
  <div className="min-h-screen flex items-center justify-center bg-neutral-light">
    <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin" />
  </div>
);

const ProtectedRoute = ({ children, adminOnly = false }) => {
  const { isAuthenticated, isAdmin, loading, user } = useAuth();
  if (loading) return <Spinner />;
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  if (adminOnly && !isAdmin) return <Navigate to="/my-courses" replace />;
  if (!user?.onboardingCompleted && window.location.pathname !== '/onboarding') {
    return <Navigate to="/onboarding" replace />;
  }
  return children;
};

const GuestRoute = ({ children }) => {
  const { isAuthenticated, loading, user } = useAuth();
  if (loading) return <Spinner />;
  if (isAuthenticated) {
    return <Navigate to={user?.onboardingCompleted ? '/my-courses' : '/onboarding'} replace />;
  }
  return children;
};

function AppRoutes() {
  return (
    <Routes>
      {/* Public */}
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<GuestRoute><Login /></GuestRoute>} />
      <Route path="/reset-password" element={<ResetPassword />} />
      <Route path="/legal/terms" element={<Terms />} />
      <Route path="/legal/privacy" element={<Privacy />} />

      {/* Onboarding */}
      <Route path="/onboarding" element={<ProtectedRoute><Onboarding /></ProtectedRoute>} />

      {/* App */}
      <Route path="/my-courses" element={<ProtectedRoute><MyCourses /></ProtectedRoute>} />
      <Route path="/browse" element={<ProtectedRoute><Browse /></ProtectedRoute>} />
      <Route path="/course/:courseCode" element={<ProtectedRoute><CoursePage /></ProtectedRoute>} />
      <Route path="/lectures" element={<ProtectedRoute><Lectures /></ProtectedRoute>} />
      <Route path="/lectures/:id" element={<ProtectedRoute><LecturePage /></ProtectedRoute>} />
      <Route path="/ai-chat" element={<ProtectedRoute><AIChat /></ProtectedRoute>} />
      <Route path="/groups" element={<ProtectedRoute><StudyGroups /></ProtectedRoute>} />
      <Route path="/groups/:id" element={<ProtectedRoute><StudyGroupChat /></ProtectedRoute>} />
      <Route path="/sharing" element={<ProtectedRoute><Sharing /></ProtectedRoute>} />
      <Route path="/uploads" element={<ProtectedRoute><Uploads /></ProtectedRoute>} />
      <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
      <Route path="/settings" element={<ProtectedRoute><Settings /></ProtectedRoute>} />

      {/* Extra features */}
      <Route path="/streaks" element={<ProtectedRoute><StudyStreaks /></ProtectedRoute>} />
      <Route path="/bookmarks" element={<ProtectedRoute><Bookmarks /></ProtectedRoute>} />
      <Route path="/downloads" element={<ProtectedRoute><Downloads /></ProtectedRoute>} />
      <Route path="/course/:courseCode/analysis" element={<ProtectedRoute><RepeatedQuestions /></ProtectedRoute>} />

      {/* Admin */}
      <Route path="/admin" element={<ProtectedRoute adminOnly><AdminDashboard /></ProtectedRoute>} />
      <Route path="/admin/users" element={<ProtectedRoute adminOnly><AdminUsers /></ProtectedRoute>} />
      <Route path="/admin/questions" element={<ProtectedRoute adminOnly><AdminQuestions /></ProtectedRoute>} />
      <Route path="/admin/uploads" element={<ProtectedRoute adminOnly><AdminUploads /></ProtectedRoute>} />
      <Route path="/admin/analytics" element={<ProtectedRoute adminOnly><Analytics /></ProtectedRoute>} />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AppRoutes />
        <ToastContainer position="top-right" autoClose={3000} hideProgressBar newestOnTop closeOnClick pauseOnHover theme="light" />
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
