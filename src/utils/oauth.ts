/**
 * OAuth 2.0 Helper Functions
 * Refactored to use Supabase Auth native methods
 */
import { supabase } from '@/db/supabase';

/**
 * Initiate Google OAuth flow
 */
export async function signInWithGoogle(): Promise<{ error: Error | null }> {
  try {
    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: `${window.location.origin}/auth/callback`,
      },
    });
    if (error) throw error;
    return { error: null };
  } catch (error) {
    return { error: error as Error };
  }
}

/**
 * Initiate Apple OAuth flow
 */
export async function signInWithApple(): Promise<{ error: Error | null }> {
  try {
    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'apple',
      options: {
        redirectTo: `${window.location.origin}/auth/callback`,
      },
    });
    if (error) throw error;
    return { error: null };
  } catch (error) {
    return { error: error as Error };
  }
}

/**
 * Extract OAuth callback parameters from URL
 * Note: Supabase handles most of this automatically via onAuthStateChange
 * but this utility can still be used for manual inspection.
 */
export function getOAuthCallbackParams(): {
  provider: 'google' | 'apple' | null;
  error?: string;
} {
  const params = new URLSearchParams(window.location.search);
  const error = params.get('error_description') || params.get('error');

  if (error) {
    return {
      provider: null,
      error: error === 'access_denied' ? 'You cancelled the sign-in. Please try again.' : error,
    };
  }

  // Provider can be determined from the session after callback
  return { provider: null };
}
