import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { usePasswordReset } from '@/hooks/usePasswordReset';
import { Loader2, ArrowLeft, KeyRound, RefreshCw, CheckCircle, XCircle } from 'lucide-react';

interface OTPVerificationFormProps {
  email: string;
  onBack: () => void;
  onVerified: () => void;
}

export function OTPVerificationForm({ email, onBack, onVerified }: OTPVerificationFormProps) {
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [remainingAttempts, setRemainingAttempts] = useState<number | undefined>();
  const [countdown, setCountdown] = useState(0);
  const [resendLoading, setResendLoading] = useState(false);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  const { verifyOtp, resendOtp, loading } = usePasswordReset();

  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [countdown]);

  const handleOtpChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value.slice(-1);
    setOtp(newOtp);
    setError('');

    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }

    if (newOtp.every(digit => digit) && index === 5) {
      handleSubmit(newOtp.join(''));
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData('text').slice(0, 6);
    if (!/^\d+$/.test(pastedData)) return;

    const newOtp = [...otp];
    for (let i = 0; i < pastedData.length; i++) {
      newOtp[i] = pastedData[i];
    }
    setOtp(newOtp);

    const lastFilledIndex = pastedData.length - 1;
    inputRefs.current[Math.min(lastFilledIndex + 1, 5)]?.focus();

    if (pastedData.length === 6) {
      handleSubmit(pastedData);
    }
  };

  const handleSubmit = async (otpCode?: string) => {
    const code = otpCode || otp.join('');
    if (code.length !== 6) {
      setError('Please enter all 6 digits');
      return;
    }

    const result = await verifyOtp(email, code);

    if (result.error) {
      setError(result.error.message);
      return;
    }

    if (result.valid) {
      setSuccess(true);
      setTimeout(() => {
        onVerified();
      }, 1500);
    } else {
      setError(result.message || 'Invalid verification code');
      setRemainingAttempts(result.remainingAttempts);
      setOtp(['', '', '', '', '', '']);
      inputRefs.current[0]?.focus();
    }
  };

  const handleResend = async () => {
    if (countdown > 0 || resendLoading) return;

    setResendLoading(true);
    setError('');

    const result = await resendOtp(email);

    setResendLoading(false);

    if (result.error) {
      setError(result.error.message);
    } else {
      setCountdown(60);
      setOtp(['', '', '', '', '', '']);
      setRemainingAttempts(undefined);
    }
  };

  if (success) {
    return (
      <div className="space-y-6 text-center py-4">
        <div className="flex justify-center">
          <div className="rounded-full bg-green-100 p-4 animate-in zoom-in">
            <CheckCircle className="h-12 w-12 text-green-600" />
          </div>
        </div>
        <div className="space-y-2">
          <h3 className="text-xl font-semibold text-green-600">Verification Successful!</h3>
          <p className="text-sm text-muted-foreground">
            Your email has been verified. You can now reset your password.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="space-y-2 text-center">
        <div className="flex justify-center">
          <div className="rounded-full bg-blue-100 p-3">
            <KeyRound className="h-8 w-8 text-blue-600" />
          </div>
        </div>
        <h3 className="text-lg font-semibold">Enter Verification Code</h3>
        <p className="text-sm text-muted-foreground">
          We sent a 6-digit code to <strong>{email}</strong>
        </p>
      </div>

      {error && (
        <Alert variant="destructive">
          <XCircle className="h-4 w-4" />
          <AlertDescription>
            {error}
            {remainingAttempts !== undefined && remainingAttempts > 0 && (
              <span className="block mt-1 text-xs">
                {remainingAttempts} attempt{remainingAttempts !== 1 ? 's' : ''} remaining
              </span>
            )}
          </AlertDescription>
        </Alert>
      )}

      <div className="space-y-4">
        <Label className="text-center block">Verification Code</Label>
        <div className="flex justify-center gap-2" onPaste={handlePaste}>
          {otp.map((digit, index) => (
            <Input
              key={index}
              ref={(el) => { inputRefs.current[index] = el; }}
              type="text"
              inputMode="numeric"
              maxLength={1}
              value={digit}
              onChange={(e) => handleOtpChange(index, e.target.value)}
              onKeyDown={(e) => handleKeyDown(index, e)}
              className="w-12 h-12 text-center text-lg font-bold tracking-widest"
              disabled={loading}
              aria-label={`Digit ${index + 1}`}
            />
          ))}
        </div>
      </div>

      <Button 
        onClick={() => handleSubmit()} 
        className="w-full" 
        disabled={loading || otp.join('').length !== 6}
      >
        {loading ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Verifying...
          </>
        ) : (
          'Verify Code'
        )}
      </Button>

      <div className="text-center space-y-2">
        <p className="text-sm text-muted-foreground">
          Did not receive the code?
        </p>
        <Button
          variant="ghost"
          size="sm"
          onClick={handleResend}
          disabled={countdown > 0 || resendLoading}
          className="text-orange-500 hover:text-orange-600"
        >
          {resendLoading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Sending...
            </>
          ) : countdown > 0 ? (
            <>
              <RefreshCw className="mr-2 h-4 w-4" />
              Resend in {countdown}s
            </>
          ) : (
            <>
              <RefreshCw className="mr-2 h-4 w-4" />
              Resend Code
            </>
          )}
        </Button>
      </div>

      <Button
        variant="ghost"
        className="w-full"
        onClick={onBack}
        disabled={loading}
      >
        <ArrowLeft className="mr-2 h-4 w-4" />
        Back
      </Button>
    </div>
  );
}

