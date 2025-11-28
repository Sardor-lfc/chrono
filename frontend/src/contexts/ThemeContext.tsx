'use client'

import React, { createContext, useContext, useState, useEffect } from 'react'

// theme color values
interface ThemeColors {
  primary: string
  secondary: string
  background: string
  accent: string
}

interface ThemeContextType {
  themeColors: ThemeColors
  setThemeColors: (colors: ThemeColors) => void
}

// default theme colors (light theme)
const defaultColors: ThemeColors = {
  primary: '#3B82F6',
  secondary: '#64748B',
  background: '#FFFFFF',
  accent: '#10B981'
}

const ThemeContext = createContext<ThemeContextType>({
  themeColors: defaultColors,
  setThemeColors: () => {}
})

// hook to use the theme in any component
export const useTheme = () => {
  const context = useContext(ThemeContext)
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider')
  }
  return context
}

// helper to get initial theme from localStorage
const getInitialTheme = (): ThemeColors => {
  if (typeof window !== 'undefined') {
    try {
      const saved = localStorage.getItem('chrono-theme-colors')
      if (saved) {
        return JSON.parse(saved)
      }
    } catch (e) {
      // if parsing fails just use default
    }
  }
  return defaultColors
}

// provider that wraps the app
export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [themeColors, setThemeColors] = useState<ThemeColors>(getInitialTheme)

  // save to localStorage whenever theme changes (client-side only)
  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('chrono-theme-colors', JSON.stringify(themeColors))
    }
  }, [themeColors])

  return (
    <ThemeContext.Provider value={{ themeColors, setThemeColors }}>
      {children}
    </ThemeContext.Provider>
  )
}
