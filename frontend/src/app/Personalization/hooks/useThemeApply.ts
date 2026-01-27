import { Theme } from '../types'

// grabs theme colors for inline styling
// falls back to default light theme if no theme selected
export const useThemeApply = (theme: Theme | undefined) => {
  if (!theme) {
    return {
      primary: '#4F6EF7',
      secondary: '#6B7280',
      background: '#F9FAFB',
      accent: '#22C3A6',
      cardBg: '#FFFFFF',
      border: '#E5E7EB'
    }
  }

  return {
    primary: theme.preview.primary,
    secondary: theme.preview.secondary,
    background: theme.preview.background,
    accent: theme.preview.accent,
    cardBg: theme.preview.cardBg,
    border: theme.preview.border
  }
}
