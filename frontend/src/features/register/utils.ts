import { RegisterFormData } from './types'
import { isPasswordAcceptable } from './passwordStrength'

// Check if passwords match and are strong enough
// Returns error message or null if valid
export function validatePasswords(password: string, confirmPassword: string): string | null {
  if (password !== confirmPassword) {
    return 'Passwords do not match'
  }
  if (!isPasswordAcceptable(password)) {
    return 'Password is too weak. Please meet at least 3 requirements.'
  }
  return null
}

// Turns form data into the format our API expects
export function buildRegistrationPayload(formData: RegisterFormData) {
  return {
    name: formData.name,
    email: formData.email,
    password: formData.password,
    photoId: formData.photoId,
    jobTitle: formData.jobTitle,
    joinedDate: formData.joinedDate
      ? new Date(formData.joinedDate).toISOString().split('T')[0]
      : null,
    company: formData.company,
    phoneNumber: formData.phoneNumber,
    timezone: formData.timezone,
    bio: formData.bio
  }
}

// Calls the register API endpoint
export async function registerUser(formData: RegisterFormData): Promise<{ success: boolean; message: string }> {
  const payload = buildRegistrationPayload(formData)

  const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  })

  const result = await response.text()

  if (response.ok) {
    return { success: true, message: 'Registration successful! You can now login.' }
  }
  return { success: false, message: result || 'Registration failed' }
}

// Check if a message indicates success (used for styling)
export function isSuccessMessage(message: string): boolean {
  return message.includes('successful')
}
