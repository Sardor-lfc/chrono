// Success messages shown after operations complete
export const SUCCESS_MESSAGES = {
  PROFILE_UPDATED: 'Profile updated successfully!',
  SESSION_REVOKED: 'Session revoked successfully',
  ALL_SESSIONS_REVOKED: 'All other sessions revoked successfully',
  SETTINGS_SAVED: 'Settings saved successfully',
  PASSWORD_CHANGED: 'Password changed successfully'
} as const

// Error messages shown when something goes wrong
export const ERROR_MESSAGES = {
  PROFILE_FETCH_FAILED: 'Failed to fetch profile',
  PROFILE_UPDATE_FAILED: 'Failed to update profile',
  SESSION_REVOKE_FAILED: 'Failed to revoke session',
  SESSION_NOT_FOUND: 'Current session not found',
  SESSIONS_LOAD_FAILED: 'Failed to load sessions',
  GENERIC_ERROR: 'Something went wrong. Please try again.'
} as const

// Loading messages shown during async operations
export const LOADING_MESSAGES = {
  LOADING_PROFILE: 'Loading profile...',
  SAVING_CHANGES: 'Saving...',
  PROCESSING: 'Processing...'
} as const
