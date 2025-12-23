/**
 * Validation Constants
 *
 * Field limits, regex patterns, and validation error messages.
 * Used for form validation across the app.
 */

// Phone number validation pattern
export const PATTERNS = {
  PHONE: /^[\+]?[(]?[0-9]{1,4}[)]?[-\s\.]?[(]?[0-9]{1,4}[)]?[-\s\.]?[0-9]{1,9}$/,
  EMAIL: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
} as const;

// Field length constraints for profile/settings
export const FIELD_LIMITS = {
  // Name
  NAME_MIN: 2,
  NAME_MAX: 100,

  // Bio
  BIO_MAX: 500,

  // Job title
  JOB_TITLE_MAX: 100,

  // Company
  COMPANY_MAX: 100,

  // Tasks
  TASK_TEXT_MAX: 50,
  TASK_TEXT_MAX_MOBILE: 100,
} as const;

// Task form validation
export const TASK_VALIDATION = {
  MIN_HOURS: 0.5,
  HOUR_STEP: 0.5,
  MAX_TEXT_LENGTH: 50,
  MOBILE_TEXT_LENGTH: 100,
} as const;

// Team form validation
export const TEAM_VALIDATION = {
  HOURS_MIN: 0,
  HOURS_MAX: 24,
  HOURS_STEP: 0.5,
  WORKLOAD_MIN: 0,
  WORKLOAD_MAX: 100,
} as const;

// Workload thresholds for color coding
export const WORKLOAD_THRESHOLDS = {
  HIGH: 90,
  MEDIUM: 75,
} as const;

// Password requirements
export const PASSWORD_REQUIREMENTS = {
  MIN_LENGTH: 8,
  MIN_SCORE: 3,
  MAX_SCORE: 5,
} as const;

// Font size limits for accessibility
export const FONT_SIZE_LIMITS = {
  MIN: 12,
  MAX: 24,
  DEFAULT: 16,
  STEP: 2,
} as const;

// Validation error messages
export const VALIDATION_ERRORS = {
  // Name
  NAME_TOO_SHORT: `Name must be at least ${FIELD_LIMITS.NAME_MIN} characters`,
  NAME_TOO_LONG: `Name cannot exceed ${FIELD_LIMITS.NAME_MAX} characters`,
  NAME_REQUIRED: 'Name is required',

  // Bio
  BIO_TOO_LONG: `Bio cannot exceed ${FIELD_LIMITS.BIO_MAX} characters`,

  // Phone/Email
  INVALID_PHONE: 'Please enter a valid phone number',
  INVALID_EMAIL: 'Please enter a valid email address',
  EMAIL_REQUIRED: 'Email is required',

  // Password
  PASSWORD_REQUIRED: 'Password is required',
  PASSWORD_TOO_SHORT: `Password must be at least ${PASSWORD_REQUIREMENTS.MIN_LENGTH} characters`,
  PASSWORD_TOO_WEAK: 'Password is too weak. Please meet at least 3 requirements.',
  PASSWORDS_DONT_MATCH: 'Passwords do not match',
  CONFIRM_PASSWORD_REQUIRED: 'Please confirm your password',

  // 2FA
  TWO_FA_CODE_REQUIRED: 'Please enter the 6-digit code',
  TWO_FA_CODE_LENGTH: 'Code must be 6 digits',

  // General
  REQUIRED_FIELD: 'This field is required',
  REQUIRED_FIELDS: 'Please fill in all required fields',
} as const;
