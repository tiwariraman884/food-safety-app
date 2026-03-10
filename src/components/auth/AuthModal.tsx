import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { useAuth } from '@/context/AuthContext';
import { useToast } from '@/hooks/use-toast';
import { PasswordStrengthMeter } from './PasswordStrengthMeter';
import { ForgotPasswordForm } from './ForgotPasswordForm';
import { SocialAuthButtons } from './SocialAuthButtons';
import {
  Loader2,
  Lock,
  Eye,
  EyeOff,
  AlertCircle,
  Mail
} from 'lucide-react';
import { cn } from '@/lib/utils';
import Logo from '@/components/ui/Logo';

interface AuthModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  defaultTab?: 'signin' | 'signup';
  required?: boolean;
}

type AuthView = 'auth' | 'forgot-password' | 'verification-pending';

export default function AuthModal({ open, onOpenChange, defaultTab = 'signin', required = false }: AuthModalProps) {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState(defaultTab);
  const [currentView, setCurrentView] = useState<AuthView>('auth');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState('');
  const { signIn, signUp, signInWithGoogle, signInWithApple, user } = useAuth();
  const { toast } = useToast();

  // Sign In State
  const [signInData, setSignInData] = useState({ email: '', password: '' });
  const [signInLoading, setSignInLoading] = useState(false);

  // Sign Up State
  const [signUpData, setSignUpData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    firstName: '',
    lastName: ''
  });
  const [signUpLoading, setSignUpLoading] = useState(false);
  const [acceptTerms, setAcceptTerms] = useState(false);


  // Reset state when modal opens
  useEffect(() => {
    if (open) {
      setCurrentView('auth');
      setError('');
      setSignInData({ email: '', password: '' });
      setSignUpData({ email: '', password: '', confirmPassword: '', firstName: '', lastName: '' });
      setAcceptTerms(false);
    }
  }, [open]);

  // Handle modal close
  const handleOpenChange = (newOpen: boolean) => {
    if (required && !newOpen && !user) {
      return;
    }
    onOpenChange(newOpen);
  };

  const handleAuthSuccess = () => {
    toast({
      title: 'Welcome Back!',
      description: 'You have successfully signed in.',
    });
    onOpenChange(false);
    navigate('/', { replace: true });
  };

  const handleGoogleSignIn = async (): Promise<{ error: Error | null }> => {
    setError('');
    try {
      const result = await signInWithGoogle();
      if (result.error) {
        setError(result.error.message);
      }
      return result;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Google sign-in failed. Please try again.';
      setError(errorMessage);
      return { error: new Error(errorMessage) };
    }
  };

  const handleAppleSignIn = async (): Promise<{ error: Error | null }> => {
    setError('');
    try {
      const result = await signInWithApple();
      if (result.error) {
        setError(result.error.message);
      }
      return result;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Apple sign-in failed. Please try again.';
      setError(errorMessage);
      return { error: new Error(errorMessage) };
    }
  };

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSignInLoading(true);

    try {
      const { error } = await signIn(signInData.email, signInData.password);

      if (error) {
        if (error.message.includes('Email not confirmed')) {
          setCurrentView('verification-pending');
        } else {
          setError(error.message);
        }
      } else {
        handleAuthSuccess();
      }
    } catch (error) {
      setError('An unexpected error occurred. Please try again.');
    } finally {
      setSignInLoading(false);
    }
  };

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Validation
    if (signUpData.password !== signUpData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    if (signUpData.password.length < 8) {
      setError('Password must be at least 8 characters long');
      return;
    }

    if (!/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/.test(signUpData.password)) {
      setError('Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character');
      return;
    }

    if (!acceptTerms) {
      setError('Please accept the Terms of Service and Privacy Policy');
      return;
    }

    setSignUpLoading(true);

    try {
      const fullName = `${signUpData.firstName} ${signUpData.lastName}`.trim();
      const { error } = await signUp(signUpData.email, signUpData.password, fullName);

      if (error) {
        setError(error.message);
      } else {
        setCurrentView('verification-pending');
      }
    } catch (error) {
      setError('An unexpected error occurred. Please try again.');
    } finally {
      setSignUpLoading(false);
    }
  };

  const renderAuthContent = () => (
    <>
      <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as 'signin' | 'signup')} className="w-full">
        <TabsList className="grid w-full grid-cols-2 mb-6">
          <TabsTrigger value="signin" className="data-[state=active]:bg-[#1e3a5f] data-[state=active]:text-white">
            Sign In
          </TabsTrigger>
          <TabsTrigger value="signup" className="data-[state=active]:bg-[#1e3a5f] data-[state=active]:text-white">
            Create Account
          </TabsTrigger>
        </TabsList>

        {/* Error Message */}
        {error && (
          <Alert variant="destructive" className="mb-4 animate-in fade-in slide-in-from-top-2">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        {/* Social Login Buttons */}
        <SocialAuthButtons
          onGoogleSignIn={handleGoogleSignIn}
          onAppleSignIn={handleAppleSignIn}
          disabled={signInLoading || signUpLoading}
        />

        {/* Sign In Tab */}
        <TabsContent value="signin" className="space-y-4 animate-in fade-in slide-in-from-bottom-2">
          <form onSubmit={handleSignIn} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="signin-email" className="text-sm font-medium">
                Email Address
              </Label>
              <div className="relative">
                <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  id="signin-email"
                  type="email"
                  placeholder="Enter your email"
                  value={signInData.email}
                  onChange={(e) => setSignInData({ ...signInData, email: e.target.value })}
                  className="pl-10 h-11"
                  required
                  disabled={signInLoading}
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label htmlFor="signin-password" className="text-sm font-medium">
                  Password
                </Label>
                <button
                  type="button"
                  onClick={() => setCurrentView('forgot-password')}
                  className="text-xs text-[#f97316] hover:text-[#ea580c] font-medium transition-colors"
                >
                  Forgot password?
                </button>
              </div>
              <div className="relative">
                <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  id="signin-password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Enter your password"
                  value={signInData.password}
                  onChange={(e) => setSignInData({ ...signInData, password: e.target.value })}
                  className="pl-10 pr-10 h-11"
                  required
                  disabled={signInLoading}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-3 text-muted-foreground hover:text-foreground transition-colors"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <Button
              type="submit"
              className="w-full h-11 bg-[#1e3a5f] hover:bg-[#152a45] text-white font-semibold transition-all duration-200"
              disabled={signInLoading}
            >
              {signInLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Signing In...
                </>
              ) : (
                'Sign In'
              )}
            </Button>
          </form>
        </TabsContent>

        {/* Sign Up Tab */}
        <TabsContent value="signup" className="space-y-4 animate-in fade-in slide-in-from-bottom-2">
          <form onSubmit={handleSignUp} className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-2">
                <Label htmlFor="signup-firstname" className="text-sm font-medium">First Name</Label>
                <Input
                  id="signup-firstname"
                  type="text"
                  placeholder="First name"
                  value={signUpData.firstName}
                  onChange={(e) => setSignUpData({ ...signUpData, firstName: e.target.value })}
                  className="h-11"
                  disabled={signUpLoading}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="signup-lastname" className="text-sm font-medium">Last Name</Label>
                <Input
                  id="signup-lastname"
                  type="text"
                  placeholder="Last name"
                  value={signUpData.lastName}
                  onChange={(e) => setSignUpData({ ...signUpData, lastName: e.target.value })}
                  className="h-11"
                  disabled={signUpLoading}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="signup-email" className="text-sm font-medium">Email Address</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  id="signup-email"
                  type="email"
                  placeholder="Enter your email"
                  value={signUpData.email}
                  onChange={(e) => setSignUpData({ ...signUpData, email: e.target.value })}
                  className="pl-10 h-11"
                  required
                  disabled={signUpLoading}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="signup-password" className="text-sm font-medium">Password</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  id="signup-password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Create a strong password"
                  value={signUpData.password}
                  onChange={(e) => setSignUpData({ ...signUpData, password: e.target.value })}
                  className="pl-10 pr-10 h-11"
                  required
                  disabled={signUpLoading}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-3 text-muted-foreground hover:text-foreground transition-colors"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
              <PasswordStrengthMeter password={signUpData.password} />
            </div>

            <div className="space-y-2">
              <Label htmlFor="signup-confirm-password" className="text-sm font-medium">Confirm Password</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  id="signup-confirm-password"
                  type={showConfirmPassword ? 'text' : 'password'}
                  placeholder="Confirm your password"
                  value={signUpData.confirmPassword}
                  onChange={(e) => setSignUpData({ ...signUpData, confirmPassword: e.target.value })}
                  className="pl-10 pr-10 h-11"
                  required
                  disabled={signUpLoading}
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-3 top-3 text-muted-foreground hover:text-foreground transition-colors"
                >
                  {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <div className="flex items-start space-x-2">
              <input
                type="checkbox"
                id="terms"
                aria-label="Accept Terms of Service and Privacy Policy"
                title="Accept Terms of Service and Privacy Policy"
                checked={acceptTerms}
                onChange={(e) => setAcceptTerms(e.target.checked)}
                className="mt-1 h-4 w-4 rounded border-gray-300 text-[#f97316] focus:ring-[#f97316]"
              />
              <Label htmlFor="terms" className="text-xs text-muted-foreground font-normal leading-relaxed">
                I agree to the{' '}
                <a href="/terms" className="text-[#f97316] hover:underline" target="_blank" rel="noopener noreferrer">
                  Terms of Service
                </a>{' '}
                and{' '}
                <a href="/privacy" className="text-[#f97316] hover:underline" target="_blank" rel="noopener noreferrer">
                  Privacy Policy
                </a>
              </Label>
            </div>

            <Button
              type="submit"
              className="w-full h-11 bg-[#f97316] hover:bg-[#ea580c] text-white font-semibold transition-all duration-200"
              disabled={signUpLoading}
            >
              {signUpLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Creating Account...
                </>
              ) : (
                'Create Account'
              )}
            </Button>
          </form>
        </TabsContent>
      </Tabs>
    </>
  );

  const renderVerificationPending = () => (
    <div className="space-y-6 text-center py-4">
      <div className="flex justify-center">
        <div className="rounded-full bg-blue-100 p-4 animate-pulse">
          <Mail className="h-10 w-10 text-blue-600" />
        </div>
      </div>
      <div className="space-y-2">
        <h3 className="text-xl font-semibold text-[#1e3a5f]">Verify Your Email</h3>
        <p className="text-sm text-muted-foreground max-w-sm mx-auto">
          We&apos;ve sent a verification link to <strong>{signUpData.email || signInData.email}</strong>.
          Please check your inbox and click the link to complete your registration.
        </p>
      </div>
      <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 text-left">
        <p className="text-xs text-amber-800">
          <strong>Didn&apos;t receive the email?</strong> Check your spam folder or try signing in again to resend the verification email.
        </p>
      </div>
      <Button
        onClick={() => setCurrentView('auth')}
        variant="outline"
        className="w-full"
      >
        Back to Sign In
      </Button>
    </div>
  );

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className={cn(
        "sm:max-w-[480px] p-0 overflow-hidden",
        required && "[&>button]:hidden"
      )}>
        {/* Header with Logo */}
        <div className="bg-gradient-to-r from-[#1e3a5f] to-[#2d5a87] p-6 text-center">
          <div className="flex justify-center mb-3">
            <Logo size="lg" className="text-white" />
          </div>
          <h2 className="text-xl font-bold text-white">
            {currentView === 'forgot-password' ? 'Reset Password' :
              currentView === 'verification-pending' ? 'Email Verification' :
                activeTab === 'signin' ? 'Welcome Back' : 'Create Account'}
          </h2>
          <p className="text-sm text-white/80 mt-1">
            {currentView === 'forgot-password' ? 'Enter your email to receive a reset link' :
              currentView === 'verification-pending' ? 'Check your email to complete registration' :
                activeTab === 'signin' ? 'Sign in to access your account' : 'Join us for personalized health insights'}
          </p>
        </div>

        {/* Content */}
        <div className="p-6">
          {currentView === 'auth' && renderAuthContent()}
          {currentView === 'forgot-password' && (
            <ForgotPasswordForm onBack={() => setCurrentView('auth')} />
          )}
          {currentView === 'verification-pending' && renderVerificationPending()}
        </div>
      </DialogContent>
    </Dialog>
  );
}
