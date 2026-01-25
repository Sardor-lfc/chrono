import { Theme } from '../types'

// grabs theme colors for inline styling
// falls back to default light theme if no theme selected
export const useThemeApply = (theme: Theme | undefined) => {
  if (!theme) {
    return {
      primary: '#3B82F6',
      secondary: '#64748B',
      background: '#FFFFFF',
      accent: '#10B981',
      cardBg: '#F8FAFC',
      border: '#E2E8F0'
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
