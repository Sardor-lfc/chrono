import { Button } from '@/components/ui/button'
import { RegisterFormData } from '../types'
import { FormField } from './FormField'
import { PasswordField } from './PasswordField'

interface BasicInfoStepProps {
  formData: RegisterFormData
  updateField: (field: keyof RegisterFormData, value: string) => void
  showPassword: boolean
  showConfirmPassword: boolean
  togglePassword: () => void
  toggleConfirmPassword: () => void
  onNext: () => void
}

// First step: name, email, and passwords
export function BasicInfoStep({
  formData,
  updateField,
  showPassword,
  showConfirmPassword,
  togglePassword,
  toggleConfirmPassword,
  onNext
}: BasicInfoStepProps) {
  return (
    <div className="space-y-6">
      <FormField
        id="name"
        label="Full Name"
        value={formData.name}
        onChange={(value) => updateField('name', value)}
        placeholder="Enter your full name"
        required
      />

      <FormField
        id="email"
        label="Email Address"
        type="email"
        value={formData.email}
        onChange={(value) => updateField('email', value)}
        placeholder="Enter your email address"
        required
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <PasswordField
          id="password"
          label="Password"
          value={formData.password}
          onChange={(value) => updateField('password', value)}
          placeholder="Create a strong password"
          showPassword={showPassword}
          onToggleVisibility={togglePassword}
          showStrengthIndicator={true}
        />

        <PasswordField
          id="confirmPassword"
          label="Confirm Password"
          value={formData.confirmPassword}
          onChange={(value) => updateField('confirmPassword', value)}
          placeholder="Confirm your password"
          showPassword={showConfirmPassword}
          onToggleVisibility={toggleConfirmPassword}
        />
      </div>

      <Button
        type="button"
        onClick={onNext}
        className="w-full h-12 bg-gray-900 hover:bg-gray-800 text-white font-medium rounded-lg transition-colors"
      >
        Continue to Profile Details
      </Button>
    </div>
  )
}
