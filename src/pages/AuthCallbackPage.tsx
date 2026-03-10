import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '@/db/supabase';
import { Button } from '@/components/ui/button';
import { AlertCircle, CheckCircle2 } from 'lucide-react';

const AUTH_TIMEOUT = 10000; // 10 seconds max for callback processing

function normalizeOAuthError(message: string | null): string {
  if (!message) return 'Authentication failed';

  if (message.includes('Unable to exchange external code')) {
    return 'Google sign-in is temporarily misconfigured. Please use email sign-in, then update Google OAuth client settings in Supabase.';
  }

  try {
    return decodeURIComponent(message.replace(/\+/g, ' '));
  } catch {
    return message;
  }
}

/**
 * AuthCallbackPage - Handles OAuth redirect from Supabase
 * Simplified implementation with clear timeout and error handling
 */
export default function AuthCallbackPage() {
  const navigate = useNavigate();
  const [status, setStatus] = useState<'processing' | 'success' | 'error'>('processing');
  const [errorMessage, setErrorMessage] = useState<string>('');

  useEffect(() => {
    let isMounted = true;

    const processCallback = async () => {
      try {
        const runWithTimeout = async <T,>(promise: Promise<T>, timeoutMessage: string): Promise<T> => {
          let timeoutId: ReturnType<typeof setTimeout> | undefined;
          try {
            const timeoutPromise = new Promise<T>((_, reject) => {
              timeoutId = setTimeout(() => reject(new Error(timeoutMessage)), AUTH_TIMEOUT);
            });

            return await Promise.race([promise, timeoutPromise]);
          } finally {
            if (timeoutId) {
              clearTimeout(timeoutId);
            }
          }
        };

        // Check for OAuth errors in URL
        const params = new URLSearchParams(window.location.search);
        const errorParam = params.get('error');
        const errorDescription = params.get('error_description');
        const authCode = params.get('code');

        if (errorParam) {
          if (isMounted) {
            setStatus('error');
            setErrorMessage(normalizeOAuthError(errorDescription));
          }
          return;
        }

        // Explicitly exchange the auth code for a session in redirect flows.
        // Deduplicate by code to avoid double-exchange in StrictMode/dev remounts.
        if (authCode) {
          const exchangedCodeKey = 'oauth_last_exchanged_code';
          const lastExchangedCode = sessionStorage.getItem(exchangedCodeKey);

          if (lastExchangedCode !== authCode) {
            sessionStorage.setItem(exchangedCodeKey, authCode);

            const exchangeResult = await runWithTimeout(
              supabase.auth.exchangeCodeForSession(authCode),
              'Code exchange timed out'
            );

            if (exchangeResult.error) {
              if (isMounted) {
                setStatus('error');
                setErrorMessage(normalizeOAuthError(exchangeResult.error.message));
              }
              return;
            }
          }
        }

        // Get session with timeout
        const result = await runWithTimeout(
          supabase.auth.getSession(),
          'Session check timed out'
        );

        if (!isMounted) return;

        const { data: { session }, error } = result;

        if (error || !session) {
          if (isMounted) {
            setStatus('error');
            setErrorMessage('Failed to complete authentication. Please try again.');
          }
          return;
        }

        const user = session.user;

        // Validate user has email
        if (!user.email) {
          await supabase.auth.signOut();
          if (isMounted) {
            setStatus('error');
            setErrorMessage('No email found in your account');
          }
          return;
        }

        // For OAuth users, we trust the provider's verification
        const isOAuthUser = user.app_metadata?.provider === 'google' || user.app_metadata?.provider === 'apple';
        
        if (!isOAuthUser) {
          const emailConfirmed = user.email_confirmed_at || user.confirmed_at;
          if (!emailConfirmed) {
            await supabase.auth.signOut();
            if (isMounted) {
              setStatus('error');
              setErrorMessage('Please verify your email before signing in');
            }
            return;
          }
        }

        // Success!
        if (isMounted) {
          setStatus('success');
          
          // If in popup, close it. Otherwise redirect after a brief delay to show success
          if (window.opener) {
            setTimeout(() => window.close(), 500);
          } else {
            setTimeout(() => navigate('/', { replace: true }), 1000);
          }
        }

      } catch (err) {
        console.error('Callback processing error:', err);
        
        if (isMounted) {
          setStatus('error');
          setErrorMessage('An unexpected error occurred. Please try again.');
        }
      }
    };

    processCallback();

    return () => {
      isMounted = false;
    };
  }, [navigate]);

  const handleRetry = () => {
    navigate('/auth');
  };

  const handleClose = () => {
    if (window.opener) {
      window.close();
    } else {
      navigate('/');
    }
  };

  // Render based on status
  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <div className="text-center max-w-md w-full">
        {status === 'processing' && (
          <>
            <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-6"></div>
            <h2 className="text-xl font-semibold mb-2">Completing sign in...</h2>
            <p className="text-muted-foreground">Please wait while we verify your account</p>
          </>
        )}

        {status === 'success' && (
          <>
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 className="w-8 h-8 text-green-600" />
            </div>
            <h2 className="text-xl font-semibold mb-2 text-green-700">Success!</h2>
            <p className="text-muted-foreground mb-6">You have been signed in successfully</p>
            {window.opener && (
              <p className="text-sm text-muted-foreground">This window will close automatically...</p>
            )}
          </>
        )}

        {status === 'error' && (
          <>
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <AlertCircle className="w-8 h-8 text-red-600" />
            </div>
            <h2 className="text-xl font-semibold mb-2 text-red-700">Authentication Failed</h2>
            <p className="text-muted-foreground mb-6">{errorMessage}</p>
            <div className="space-y-3">
              <Button onClick={handleRetry} className="w-full">
                Try Again
              </Button>
              <Button onClick={handleClose} variant="outline" className="w-full">
                {window.opener ? 'Close Window' : 'Go Home'}
              </Button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
