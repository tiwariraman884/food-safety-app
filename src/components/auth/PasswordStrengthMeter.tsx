import React from 'react';
import { Check, X } from 'lucide-react';

interface PasswordStrengthMeterProps {
  password: string;
  showRequirements?: boolean;
}

export function PasswordStrengthMeter({ password, showRequirements = true }: PasswordStrengthMeterProps) {
  const requirements = {
    minLength: password.length >= 8,
    hasUpperCase: /[A-Z]/.test(password),
    hasLowerCase: /[a-z]/.test(password),
    hasNumber: /[0-9]/.test(password),
    hasSpecial: /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password),
  };

  const strengthScore = Object.values(requirements).filter(Boolean).length;

  const getStrengthLabel = () => {
    if (strengthScore === 0) return { text: 'No password', color: 'bg-gray-300', label: '' };
    if (strengthScore <= 2) return { text: 'Weak', color: 'bg-red-500', label: 'Very Weak' };
    if (strengthScore === 3) return { text: 'Fair', color: 'bg-orange-500', label: 'Fair' };
    if (strengthScore === 4) return { text: 'Good', color: 'bg-amber-500', label: 'Good' };
    return { text: 'Strong', color: 'bg-green-500', label: 'Very Strong' };
  };

  const strength = getStrengthLabel();

  return (
    <div className="space-y-3">
      {/* Strength Bar */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium text-muted-foreground">Password Strength</span>
          <span className="text-xs font-semibold text-foreground">{strength.label}</span>
        </div>
        <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
          <div
            className={`h-full ${strength.color} transition-all duration-300 ease-out rounded-full`}
            style={{ width: `${(strengthScore / 5) * 100}%` }}
          />
        </div>
      </div>

      {/* Requirements List */}
      {showRequirements && password && (
        <div className="grid grid-cols-2 gap-2 pt-2">
          <RequirementItem
            met={requirements.minLength}
            text="At least 8 characters"
          />
          <RequirementItem
            met={requirements.hasUpperCase}
            text="One uppercase letter"
          />
          <RequirementItem
            met={requirements.hasLowerCase}
            text="One lowercase letter"
          />
          <RequirementItem
            met={requirements.hasNumber}
            text="One number"
          />
          <RequirementItem
            met={requirements.hasSpecial}
            text="One special character"
          />
        </div>
      )}
    </div>
  );
}

function RequirementItem({ met, text }: { met: boolean; text: string }) {
  return (
    <div className={`flex items-center gap-2 text-xs ${met ? 'text-green-600 dark:text-green-400' : 'text-muted-foreground'}`}>
      {met ? (
        <Check className="h-4 w-4 flex-shrink-0" />
      ) : (
        <X className="h-4 w-4 flex-shrink-0" />
      )}
      <span>{text}</span>
    </div>
  );
}
