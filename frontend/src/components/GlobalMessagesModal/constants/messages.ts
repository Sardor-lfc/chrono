// Error messages shown to users
export const ERROR_MESSAGES = {
  LOAD_CONVERSATIONS_FAILED: 'Error loading conversations from localStorage',
  SAVE_CONVERSATIONS_FAILED: 'Error saving conversations to localStorage',
  LOAD_TEAM_FAILED: 'Failed to load team members',
  FETCH_TEAM_ERROR: 'Error fetching team members'
} as const

// Placeholder messages
export const PLACEHOLDER_MESSAGES = {
  TYPE_MESSAGE: 'Type a message...',
  SEARCH_CONVERSATIONS: 'Search conversations...',
  NO_CONVERSATIONS: 'No conversations yet',
  SELECT_CONVERSATION: 'Select a conversation to start messaging'
} as const

// UI text constants
export const UI_TEXT = {
  NEW_MESSAGE: 'New Message',
  ONLINE: 'Online',
  OFFLINE: 'Offline',
  NOW: 'now',
  SEND: 'Send'
} as const
