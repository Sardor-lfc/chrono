/**
 * Timing Constants
 *
 * Delays, intervals, and other timing-related values.
 * Centralizing these makes it easy to adjust timing behavior.
 */

// Dialog/Modal timing
export const DIALOG_TIMING = {
  CLOSE_DELAY: 1500, // ms to wait before closing dialog after success
  FADE_DURATION: 200, // ms for fade animations
} as const;

// Redirect timing
export const REDIRECT_TIMING = {
  AFTER_LOGIN: 1000, // ms to wait before redirecting after login
  AFTER_REGISTER: 1500, // ms to wait after successful registration
} as const;

// API retry timing
export const RETRY_TIMING = {
  MAX_RETRIES: 3,
  BASE_DELAY: 1000, // ms base delay for exponential backoff
  MAX_DELAY: 10000, // ms max delay cap
  JITTER_MAX: 500, // ms max random jitter
} as const;

// Polling intervals
export const POLLING_INTERVALS = {
  NOTIFICATIONS: 30000, // 30 seconds
  ANALYTICS: 60000, // 1 minute
  SESSION_CHECK: 300000, // 5 minutes
} as const;

// Animation durations
export const ANIMATION_TIMING = {
  TOAST_DURATION: 4000, // ms toast stays visible
  SPINNER_MIN: 500, // ms minimum spinner display
  TRANSITION_FAST: 150,
  TRANSITION_NORMAL: 300,
  TRANSITION_SLOW: 500,
} as const;

// Debounce/throttle timing
export const DEBOUNCE_TIMING = {
  SEARCH: 300, // ms debounce for search inputs
  SAVE: 500, // ms debounce for auto-save
  RESIZE: 100, // ms throttle for resize handlers
} as const;

// Time conversion
export const TIME_CONSTANTS = {
  MINUTES_PER_HOUR: 60,
  HOURS_PER_DAY: 24,
  DAYS_PER_WEEK: 7,
  WEEKS_TO_DISPLAY: 4,
} as const;

// Voice recording timing
export const VOICE_TIMING = {
  MIN_RECORDING_LENGTH: 500, // ms minimum recording
  MAX_RECORDING_LENGTH: 60000, // ms maximum recording (1 minute)
  SILENCE_THRESHOLD: 3000, // ms of silence before auto-stop
} as const;

// Session timing
export const SESSION_TIMING = {
  IDLE_TIMEOUT: 1800000, // 30 minutes
  WARNING_BEFORE_TIMEOUT: 300000, // 5 minutes
} as const;
