/**
 * API Endpoints Constants
 *
 * All backend API endpoints used throughout the app.
 * Using a central file makes it easy to update URLs if they change.
 */

// Base URL from environment - used as prefix for all API calls
const API_BASE = process.env.NEXT_PUBLIC_API_URL || '';

// Auth endpoints
export const AUTH_ENDPOINTS = {
  LOGIN: '/api/auth/login',
  REGISTER: `${API_BASE}/api/auth/register`,
  VERIFY_2FA: `${API_BASE}/api/auth/verify-2fa`,
  LOGOUT: `${API_BASE}/api/auth/logout`,
  SETUP_2FA: `${API_BASE}/api/2fa/setup`,
  ENABLE_2FA: `${API_BASE}/api/2fa/verify`,
  DISABLE_2FA: `${API_BASE}/api/2fa/disable`,
  STATUS_2FA: `${API_BASE}/api/2fa/status`,
} as const;

// Profile endpoints
export const PROFILE_ENDPOINTS = {
  BASE: `${API_BASE}/api/profile`,
  GET: `${API_BASE}/api/profile`,
  UPDATE: `${API_BASE}/api/profile`,
  DELETE: `${API_BASE}/api/profile`,
} as const;

// Projects endpoints
export const PROJECT_ENDPOINTS = {
  BASE: `${API_BASE}/api/projects`,
  LIST: `${API_BASE}/api/projects?paginated=false`,
  BY_ID: (id: number) => `${API_BASE}/api/projects/${id}`,
} as const;

// Clients endpoints
export const CLIENT_ENDPOINTS = {
  BASE: `${API_BASE}/api/clients`,
  LIST: `${API_BASE}/api/clients?paginated=false`,
  BY_ID: (id: number) => `${API_BASE}/api/clients/${id}`,
} as const;

// Team members endpoints
export const TEAM_ENDPOINTS = {
  BASE: `${API_BASE}/api/team-members`,
  LIST: `${API_BASE}/api/team-members?paginated=false`,
  BY_ID: (id: number) => `${API_BASE}/api/team-members/${id}`,
} as const;

// Tasks endpoints
export const TASK_ENDPOINTS = {
  BASE: `${API_BASE}/api/tasks`,
  LIST: '/api/tasks',
  BY_ID: (id: number) => `${API_BASE}/api/tasks/${id}`,
} as const;

// Activities endpoints
export const ACTIVITY_ENDPOINTS = {
  BASE: `${API_BASE}/api/activities`,
} as const;

// Sessions endpoints
export const SESSION_ENDPOINTS = {
  BASE: `${API_BASE}/api/sessions`,
  CURRENT: `${API_BASE}/api/sessions/current`,
  REVOKE: (id: string) => `${API_BASE}/api/sessions/${id}`,
  REVOKE_ALL: `${API_BASE}/api/sessions/revoke-all`,
} as const;

// Notifications endpoints
export const NOTIFICATION_ENDPOINTS = {
  BASE: `${API_BASE}/api/notifications`,
  MARK_READ: (id: number) => `${API_BASE}/api/notifications/${id}/read`,
  MARK_ALL_READ: `${API_BASE}/api/notifications/mark-all-read`,
} as const;

// Theme preferences endpoints
export const THEME_ENDPOINTS = {
  PREFERENCES: `${API_BASE}/api/theme-preferences`,
  BY_ID: (id: number) => `${API_BASE}/api/theme-preferences/${id}`,
} as const;

// Calendar endpoints
export const CALENDAR_ENDPOINTS = {
  EVENTS: `${API_BASE}/api/calendar/events`,
} as const;

// Payment endpoints
export const PAYMENT_ENDPOINTS = {
  METHODS: `${API_BASE}/api/payment-methods`,
  BY_ID: (id: number) => `${API_BASE}/api/payment-methods/${id}`,
  SET_DEFAULT: (id: number) => `${API_BASE}/api/payment-methods/${id}/default`,
} as const;

// Gamification endpoints
export const GAMIFICATION_ENDPOINTS = {
  ACHIEVEMENTS: `${API_BASE}/api/achievements`,
  LEADERBOARD: `${API_BASE}/api/leaderboard`,
  CHALLENGES: `${API_BASE}/api/challenges`,
} as const;

// Voice transcription endpoint (Python service)
export const VOICE_ENDPOINTS = {
  TRANSCRIPTIONS: 'http://localhost:8000/transcriptions',
  TRANSCRIBE: 'http://localhost:8000/transcribe',
} as const;

// Analytics endpoints
export const ANALYTICS_ENDPOINTS = {
  VOICE: 'http://localhost:8000/analytics',
} as const;

// Messaging endpoints
export const MESSAGING_ENDPOINTS = {
  CONVERSATIONS: `${API_BASE}/api/messages/conversations`,
  CONVERSATION_BY_ID: (id: string) => `${API_BASE}/api/messages/conversations/${id}`,
  SEND_MESSAGE: (id: string) => `${API_BASE}/api/messages/conversations/${id}/messages`,
  MARK_READ: (id: string) => `${API_BASE}/api/messages/conversations/${id}/read`,
  UNREAD_COUNT: `${API_BASE}/api/messages/unread-count`,
  AVAILABLE_USERS: `${API_BASE}/api/messages/available-users`,
} as const;

// Default values
export const API_DEFAULTS = {
  TIMEZONE: 'America/New_York',
  CONTENT_TYPE: 'application/json',
} as const;
