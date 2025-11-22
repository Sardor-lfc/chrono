import { MESSAGES } from './constants'

// Basic email regex pattern
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

// Validates if required fields are filled
export const validateRequiredFields = (
  firstName: string,
  email: string,
  teamOfWork: string
): string | null => {
  if (!firstName.trim() || !email.trim() || !teamOfWork.trim()) {
    return MESSAGES.ERROR.REQUIRED_FIELDS
  }
  return null
}

// Validates email format
export const validateEmail = (email: string): string | null => {
  if (!EMAIL_REGEX.test(email)) {
    return MESSAGES.ERROR.INVALID_EMAIL
  }
  return null
}

// Validates the entire team member form
export const validateTeamMemberForm = (
  firstName: string,
  email: string,
  teamOfWork: string
): string | null => {
  const requiredError = validateRequiredFields(firstName, email, teamOfWork)
  if (requiredError) return requiredError

  const emailError = validateEmail(email)
  if (emailError) return emailError

  return null
}
