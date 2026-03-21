import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { FullPageSpinner } from './LoadingSpinner';
import { getUserProfile, getCurrentUserEmail } from '../../utils/userStorage';

const ProtectedRoute = ({ children, requireOnboarding = true }) => {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return <FullPageSpinner />;
  }

  if (!user) {
    return <Navigate to="/" state={{ from: location }} replace />;
  }

  // Check if user has completed onboarding from multi-user storage
  const userProfile = getUserProfile();

  // Also check legacy storage as fallback
  const legacyUser = JSON.parse(localStorage.getItem('user') || '{}');

  const hasCompletedOnboarding =
    userProfile?.onboardingCompleted === true ||
    legacyUser?.onboardingCompleted === true;

  // If onboarding is required and not completed, redirect to onboarding
  // Unless we're already on the onboarding page
  if (requireOnboarding && !hasCompletedOnboarding && location.pathname !== '/onboarding') {
    return <Navigate to="/onboarding" state={{ from: location }} replace />;
  }

  // If user has completed onboarding and is on onboarding page, redirect to my-courses
  if (hasCompletedOnboarding && location.pathname === '/onboarding') {
    return <Navigate to="/my-courses" replace />;
  }

  return children;
};

export default ProtectedRoute;
