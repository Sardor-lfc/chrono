import { FONT_SIZE, INSIGHT_COLORS, KEY_SYMBOLS } from './constants'

// Calculate font size slider percentage for display
export const calculateFontSizePercentage = (fontSize: number): number => {
  return ((fontSize - FONT_SIZE.MIN) / (FONT_SIZE.MAX - FONT_SIZE.MIN)) * 100
}

// Adjust font size within boundaries
export const adjustFontSize = (currentSize: number, delta: number): number => {
  const newSize = currentSize + delta
  return Math.max(FONT_SIZE.MIN, Math.min(FONT_SIZE.MAX, newSize))
}

// Get color classes for different insight types
export const getInsightColorClasses = (type: string) => {
  return INSIGHT_COLORS[type as keyof typeof INSIGHT_COLORS] || INSIGHT_COLORS.default
}

// Get keyboard key symbol or label
export const getKeyLabel = (key: string): string | null => {
  return KEY_SYMBOLS[key as keyof typeof KEY_SYMBOLS] || null
}

// Check if a theme is currently selected
export const isThemeSelected = (themeId: string, selectedTheme: string): boolean => {
  return themeId === selectedTheme
}

// Check if a language is currently selected
export const isLanguageSelected = (languageCode: string, selectedLanguage: string): boolean => {
  return languageCode === selectedLanguage
}

// Format impact level for display
export const formatImpactLevel = (impact: string): string => {
  return `${impact} impact`
}

// Generate CSS classes for theme selection
export const getThemeCardClasses = (isSelected: boolean): string => {
  return `cursor-pointer transition-all hover:shadow-lg ${
    isSelected ? 'ring-2 ring-blue-500 shadow-lg' : ''
  }`
}

// Generate CSS classes for language card
export const getLanguageCardClasses = (isSelected: boolean): string => {
  return `cursor-pointer transition-all hover:shadow-md ${
    isSelected ? 'ring-2 ring-blue-500 bg-blue-50' : ''
  }`
}

// Generate CSS classes for accessibility feature icon
export const getAccessibilityIconClasses = (enabled: boolean): string => {
  return enabled
    ? 'bg-green-100 text-green-600'
    : 'bg-gray-100 text-gray-400'
}
