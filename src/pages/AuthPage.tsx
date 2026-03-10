import { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import AuthModal from '@/components/auth/AuthModal';
import { useAuth } from '@/context/AuthContext';

/**
 * AuthPage - Standalone authentication page
 * This page renders the AuthModal in a full-page layout
 * Used for redirect-based auth flows (e.g., after OAuth errors)
 */
export default function AuthPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useAuth();
  const [isOpen, setIsOpen] = useState(true);
  
  // Get error from location state (passed from AuthCallbackPage)
  const errorMessage = location.state?.error;

  // If user is already authenticated, redirect to home
  useEffect(() => {
    if (user) {
      navigate('/', { replace: true });
    }
  }, [user, navigate]);

  const handleOpenChange = (open: boolean) => {
    setIsOpen(open);
    // If modal is closed and no user, navigate home
    if (!open && !user) {
      navigate('/', { replace: true });
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background via-accent/5 to-background p-4">
      <div className="w-full max-w-md">
        {/* Show error message if present */}
        {errorMessage && (
          <div className="mb-4 p-4 bg-destructive/10 border border-destructive/20 rounded-lg text-destructive text-sm">
            {errorMessage}
          </div>
        )}
        
        {/* Auth Modal - always open on this page */}
        <AuthModal 
          open={isOpen} 
          onOpenChange={handleOpenChange}
          defaultTab="signin"
        />
      </div>
    </div>
  );
}
