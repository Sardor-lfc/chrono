/**
 * Keyboard Constants
 *
 * Key symbols and keyboard shortcut definitions.
 * Used in the keyboard shortcuts UI.
 */

// Special key symbols for display
export const KEY_SYMBOLS: Record<string, string> = {
  Enter: '↵',
  Space: '␣',
  Backspace: '⌫',
  Shift: '⇧',
  Alt: '⌥',
  Ctrl: '⌃',
  Command: '⌘',
  Tab: '⇥',
  Escape: '⎋',
  ArrowUp: '↑',
  ArrowDown: '↓',
  ArrowLeft: '←',
  ArrowRight: '→',
};

// Common keyboard shortcuts
export const KEYBOARD_SHORTCUTS = {
  // Navigation
  HOME: { key: 'H', modifier: 'Ctrl', description: 'Go to Home' },
  DASHBOARD: { key: 'D', modifier: 'Ctrl', description: 'Go to Dashboard' },
  SETTINGS: { key: ',', modifier: 'Ctrl', description: 'Open Settings' },
  SEARCH: { key: 'K', modifier: 'Ctrl', description: 'Open Search' },

  // Actions
  SAVE: { key: 'S', modifier: 'Ctrl', description: 'Save' },
  NEW: { key: 'N', modifier: 'Ctrl', description: 'New item' },
  DELETE: { key: 'Delete', modifier: null, description: 'Delete selected' },
  CANCEL: { key: 'Escape', modifier: null, description: 'Cancel/Close' },

  // Timer
  START_TIMER: { key: 'T', modifier: 'Ctrl+Shift', description: 'Start timer' },
  STOP_TIMER: { key: 'T', modifier: 'Ctrl+Alt', description: 'Stop timer' },
} as const;

// Shortcut categories for filtering
export const SHORTCUT_CATEGORY_LABELS = {
  navigation: 'Navigation',
  actions: 'Actions',
  editing: 'Editing',
  views: 'Views',
} as const;
