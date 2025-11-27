import { Theme } from '../types'

// just a simple hook that grabs the theme colors
// we pass these colors to components as inline styles
// if no theme is selected, falls back to default light theme colors
export const useThemeApply = (theme: Theme | undefined) => {
  if (!theme) {
    return {
      primary: '#3B82F6',
      secondary: '#64748B',
      background: '#FFFFFF',
      accent: '#10B981'
    }
  }

  // return the actual theme preview colors so we can use them
  return {
    primary: theme.preview.primary,
    secondary: theme.preview.secondary,
    background: theme.preview.background,
    accent: theme.preview.accent
  }
}
