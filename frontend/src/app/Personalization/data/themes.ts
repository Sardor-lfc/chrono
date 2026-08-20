import { Theme } from '../types'

export const themes: Theme[] = [
  {
    id: 'default-light',
    name: 'Default Light',
    description: 'Soft, eye-friendly theme for long sessions',
    preview: {
      primary: '#4F6EF7',
      secondary: '#6B7280',
      background: '#F9FAFB',
      accent: '#22C3A6',
      cardBg: '#FFFFFF',
      border: '#E5E7EB'
    },
    category: 'light'
  },
  {
    id: 'default-dark',
    name: 'Default Dark',
    description: 'Easy on the eyes for night work',
    preview: {
      primary: '#60A5FA',
      secondary: '#94A3B8',
      background: '#1E293B',
      accent: '#34D399',
      cardBg: '#334155',
      border: '#475569'
    },
    category: 'dark'
  },
  {
    id: 'ocean-breeze',
    name: 'Ocean Breeze',
    description: 'Calming blue tones',
    preview: {
      primary: '#0EA5E9',
      secondary: '#0284C7',
      background: '#F0F9FF',
      accent: '#06B6D4',
      cardBg: '#E0F2FE',
      border: '#BAE6FD'
    },
    category: 'light'
  },
  {
    id: 'forest-green',
    name: 'Forest Green',
    description: 'Natural and focused',
    preview: {
      primary: '#059669',
      secondary: '#047857',
      background: '#F0FDF4',
      accent: '#10B981',
      cardBg: '#DCFCE7',
      border: '#BBF7D0'
    },
    category: 'light'
  },
  {
    id: 'midnight-purple',
    name: 'Midnight Purple',
    description: 'Elegant dark theme',
    preview: {
      primary: '#8B5CF6',
      secondary: '#7C3AED',
      background: '#1E1B4B',
      accent: '#A855F7',
      cardBg: '#312E81',
      border: '#4338CA'
    },
    category: 'dark'
  },
  {
    id: 'high-contrast',
    name: 'High Contrast',
    description: 'Maximum visibility',
    preview: {
      primary: '#000000',
      secondary: '#4B5563',
      background: '#FFFFFF',
      accent: '#DC2626',
      cardBg: '#F3F4F6',
      border: '#D1D5DB'
    },
    category: 'high-contrast'
  }
]
