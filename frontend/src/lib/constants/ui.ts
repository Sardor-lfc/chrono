/**
 * UI Constants
 *
 * Labels, placeholders, button text, and other UI strings.
 * Keeping these in one place makes the UI consistent.
 */

// Page titles
export const PAGE_TITLES = {
  HOME: 'Home',
  DASHBOARD: 'Dashboard',
  TASKS: 'Tasks',
  PROJECTS: 'Projects',
  CLIENTS: 'Clients',
  TEAM: 'Team Dashboard',
  SETTINGS: 'Settings',
  PERSONALIZATION: 'Personalization',
  NOTIFICATIONS: 'Notifications',
  ANALYTICS: 'Advanced Analytics',
  GAMIFICATION: 'Achievements',
  LOGIN: 'Welcome back',
  REGISTER: 'Create an account',
} as const;

// Page subtitles/descriptions
export const PAGE_SUBTITLES = {
  DASHBOARD: 'Track your productivity and time allocation',
  LOGIN: 'Sign in to your account',
  REGISTER: 'Start tracking your time today',
} as const;

// Button labels
export const BUTTON_TEXT = {
  // Auth
  SIGN_IN: 'Sign in',
  SIGN_UP: 'Sign up',
  SIGN_OUT: 'Sign out',
  REGISTER: 'Create Account',

  // Common actions
  SAVE: 'Save',
  CANCEL: 'Cancel',
  DELETE: 'Delete',
  EDIT: 'Edit',
  CREATE: 'Create',
  ADD: 'Add',
  UPDATE: 'Update',
  CONFIRM: 'Confirm',
  CLOSE: 'Close',
  SUBMIT: 'Submit',
  RESET: 'Reset',
  CONTINUE: 'Continue',
  BACK: 'Back',
  NEXT: 'Next',

  // Specific actions
  SAVE_CHANGES: 'Save Changes',
  DISCARD_CHANGES: 'Discard Changes',
  START_TIMER: 'Start Timer',
  STOP_TIMER: 'Stop Timer',
  VIEW_REPORTS: 'View Reports',
  EXPORT_PDF: 'Export PDF',
  ADD_MEMBER: 'Add Member',
  ADD_TASK: 'Add Task',
  ADD_PROJECT: 'Add Project',
  ADD_CLIENT: 'Add Client',

  // Theme
  CREATE_THEME: 'Create Custom Theme',
  RESET_DEFAULT: 'Reset to Default',
  APPLY_SUGGESTION: 'Apply Suggestion',

  // Toggle states
  ON: 'On',
  OFF: 'Off',
  ENABLED: 'Enabled',
  ENABLE: 'Enable',
  DISABLED: 'Disabled',
  DISABLE: 'Disable',

  // More
  LEARN_MORE: 'Learn More',
  DISMISS: 'Dismiss',
  CUSTOMIZE: 'Customize',
} as const;

// Form labels
export const FORM_LABELS = {
  // Auth/Profile
  NAME: 'Name',
  FULL_NAME: 'Full Name',
  EMAIL: 'Email',
  PASSWORD: 'Password',
  NEW_PASSWORD: 'New Password',
  CURRENT_PASSWORD: 'Current Password',
  CONFIRM_PASSWORD: 'Confirm Password',
  PHONE: 'Phone Number',
  JOB_TITLE: 'Job Title',
  COMPANY: 'Company',
  TIMEZONE: 'Timezone',
  BIO: 'Bio',
  JOINED_DATE: 'Joined Date',

  // Tasks
  TASK_NAME: 'Task Name',
  PROJECT: 'Project',
  CLIENT: 'Client',
  HOURS: 'Hours',
  STATUS: 'Status',
  TEAM: 'Team',
  DESCRIPTION: 'Description',
  CATEGORY: 'Category',
  START_TIME: 'Start Time',
  END_TIME: 'End Time',

  // Team
  FIRST_NAME: 'First Name',
  TEAM_OF_WORK: 'Team of Work',
  CURRENT_TASK: 'Current Task',
  HOURS_TODAY: 'Hours Today',
  WORKLOAD: 'Workload',
} as const;

// Placeholder text
export const PLACEHOLDERS = {
  // Auth/Profile
  ENTER_NAME: 'Enter your full name',
  ENTER_EMAIL: 'Enter your email address',
  ENTER_PASSWORD: 'Enter your password',
  CREATE_PASSWORD: 'Create a strong password',
  CONFIRM_PASSWORD: 'Confirm your password',
  CURRENT_PASSWORD: 'Enter your current password',
  NEW_PASSWORD: 'Enter your new password',
  PHONE: '+1 (555) 123-4567',
  JOB_TITLE: 'e.g. Software Engineer',
  COMPANY: 'e.g. Tech Corp Inc.',
  BIO: 'Tell us about yourself...',

  // Search
  SEARCH: 'Search...',
  SEARCH_USERS: 'Search users...',
  SEARCH_PAGES: 'Search for pages or press Ctrl+Key...',

  // Tasks
  SELECT_TASK: 'Select a task',
  SELECT_PROJECT: 'Select project',
  SELECT_CLIENT: 'Select a client',
  SELECT_CATEGORY: 'Select a category',
  SELECT_STATUS: 'Select status',
  SELECT_TEAM: 'Select a team',
  SELECT_TEAM_OF_WORK: 'Select team of work',
  SELECT_SESSION_TYPE: 'Select a session type',
  TASK_DESCRIPTION: 'Describe the task details...',
  TASK_NAME: 'Enter task name',
  HOURS: '0.0',
  TEAM_NAME: 'Team name...',

  // Team
  ENTER_FIRST_NAME: 'Enter first name',
  ENTER_EMAIL_ADDRESS: 'Enter email address',
  ENTER_CURRENT_TASK: 'Enter current task',
  CUSTOM_TEAM_OF_WORK: 'Enter custom team of work',

  // Forms
  PROJECT_DESCRIPTION: 'Describe the project task or activity...',
  CLIENT_DESCRIPTION: 'Describe the client meeting or call...',
  SCHEDULE_DESCRIPTION: 'Describe your schedule plan in detail...',
  SESSION_TITLE: 'Enter session title...',
  ADD_COMMENT: 'Add a comment... Use @ to mention team members',

  // Theme
  THEME_NAME: 'e.g., My Custom Theme',
  THEME_DESCRIPTION: 'Brief description of your theme',

  // 2FA
  TWO_FA_CODE: 'Enter 6-digit code',
} as const;

// Link text
export const LINK_TEXT = {
  DONT_HAVE_ACCOUNT: "Don't have an account?",
  ALREADY_HAVE_ACCOUNT: 'Already have an account?',
  FORGOT_PASSWORD: 'Forgot password?',
  OR: 'or',
} as const;

// App branding
export const BRANDING = {
  APP_NAME: 'Chrono',
  COPYRIGHT: '2024 Chrono',
  TAGLINE: 'Time tracking made simple',
} as const;

// Tooltip text
export const TOOLTIPS = {
  EDIT: 'Edit',
  DELETE: 'Delete',
  EDIT_CLIENT: 'Edit client',
  DELETE_CLIENT: 'Delete client',
  EDIT_EVENT: 'Edit this event',
  DELETE_EVENT: 'Delete this event',
  PREVIOUS: 'Go to previous period',
  NEXT: 'Go to next period',
  TODAY: "Jump to today's date",
  EXPORT_PDF: 'Export calendar to PDF',
  EMAIL_READONLY: 'Email cannot be changed',
  VOICE_ENTRY: 'Voice Entry',
  MANUAL_ENTRY: 'Manual Entry',
  CLICK_TO_REMOVE: 'Click to remove task',
} as const;

// Section headers
export const SECTION_HEADERS = {
  // Personalization
  THEME: 'Theme Customization',
  ACCESSIBILITY: 'Accessibility Features',
  SHORTCUTS: 'Keyboard Shortcuts',
  INSIGHTS: 'Productivity Insights & Coaching',
  LANGUAGE: 'Language & Localization',
  ADVANCED_SETTINGS: 'Advanced Settings',

  // Dashboard
  QUICK_ACTIONS: 'Quick Actions',
  WEEKLY_PROGRESS: 'Weekly Progress',
  TIME_DISTRIBUTION: 'Time Distribution',
  CLIENT_DISTRIBUTION: 'Client Distribution',
  PRODUCTIVITY_TRENDS: 'Productivity Trends',

  // Settings
  PROFILE: 'Profile Settings',
  SECURITY: 'Security Settings',
  NOTIFICATIONS: 'Notification Settings',
  BILLING: 'Billing Settings',
  GENERAL_NAVIGATION: 'General Navigation',
  ADVANCED_TIPS: 'Advanced Tips',
} as const;

// Metric card titles
export const METRIC_TITLES = {
  TODAY_FOCUS: "Today's Focus",
  TOTAL_WORK: 'Total Work',
  EFFICIENCY: 'Efficiency',
  WEEKLY_FOCUS: 'Weekly Focus',
  ACHIEVEMENTS: 'Achievements This Week',
  DAILY_HOURS: 'Daily Hours',
  PRODUCTIVITY_PATTERNS: 'Your Productivity Patterns',
  TIME_BY_PROJECT: 'Time by Project',
  TEAM_COMPARISON: 'Team Comparison',
  YOUR_STREAK: 'Your Streak',
  AI_INSIGHTS: 'AI Insights',
} as const;

// Quick action buttons
export const QUICK_ACTIONS = {
  START_TIMER: {
    title: 'Start Timer',
    description: 'Begin tracking time',
  },
  VIEW_REPORTS: {
    title: 'View Reports',
    description: 'Detailed analytics',
  },
  SETTINGS: {
    title: 'Settings',
    description: 'Configure tracking',
  },
} as const;

// Accessibility labels
export const ACCESSIBILITY_LABELS = {
  ANIMATIONS: 'Animations',
  ANIMATIONS_DESC: 'Enable smooth transitions',
  SOUND_EFFECTS: 'Sound Effects',
  SOUND_EFFECTS_DESC: 'Audio feedback for actions',
  HIGH_CONTRAST: 'High Contrast',
  REDUCED_MOTION: 'Reduced Motion',
  SCREEN_READER: 'Screen Reader Mode',
} as const;

// Notes and warnings
export const NOTES = {
  TRANSLATION_INCOMPLETE: 'Some features may display in English until translation is complete.',
  ANALYTICS_REALTIME: 'Analytics updated in real-time from S3 storage',
} as const;
