// Team work options for dropdowns
export const TEAM_WORK_OPTIONS = [
  { value: 'backend', label: 'Backend Developer' },
  { value: 'frontend', label: 'Frontend Developer' },
  { value: 'product_manager', label: 'Product Manager' },
  { value: 'design', label: 'UI/UX Designer' },
  { value: 'devops', label: 'DevOps Engineer' },
  { value: 'qa', label: 'Quality Assurance' },
  { value: 'other', label: 'Other' }
] as const

// Team work display names for cards
export const TEAM_WORK_DISPLAY_MAP: Record<string, string> = {
  'backend': 'Backend Developer',
  'frontend': 'Frontend Developer',
  'product_manager': 'Product Manager',
  'design': 'UI/UX Designer',
  'devops': 'DevOps Engineer',
  'qa': 'Quality Assurance'
}

// Status options for member status dropdown
export const STATUS_OPTIONS = [
  { value: 'active', label: 'Active' },
  { value: 'break', label: 'Break' },
  { value: 'offline', label: 'Offline' }
] as const

// Workload thresholds for color coding
export const WORKLOAD_THRESHOLDS = {
  HIGH: 90,
  MEDIUM: 75
} as const

// Form field limits
export const FIELD_LIMITS = {
  HOURS_MIN: 0,
  HOURS_MAX: 24,
  HOURS_STEP: 0.5,
  WORKLOAD_MIN: 0,
  WORKLOAD_MAX: 100
} as const

// Messages for user feedback
export const MESSAGES = {
  SUCCESS: {
    MEMBER_ADDED: 'Team member added successfully!',
    MEMBER_UPDATED: 'Team member updated successfully!',
    MEMBER_DELETED: 'Team member deleted successfully!'
  },
  ERROR: {
    REQUIRED_FIELDS: 'Please fill in all required fields',
    INVALID_EMAIL: 'Please enter a valid email address',
    ADD_FAILED: 'Failed to add team member. Please try again.',
    UPDATE_FAILED: 'Failed to update team member. Please try again.',
    DELETE_FAILED: 'Failed to delete team member. Please try again.'
  },
  EMPTY_STATE: {
    NO_MEMBERS: 'No team members yet',
    ADD_FIRST_MEMBER: 'Add your first team member to get started'
  }
} as const

// Default values
export const DEFAULTS = {
  AVATAR_URL: '/api/placeholder/32/32',
  CURRENT_TASK: 'Getting started',
  HOURS_TODAY: 0,
  WORKLOAD: 0,
  STATUS: 'active',
  TEAM_OF_WORK: 'Unknown'
} as const

// Timing constants
export const TIMING = {
  DIALOG_CLOSE_DELAY: 1500
} as const
