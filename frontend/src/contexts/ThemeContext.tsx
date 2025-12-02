'use client'

import React, { createContext, useContext, useState, useEffect } from 'react'
import { useSession } from 'next-auth/react'
import { getUserThemePreference, getUserCustomThemes } from '@/services/themePreferenceService'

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

// default themes mapping
const defaultThemes: Record<string, ThemeColors> = {
  'default-light': {
    primary: '#3B82F6',
    secondary: '#64748B',
    background: '#FFFFFF',
    accent: '#10B981'
  },
  'default-dark': {
    primary: '#60A5FA',
    secondary: '#94A3B8',
    background: '#1F2937',
    accent: '#34D399'
  },
  'ocean-breeze': {
    primary: '#0EA5E9',
    secondary: '#06B6D4',
    background: '#F0F9FF',
    accent: '#22D3EE'
  },
  'sunset-glow': {
    primary: '#F59E0B',
    secondary: '#EF4444',
    background: '#FFF7ED',
    accent: '#FB923C'
  },
  'forest-calm': {
    primary: '#10B981',
    secondary: '#059669',
    background: '#F0FDF4',
    accent: '#34D399'
  },
  'purple-haze': {
    primary: '#A855F7',
    secondary: '#8B5CF6',
    background: '#FAF5FF',
    accent: '#C084FC'
  }
}

// provider that wraps the app
export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [themeColors, setThemeColors] = useState<ThemeColors>(getInitialTheme)
  const [isLoaded, setIsLoaded] = useState(false)
  const { data: session, status } = useSession()
  const userEmail = session?.user?.email

  // fetch theme from database when user logs in
  useEffect(() => {
    const loadThemeFromDatabase = async () => {
      // wait until session is loaded to know if we have a user
      if (status === 'loading') {
        return
      }

      if (!userEmail) {
        setIsLoaded(true)
        return
      }

      try {
        // fetch user's theme preference from database
        const prefs = await getUserThemePreference(userEmail)
        const selectedThemeId = prefs.selectedThemeId

        // check if it's a default theme
        if (defaultThemes[selectedThemeId]) {
          const dbColors = defaultThemes[selectedThemeId]
          setThemeColors(dbColors)
          // save to localStorage immediately so it persists
          if (typeof window !== 'undefined') {
            localStorage.setItem('chrono-theme-colors', JSON.stringify(dbColors))
          }
        } else if (selectedThemeId.startsWith('custom-')) {
          // it's a custom theme, fetch custom themes
          const customThemes = await getUserCustomThemes(userEmail)
          const customTheme = customThemes.find(t => t.themeId === selectedThemeId)

          if (customTheme) {
            const dbColors = {
              primary: customTheme.primaryColor,
              secondary: customTheme.secondaryColor,
              background: customTheme.backgroundColor,
              accent: customTheme.accentColor
            }
            setThemeColors(dbColors)
            // save to localStorage immediately so it persists
            if (typeof window !== 'undefined') {
              localStorage.setItem('chrono-theme-colors', JSON.stringify(dbColors))
            }
          }
        }
      } catch (error) {
        console.error('Failed to load theme from database:', error)
        // keep using localStorage or default theme
      } finally {
        setIsLoaded(true)
      }
    }

    loadThemeFromDatabase()
  }, [userEmail, status])

  // save to localStorage whenever theme changes (client-side only)
  // this handles manual theme changes from the UI
  useEffect(() => {
    if (typeof window !== 'undefined' && isLoaded) {
      localStorage.setItem('chrono-theme-colors', JSON.stringify(themeColors))
    }
  }, [themeColors, isLoaded])

  return (
    <ThemeContext.Provider value={{ themeColors, setThemeColors }}>
      {/* show children immediately - we have initial theme from localStorage */}
      {children}
    </ThemeContext.Provider>
  )
}
