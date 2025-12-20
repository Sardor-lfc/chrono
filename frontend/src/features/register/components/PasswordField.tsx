import { Input } from '@/components/ui/input'
import { Eye, EyeOff } from 'lucide-react'
import { INPUT_STYLES } from '../constants'
import { PasswordStrengthIndicator } from './PasswordStrengthIndicator'

interface PasswordFieldProps {
  id: string
  label: string
  value: string
  onChange: (value: string) => void
  placeholder?: string
  showPassword: boolean
  onToggleVisibility: () => void
  showStrengthIndicator?: boolean  // show the strength bar and checklist
}

// Password input with show/hide toggle and optional strength indicator
export function PasswordField({
  id,
  label,
  value,
  onChange,
  placeholder,
  showPassword,
  onToggleVisibility,
  showStrengthIndicator = false
}: PasswordFieldProps) {
  return (
    <div className="space-y-2">
      <label htmlFor={id} className="text-sm font-medium text-gray-700">
        {label}
      </label>
      <div className="relative">
        <Input
          id={id}
          type={showPassword ? 'text' : 'password'}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className={`${INPUT_STYLES} pr-12`}
          required
        />
        <button
          type="button"
          onClick={onToggleVisibility}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
        >
          {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
        </button>
      </div>

      {/* Real-time password strength feedback */}
      {showStrengthIndicator && (
        <PasswordStrengthIndicator password={value} />
      )}
    </div>
  )
}
