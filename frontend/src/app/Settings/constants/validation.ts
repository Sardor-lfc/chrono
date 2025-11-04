// Phone number validation pattern
export const PHONE_REGEX = /^[\+]?[(]?[0-9]{1,4}[)]?[-\s\.]?[(]?[0-9]{1,4}[)]?[-\s\.]?[0-9]{1,9}$/

// Field length constraints
export const FIELD_LIMITS = {
  NAME_MIN: 2,
  NAME_MAX: 100,
  BIO_MAX: 500,
  JOB_TITLE_MAX: 100,
  COMPANY_MAX: 100
} as const

// Error messages for validation failures
export const VALIDATION_ERRORS = {
  NAME_TOO_SHORT: `Name must be at least ${FIELD_LIMITS.NAME_MIN} characters`,
  NAME_TOO_LONG: `Name cannot exceed ${FIELD_LIMITS.NAME_MAX} characters`,
  BIO_TOO_LONG: `Bio cannot exceed ${FIELD_LIMITS.BIO_MAX} characters`,
  INVALID_PHONE: 'Please enter a valid phone number',
  INVALID_EMAIL: 'Please enter a valid email address'
} as const
