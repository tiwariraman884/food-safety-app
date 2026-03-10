import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { AlertCircle, Loader2 } from 'lucide-react';

interface SocialAuthButtonsProps {
  onGoogleSignIn: () => Promise<{ error: Error | null }>;
  onAppleSignIn: () => Promise<{ error: Error | null }>;
  disabled?: boolean;
}

export function SocialAuthButtons({
  onGoogleSignIn,
  onAppleSignIn,
  disabled = false,
}: SocialAuthButtonsProps) {
  const [loading, setLoading] = useState<'google' | 'apple' | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleGoogleClick = async () => {
    try {
      setError(null);
      setLoading('google');

      const result = await onGoogleSignIn();

      if (result.error) {
        setError(result.error.message);
      }
      // On success, browser is redirected to the provider and returns via /auth/callback
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Google sign-in failed');
    } finally {
      setLoading(null);
    }
  };

  const handleAppleClick = async () => {
    try {
      setError(null);
      setLoading('apple');

      const result = await onAppleSignIn();

      if (result.error) {
        setError(result.error.message);
      }
      // On success, browser is redirected to the provider and returns via /auth/callback
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Apple sign-in failed');
    } finally {
      setLoading(null);
    }
  };

  return (

    <div className="space-y-3">
      {error && (
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      <div className="grid grid-cols-2 gap-3">
        <Button
          variant="outline"
          className="border-2 h-11 transition-all duration-200 hover:border-blue-500/50 hover:bg-blue-50 dark:hover:bg-blue-950/20"
          onClick={handleGoogleClick}
          disabled={disabled || loading !== null}
        >
          {loading === 'google' ? (
            <Loader2 className="h-5 w-5 animate-spin" />
          ) : (
            <>
              <svg className="h-5 w-5 mr-2" viewBox="0 0 24 24">
                <path
                  fill="#4285F4"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="#34A853"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                />
                <path
                  fill="#EA4335"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                />
              </svg>
              <span className="hidden sm:inline">Google</span>
            </>
          )}
        </Button>

        <Button
          variant="outline"
          className="border-2 h-11 transition-all duration-200 hover:border-gray-700/50 hover:bg-gray-50 dark:hover:bg-gray-900/20"
          onClick={handleAppleClick}
          disabled={disabled || loading !== null}
        >
          {loading === 'apple' ? (
            <Loader2 className="h-5 w-5 animate-spin" />
          ) : (
            <>
              <svg className="h-5 w-5 mr-2" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.05 13.5c-.91 2.84.37 5.51 2.82 7.44 2.6 2.08 6.49 1.88 8.95-1.05 2.34-2.72 1.65-6.87-1.48-8.66-2.17-1.28-4.649.27-4.95 1.27h.02m-1.77-1.5c.08.84.4 1.65.92 2.33-.59.61-1.35 1.03-2.23 1.19-1.66.3-3.37-.28-4.4-1.55-1.04-1.27-1.17-3.18-.35-4.59 1.27-2.08 3.97-2.7 6.3-1.55.6.3 1.13.73 1.56 1.24m8.73-8.35c1.05-1.2 1.6-2.73 1.6-4.35 0-3.65-2.98-6.6-6.65-6.6-2.67 0-4.97 1.6-6.04 3.88-.59-.09-1.2-.15-1.82-.15C3.25 0 0 3.25 0 7.25c0 .88.12 1.74.35 2.56.04.2.08.4.12.6-1.16 1.56-1.84 3.49-1.84 5.59 0 5.37 4.38 9.72 9.75 9.72 4.74 0 8.74-3.42 9.53-7.88 1.37-.68 2.31-2.06 2.31-3.67 0-2.28-1.83-4.13-4.1-4.13-.56 0-1.1.11-1.61.31z" />
              </svg>
              <span className="hidden sm:inline">Apple</span>
            </>
          )}
        </Button>
      </div>

      <div className="relative my-4">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-border" />
        </div>
        <div className="relative flex justify-center text-xs uppercase">
          <span className="bg-background px-2 text-muted-foreground font-medium">
            Or continue with email
          </span>
        </div>
      </div>
    </div>
  );
}
