// Password strength levels from weak to very strong
export type StrengthLevel = 'weak' | 'fair' | 'good' | 'strong' | 'very-strong'

// Each requirement the password should meet
export interface PasswordRequirement {
  label: string
  met: boolean
}

// Full result of checking password strength
export interface PasswordStrengthResult {
  score: number          // 0-100
  level: StrengthLevel
  requirements: PasswordRequirement[]
}

// Colors for each strength level (tailwind classes)
export const STRENGTH_COLORS: Record<StrengthLevel, string> = {
  'weak': 'bg-red-500',
  'fair': 'bg-orange-500',
  'good': 'bg-yellow-500',
  'strong': 'bg-green-500',
  'very-strong': 'bg-emerald-600'
}

// Text colors for labels
export const STRENGTH_TEXT_COLORS: Record<StrengthLevel, string> = {
  'weak': 'text-red-600',
  'fair': 'text-orange-600',
  'good': 'text-yellow-600',
  'strong': 'text-green-600',
  'very-strong': 'text-emerald-700'
}

// Human readable labels
export const STRENGTH_LABELS: Record<StrengthLevel, string> = {
  'weak': 'Weak',
  'fair': 'Fair',
  'good': 'Good',
  'strong': 'Strong',
  'very-strong': 'Very Strong'
}

// Check password and return strength info
export function checkPasswordStrength(password: string): PasswordStrengthResult {
  const requirements: PasswordRequirement[] = [
    {
      label: 'At least 8 characters',
      met: password.length >= 8
    },
    {
      label: 'Contains uppercase letter',
      met: /[A-Z]/.test(password)
    },
    {
      label: 'Contains lowercase letter',
      met: /[a-z]/.test(password)
    },
    {
      label: 'Contains a number',
      met: /[0-9]/.test(password)
    },
    {
      label: 'Contains special character (!@#$%^&*)',
      met: /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password)
    }
  ]

  // Count how many requirements are met
  const metCount = requirements.filter(r => r.met).length

  // Calculate score (each requirement is worth 20 points)
  const score = metCount * 20

  // Determine strength level based on score
  let level: StrengthLevel
  if (score <= 20) {
    level = 'weak'
  } else if (score <= 40) {
    level = 'fair'
  } else if (score <= 60) {
    level = 'good'
  } else if (score <= 80) {
    level = 'strong'
  } else {
    level = 'very-strong'
  }

  return { score, level, requirements }
}

// Quick check if password is strong enough (at least 3 requirements met)
export function isPasswordAcceptable(password: string): boolean {
  const { score } = checkPasswordStrength(password)
  return score >= 60
}
