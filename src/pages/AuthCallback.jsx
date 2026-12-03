import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

// This page handles the redirect after Google OAuth.
// Supabase redirects here with #access_token=... in the URL.
// AuthContext reads the hash on mount and sets the user automatically.
// This page just waits and then navigates based on auth state.
export default function AuthCallback() {
  const navigate = useNavigate();
  const { user, loading } = useAuth();

  useEffect(() => {
    if (!loading) {
      if (user) {
        navigate(user.onboardingCompleted ? '/my-courses' : '/onboarding', { replace: true });
      } else {
        // Something went wrong
        navigate('/login', { replace: true });
      }
    }
  }, [user, loading, navigate]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 gap-4">
      <div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin" />
      <p className="text-gray-500 text-sm">Signing you in...</p>
    </div>
  );
}
