import { createContext, useContext, useEffect, useState, useCallback, useRef, ReactNode } from 'react';
import { User, Session, Provider } from '@supabase/supabase-js';
import { supabase } from '@/db/supabase';

// Constants for timeouts and configuration
const AUTH_TIMEOUT = 30000; // 30 seconds for auth operations

interface Profile {
  id: string;
  email: string | null;
  username: string | null;
  role: 'user' | 'admin';
  profile_photo_url: string | null;
  created_at: string;
  updated_at: string;
}

interface AuthContextType {
  user: User | null;
  profile: Profile | null;
  session: Session | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<{ error: Error | null }>;
  signUp: (email: string, password: string, fullName?: string) => Promise<{ error: Error | null }>;
  signInWithGoogle: () => Promise<{ error: Error | null }>;
  signInWithApple: () => Promise<{ error: Error | null }>;
  signOut: () => Promise<void>;
  refreshProfile: () => Promise<void>;
  isAdmin: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Helper function to create a promise with timeout
function withTimeout<T>(promise: Promise<T>, timeoutMs: number, errorMessage: string): Promise<T> {
  return Promise.race([
    promise,
    new Promise<T>((_, reject) => {
      setTimeout(() => reject(new Error(errorMessage)), timeoutMs);
    }),
  ]);
}

function sanitizeUsername(value: string): string {
  return value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9_]/g, '_')
    .replace(/_+/g, '_')
    .replace(/^_+|_+$/g, '');
}

function authUserToProfile(authUser: User): Profile {
  const metadataUsername = typeof authUser.user_metadata?.username === 'string'
    ? authUser.user_metadata.username
    : '';
  const emailPrefix = authUser.email?.split('@')[0] || 'user';
  const username = sanitizeUsername(metadataUsername || emailPrefix) || `user_${authUser.id.slice(0, 8)}`;
  const metadataPhoto = typeof authUser.user_metadata?.profile_photo_url === 'string'
    ? authUser.user_metadata.profile_photo_url
    : null;

  return {
    id: authUser.id,
    email: authUser.email ?? null,
    username,
    role: 'user',
    profile_photo_url: metadataPhoto,
    created_at: authUser.created_at,
    updated_at: authUser.updated_at ?? authUser.created_at,
  };
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);
  
  // Track auth listener for cleanup
  const authListenerRef = useRef<{ subscription: { unsubscribe: () => void } } | null>(null);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (authListenerRef.current) {
        authListenerRef.current.subscription.unsubscribe();
      }
    };
  }, []);

  // Fetch profile function
  const fetchProfile = useCallback(async (userId: string) => {
    try {
      const profileQuery = supabase
        .from('profiles')
        .select('*')
        .eq('id', userId)
        .maybeSingle();

      const result = await withTimeout(
        Promise.resolve(profileQuery),
        AUTH_TIMEOUT,
        'Failed to fetch profile - request timed out'
      ) as Awaited<typeof profileQuery>;

      if (result.error) {
        throw result.error;
      }

      // Create missing profile rows for OAuth users or legacy accounts.
      const {
        data: { user: authUser },
        error: userError,
      } = await withTimeout(
        supabase.auth.getUser(),
        AUTH_TIMEOUT,
        'Failed to fetch authenticated user for profile sync'
      );

      if (userError) {
        throw userError;
      }

      if (!authUser || authUser.id !== userId) {
        setProfile(null);
        return;
      }

      const fallbackProfile = authUserToProfile(authUser);

      if (result.data) {
        setProfile({
          ...result.data,
          email: result.data.email ?? fallbackProfile.email,
          username: result.data.username ?? fallbackProfile.username,
          profile_photo_url: result.data.profile_photo_url ?? fallbackProfile.profile_photo_url,
        });
        return;
      }

      const metadataUsername = typeof authUser.user_metadata?.username === 'string'
        ? authUser.user_metadata.username
        : '';
      const emailPrefix = authUser.email?.split('@')[0] || 'user';
      const baseUsername = sanitizeUsername(metadataUsername || emailPrefix) || `user_${authUser.id.slice(0, 8)}`;
      const fallbackUsername = `${baseUsername}_${authUser.id.slice(0, 6)}`;
      const usernameCandidates = [baseUsername, fallbackUsername];

      let syncedProfile: Profile | null = null;

      for (const candidate of usernameCandidates) {
        const upsertQuery = supabase
          .from('profiles')
          .upsert(
            {
              id: authUser.id,
              email: authUser.email ?? null,
              username: candidate,
            },
            { onConflict: 'id' }
          )
          .select('*')
          .single();

        const upsertResult = await withTimeout(
          Promise.resolve(upsertQuery),
          AUTH_TIMEOUT,
          'Failed to create profile - request timed out'
        ) as Awaited<typeof upsertQuery>;

        if (!upsertResult.error) {
          syncedProfile = upsertResult.data;
          break;
        }

        // Retry once with fallback username when unique username conflict occurs.
        if (upsertResult.error.code !== '23505') {
          throw upsertResult.error;
        }
      }

      if (!syncedProfile) {
        setProfile(fallbackProfile);
        return;
      }

      setProfile(syncedProfile);
    } catch (error) {
      console.error('Error fetching profile:', error);
      try {
        const {
          data: { user: authUser },
        } = await supabase.auth.getUser();

        if (authUser) {
          setProfile(authUserToProfile(authUser));
        } else {
          setProfile(null);
        }
      } catch {
        setProfile(null);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  // Initialize auth state
  useEffect(() => {
    let isMounted = true;

    const initAuth = async () => {
      try {
        const result = await withTimeout(
          supabase.auth.getSession(),
          AUTH_TIMEOUT,
          'Failed to get session - request timed out'
        );

        if (!isMounted) return;

        if (result.error) {
          console.error('Error getting initial session:', result.error);
          setLoading(false);
          return;
        }

        setSession(result.data.session);
        setUser(result.data.session?.user ?? null);
        
        if (result.data.session?.user) {
          await fetchProfile(result.data.session.user.id);
        } else {
          setLoading(false);
        }
      } catch (err) {
        if (!isMounted) return;
        console.error('Failed to initialize auth:', err);
        setLoading(false);
      }
    };

    initAuth();

    // Set up auth state change listener
    const { data: authListener } = supabase.auth.onAuthStateChange(async (_event, newSession) => {
      if (!isMounted) return;

      setSession(newSession);
      setUser(newSession?.user ?? null);
      
      if (newSession?.user) {
        await fetchProfile(newSession.user.id);
      } else {
        setProfile(null);
        setLoading(false);
      }
    });

    authListenerRef.current = authListener;

    return () => {
      isMounted = false;
      authListener.subscription.unsubscribe();
    };
  }, [fetchProfile]);

  const signIn = async (email: string, password: string) => {
    try {
      // Validate email format
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return { error: new Error('Please enter a valid email address') };
      }

      const result = await withTimeout(
        supabase.auth.signInWithPassword({ email, password }),
        AUTH_TIMEOUT,
        'Sign in request timed out. Please try again.'
      );

      if (result.error) return { error: result.error };
      return { error: null };
    } catch (error) {
      return { error: error instanceof Error ? error : new Error('An unexpected error occurred during sign in') };
    }
  };

  const signUp = async (email: string, password: string, fullName?: string) => {
    try {
      // Validate email format
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return { error: new Error('Please enter a valid email address') };
      }

      // Validate password length
      if (password.length < 6) {
        return { error: new Error('Password must be at least 6 characters long') };
      }

      const result = await withTimeout(
        supabase.auth.signUp({
          email,
          password,
          options: {
            data: { full_name: fullName || '' },
          },
        }),
        AUTH_TIMEOUT,
        'Sign up request timed out. Please try again.'
      );

      if (result.error) return { error: result.error };
      return { error: null };
    } catch (error) {
      return { error: error instanceof Error ? error : new Error('An unexpected error occurred during sign up') };
    }
  };

  // Generic OAuth sign in function
  const signInWithOAuth = async (provider: Provider): Promise<{ error: Error | null }> => {
    try {
      const result = await withTimeout(
        supabase.auth.signInWithOAuth({
        provider,
        options: {
          redirectTo: `${window.location.origin}/auth/callback`,
        },
        }),
        AUTH_TIMEOUT,
        `${provider} sign in request timed out. Please try again.`
      );

      if (result.error) return { error: result.error };
      return { error: null };
    } catch (error) {
      return {
        error: error instanceof Error ? error : new Error(`Failed to initiate ${provider} sign in`),
      };
    }
  };

  const signInWithGoogle = () => signInWithOAuth('google');
  const signInWithApple = () => signInWithOAuth('apple');

  const signOut = async () => {
    try {
      await withTimeout(
        supabase.auth.signOut(),
        AUTH_TIMEOUT,
        'Sign out request timed out'
      );
    } catch (error) {
      console.error('Error signing out:', error);
      // Force clear local state even if server request fails
      setUser(null);
      setSession(null);
      setProfile(null);
    }
  };

  const refreshProfile = async () => {
    if (user) {
      await fetchProfile(user.id);
    }
  };

  const isAdmin = profile?.role === 'admin';

  const value = {
    user,
    profile,
    session,
    loading,
    signIn,
    signUp,
    signInWithGoogle,
    signInWithApple,
    signOut,
    refreshProfile,
    isAdmin,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
