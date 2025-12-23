/**
 * Options Constants
 *
 * Dropdown options, select lists, and other choice-based data.
 * Used in forms and filters throughout the app.
 */

// Timezone options
export const TIMEZONE_OPTIONS = [
  { value: 'America/New_York', label: 'Eastern Time (ET)' },
  { value: 'America/Chicago', label: 'Central Time (CT)' },
  { value: 'America/Denver', label: 'Mountain Time (MT)' },
  { value: 'America/Los_Angeles', label: 'Pacific Time (PT)' },
  { value: 'Europe/London', label: 'Greenwich Mean Time (GMT)' },
  { value: 'Europe/Paris', label: 'Central European Time (CET)' },
  { value: 'Asia/Tokyo', label: 'Japan Standard Time (JST)' },
  { value: 'Australia/Sydney', label: 'Australian Eastern Time (AET)' },
] as const;

// Team/Role options for team members
export const TEAM_WORK_OPTIONS = [
  { value: 'backend', label: 'Backend Developer' },
  { value: 'frontend', label: 'Frontend Developer' },
  { value: 'product_manager', label: 'Product Manager' },
  { value: 'design', label: 'UI/UX Designer' },
  { value: 'devops', label: 'DevOps Engineer' },
  { value: 'qa', label: 'Quality Assurance' },
  { value: 'other', label: 'Other' },
] as const;

// Display map for team work (value -> display name)
export const TEAM_WORK_DISPLAY_MAP: Record<string, string> = {
  backend: 'Backend Developer',
  frontend: 'Frontend Developer',
  product_manager: 'Product Manager',
  design: 'UI/UX Designer',
  devops: 'DevOps Engineer',
  qa: 'Quality Assurance',
};

// Status options for team members
export const STATUS_OPTIONS = [
  { value: 'active', label: 'Active' },
  { value: 'break', label: 'Break' },
  { value: 'offline', label: 'Offline' },
] as const;

// Task status options
export const TASK_STATUS_OPTIONS = {
  IN_PROGRESS: 'In Progress',
  COMPLETED: 'Completed',
  ALL: 'All',
} as const;

// Task source options (where it came from)
export const TASK_SOURCE_OPTIONS = {
  MANUAL: 'manual',
  VOICE: 'voice',
  ALL: 'All',
} as const;

// Activity categories
export const ACTIVITY_CATEGORIES = [
  'Coding',
  'Browsing',
  'Work',
  'Study',
  'Exercise',
  'Meeting',
  'Personal',
  'Reading',
  'Writing',
  'Design',
  'Testing',
  'Research',
  'Break',
  'Other',
] as const;

// Session types
export const SESSION_TYPES = [
  'Meeting',
  'Workshop',
  'Training',
  'Break',
  'Other',
] as const;

// Team names (for task assignment)
export const TEAM_NAMES = [
  'Frontend Team',
  'Backend Team',
  'DevOps Team',
  'QA Team',
] as const;

// Date format options
export const DATE_FORMAT_OPTIONS = [
  { value: 'MM/DD/YYYY', label: 'MM/DD/YYYY (US)' },
  { value: 'DD/MM/YYYY', label: 'DD/MM/YYYY (EU)' },
  { value: 'YYYY-MM-DD', label: 'YYYY-MM-DD (ISO)' },
] as const;

// Time format options
export const TIME_FORMAT_OPTIONS = [
  { value: '12h', label: '12-hour (AM/PM)' },
  { value: '24h', label: '24-hour' },
] as const;

// Currency options
export const CURRENCY_OPTIONS = [
  { value: 'USD', label: 'USD ($)' },
  { value: 'EUR', label: 'EUR (€)' },
  { value: 'GBP', label: 'GBP (£)' },
  { value: 'JPY', label: 'JPY (¥)' },
] as const;

// Period type options (for dashboard filters)
export const PERIOD_TYPES = ['today', 'week', 'month'] as const;

// Shortcut categories (for personalization)
export const SHORTCUT_CATEGORIES = ['navigation', 'actions', 'editing', 'views'] as const;

// Tab values for personalization page
export const PERSONALIZATION_TABS = {
  THEMES: 'themes',
  ACCESSIBILITY: 'accessibility',
  SHORTCUTS: 'shortcuts',
  INSIGHTS: 'insights',
  LANGUAGE: 'language',
} as const;

// Notification frequency options
export const NOTIFICATION_FREQUENCY_OPTIONS = [
  { value: 'realtime', label: 'Real-time' },
  { value: 'hourly', label: 'Hourly digest' },
  { value: 'daily', label: 'Daily digest' },
  { value: 'weekly', label: 'Weekly digest' },
  { value: 'never', label: 'Never' },
] as const;

// Fallback data for when API fails
export const FALLBACK_DATA = {
  PROJECTS: ['Project A', 'Project B', 'Project C', 'Project D'],
  CLIENTS: ['Client A', 'Client B', 'Client C', 'Client D'],
  TASKS: ['Task 1', 'Task 2', 'Task 3', 'Task 4'],
  LOADING_PROJECTS: 'Loading projects...',
  LOADING_CLIENTS: 'Loading clients...',
  LOADING_TASKS: 'Loading tasks...',
} as const;

// Default filter settings
export const DEFAULT_FILTERS = {
  STATUS: 'All',
  PROJECT: 'All',
  SOURCE: 'All',
} as const;

// Voice task defaults
export const VOICE_TASK_DEFAULTS = {
  PROJECT: 'General',
  HOURS: 1,
  BUFFER_HOURS: 1,
  TEAM: 'Development',
} as const;

// Team member defaults
export const TEAM_MEMBER_DEFAULTS = {
  AVATAR_URL: '/api/placeholder/32/32',
  CURRENT_TASK: 'Getting started',
  HOURS_TODAY: 0,
  WORKLOAD: 0,
  STATUS: 'active',
  TEAM_OF_WORK: 'Unknown',
} as const;
