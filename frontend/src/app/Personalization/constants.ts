// Tab values for the personalization page
export const TABS = {
  THEMES: 'themes',
  ACCESSIBILITY: 'accessibility',
  SHORTCUTS: 'shortcuts',
  INSIGHTS: 'insights',
  LANGUAGE: 'language',
} as const

// Font size limits
export const FONT_SIZE = {
  MIN: 12,
  MAX: 24,
  DEFAULT: 16,
  STEP: 2,
} as const

// Performance metrics
export const PERFORMANCE_METRICS = {
  FOCUS_SCORE: 87,
  TIME_MANAGEMENT: 92,
  WORK_LIFE_BALANCE: 74,
} as const

// Translation status percentages
export const TRANSLATION_STATUS = {
  INTERFACE: 100,
  DOCUMENTATION: 85,
  EMAIL_TEMPLATES: 92,
} as const

// Shortcut categories for filtering
export const SHORTCUT_CATEGORIES = ['navigation', 'actions', 'editing', 'views'] as const

// Special keyboard key symbols
export const KEY_SYMBOLS = {
  Enter: '↵',
  Space: '␣',
  Backspace: '⌫',
  Shift: '⇧',
  Alt: '⌥',
} as const

// Date format options
export const DATE_FORMATS = [
  { value: 'MM/DD/YYYY', label: 'MM/DD/YYYY (US)' },
  { value: 'DD/MM/YYYY', label: 'DD/MM/YYYY (EU)' },
  { value: 'YYYY-MM-DD', label: 'YYYY-MM-DD (ISO)' },
] as const

// Time format options
export const TIME_FORMATS = [
  { value: '12h', label: '12-hour (AM/PM)' },
  { value: '24h', label: '24-hour' },
] as const

// Currency options
export const CURRENCIES = [
  { value: 'USD', label: 'USD ($)' },
  { value: 'EUR', label: 'EUR (€)' },
  { value: 'GBP', label: 'GBP (£)' },
  { value: 'JPY', label: 'JPY (¥)' },
] as const

// Messages and labels
export const MESSAGES = {
  THEME_HEADER: 'Theme Customization',
  ACCESSIBILITY_HEADER: 'Accessibility Features',
  SHORTCUTS_HEADER: 'Keyboard Shortcuts',
  INSIGHTS_HEADER: 'Productivity Insights & Coaching',
  LANGUAGE_HEADER: 'Language & Localization',

  CREATE_THEME: 'Create Custom Theme',
  RESET_DEFAULT: 'Reset to Default',
  ADVANCED_SETTINGS: 'Advanced Settings',
  EXPORT_SHORTCUTS: 'Export Shortcuts',
  RESET_ALL: 'Reset All',
  INSIGHT_SETTINGS: 'Insight Settings',

  ANIMATIONS_LABEL: 'Animations',
  ANIMATIONS_DESC: 'Enable smooth transitions',
  SOUND_LABEL: 'Sound Effects',
  SOUND_DESC: 'Audio feedback for actions',

  TRANSLATION_NOTE: 'Some features may display in English until translation is complete.',
} as const

// Button text
export const BUTTON_TEXT = {
  ON: 'On',
  OFF: 'Off',
  ENABLED: 'Enabled',
  ENABLE: 'Enable',
  CUSTOMIZE: 'Customize',
  APPLY: 'Apply Suggestion',
  LEARN_MORE: 'Learn More',
  DISMISS: 'Dismiss',
} as const

// Color presets for insights
export const INSIGHT_COLORS = {
  tip: {
    border: 'border-blue-200',
    bg: 'bg-blue-50',
    iconColor: 'text-blue-500',
  },
  warning: {
    border: 'border-yellow-200',
    bg: 'bg-yellow-50',
    iconColor: 'text-yellow-500',
  },
  achievement: {
    border: 'border-green-200',
    bg: 'bg-green-50',
    iconColor: 'text-green-500',
  },
  suggestion: {
    border: 'border-purple-200',
    bg: 'bg-purple-50',
    iconColor: 'text-purple-500',
  },
  default: {
    border: 'border-gray-200',
    bg: 'bg-gray-50',
    iconColor: 'text-gray-500',
  },
} as const

// Badge colors for accessibility features
export const ACCESSIBILITY_ICON_COLORS = {
  enabled: 'bg-green-100 text-green-600',
  disabled: 'bg-gray-100 text-gray-400',
} as const
