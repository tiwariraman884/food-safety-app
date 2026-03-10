import { useState, useCallback } from 'react';
import { supabase } from '@/db/supabase';

interface UsePasswordResetReturn {
  forgotPassword: (email: string) => Promise<{ error: Error | null; message?: string }>;
  loading: boolean;
}

export function usePasswordReset(): UsePasswordResetReturn {
  const [loading, setLoading] = useState(false);

  const forgotPassword = useCallback(async (email: string): Promise<{ error: Error | null; message?: string }> => {
    setLoading(true);
    try {
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/auth/reset-password`,
      });

      if (error) {
        return { error };
      }

      return {
        error: null,
        message: 'Password reset instructions have been sent to your email'
      };
    } catch (err) {
      return { error: err as Error };
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    forgotPassword,
    loading,
  };
}
