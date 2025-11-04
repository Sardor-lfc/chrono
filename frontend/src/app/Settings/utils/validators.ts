import { PHONE_REGEX, FIELD_LIMITS, VALIDATION_ERRORS } from '../constants'

/**
 * Validates name field and returns error message if invalid
 */
export const validateName = (name: string): string | null => {
  if (name.length < FIELD_LIMITS.NAME_MIN) {
    return VALIDATION_ERRORS.NAME_TOO_SHORT
  }

  if (name.length > FIELD_LIMITS.NAME_MAX) {
    return VALIDATION_ERRORS.NAME_TOO_LONG
  }

  return null
}

/**
 * Validates phone number format
 */
export const validatePhone = (phone: string): string | null => {
  if (!phone) return null // Phone is optional

  if (!PHONE_REGEX.test(phone)) {
    return VALIDATION_ERRORS.INVALID_PHONE
  }

  return null
}

/**
 * Validates bio doesn't exceed maximum length
 */
export const validateBio = (bio: string): string | null => {
  if (bio.length > FIELD_LIMITS.BIO_MAX) {
    return VALIDATION_ERRORS.BIO_TOO_LONG
  }

  return null
}

/**
 * Validates email address format
 */
export const validateEmail = (email: string): string | null => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

  if (!email) return 'Email is required'

  if (!emailRegex.test(email)) {
    return VALIDATION_ERRORS.INVALID_EMAIL
  }

  return null
}

/**
 * Checks if any validation errors exist
 */
export const hasValidationErrors = (errors: Record<string, string | null>): boolean => {
  return Object.values(errors).some(error => error !== null)
}
