import { KeyboardShortcut } from '../types'

export const keyboardShortcuts: KeyboardShortcut[] = [
  {
    id: 'new-timer',
    action: 'Start New Timer',
    keys: ['Ctrl', 'N'],
    category: 'actions',
    customizable: true
  },
  {
    id: 'pause-timer',
    action: 'Pause/Resume Timer',
    keys: ['Space'],
    category: 'actions',
    customizable: true
  },
  {
    id: 'quick-search',
    action: 'Quick Search',
    keys: ['Ctrl', 'K'],
    category: 'navigation',
    customizable: true
  },
  {
    id: 'dashboard',
    action: 'Go to Dashboard',
    keys: ['G', 'D'],
    category: 'navigation',
    customizable: true
  },
  {
    id: 'projects',
    action: 'Go to Projects',
    keys: ['G', 'P'],
    category: 'navigation',
    customizable: true
  },
  {
    id: 'clients',
    action: 'Go to Clients',
    keys: ['G', 'C'],
    category: 'navigation',
    customizable: true
  },
  {
    id: 'save-entry',
    action: 'Save Time Entry',
    keys: ['Ctrl', 'S'],
    category: 'actions',
    customizable: true
  },
  {
    id: 'delete-entry',
    action: 'Delete Entry',
    keys: ['Delete'],
    category: 'editing',
    customizable: true
  },
  {
    id: 'toggle-theme',
    action: 'Toggle Dark Mode',
    keys: ['Ctrl', 'Shift', 'D'],
    category: 'views',
    customizable: true
  },
  {
    id: 'focus-mode',
    action: 'Toggle Focus Mode',
    keys: ['F'],
    category: 'views',
    customizable: true
  }
] 