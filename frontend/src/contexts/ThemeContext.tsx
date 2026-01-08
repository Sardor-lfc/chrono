'use client'

import React, { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react'
import { useSession } from 'next-auth/react'
import { getUserThemePreference, getUserCustomThemes } from '@/services/themePreferenceService'

// theme color values
interface ThemeColors {
  primary: string
  secondary: string
  background: string
  accent: string
  cardBg: string
  border: string
}

interface ThemeContextType {
  themeColors: ThemeColors
  setThemeColors: (colors: ThemeColors) => void
  themeVersion: number  // used to force re-renders when theme changes
}

// default theme colors (light theme)
const defaultColors: ThemeColors = {
  primary: '#3B82F6',
  secondary: '#64748B',
  background: '#FFFFFF',
  accent: '#10B981',
  cardBg: '#F8FAFC',
  border: '#E2E8F0'
}

const ThemeContext = createContext<ThemeContextType>({
  themeColors: defaultColors,
  setThemeColors: () => {},
  themeVersion: 0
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
    accent: '#10B981',
    cardBg: '#F8FAFC',
    border: '#E2E8F0'
  },
  'default-dark': {
    primary: '#60A5FA',
    secondary: '#94A3B8',
    background: '#1F2937',
    accent: '#34D399',
    cardBg: '#374151',
    border: '#4B5563'
  },
  'ocean-breeze': {
    primary: '#0EA5E9',
    secondary: '#06B6D4',
    background: '#F0F9FF',
    accent: '#22D3EE',
    cardBg: '#E0F2FE',
    border: '#BAE6FD'
  },
  'sunset-glow': {
    primary: '#F59E0B',
    secondary: '#EF4444',
    background: '#FFF7ED',
    accent: '#FB923C',
    cardBg: '#FFEDD5',
    border: '#FED7AA'
  },
  'forest-calm': {
    primary: '#10B981',
    secondary: '#059669',
    background: '#F0FDF4',
    accent: '#34D399',
    cardBg: '#DCFCE7',
    border: '#BBF7D0'
  },
  'purple-haze': {
    primary: '#A855F7',
    secondary: '#8B5CF6',
    background: '#FAF5FF',
    accent: '#C084FC',
    cardBg: '#F3E8FF',
    border: '#E9D5FF'
  }
}

// provider that wraps the app
export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [themeColors, setThemeColors] = useState<ThemeColors>(defaultColors)
  const [themeVersion, setThemeVersion] = useState(0)
  const [isLoaded, setIsLoaded] = useState(false)
  const { data: session, status } = useSession()
  const userEmail = session?.user?.email

  // track if we already loaded theme for this user to avoid duplicate fetches
  const loadedForUserRef = useRef<string | null>(null)

  // track if we loaded from localStorage to avoid double-loading
  const loadedFromLocalStorageRef = useRef(false)

  // load theme from localStorage on client mount (SSR can't access localStorage)
  useEffect(() => {
    if (loadedFromLocalStorageRef.current) return
    loadedFromLocalStorageRef.current = true

    const savedTheme = getInitialTheme()
    // check if we actually got a saved theme (not just defaults)
    if (savedTheme.primary !== defaultColors.primary ||
        savedTheme.background !== defaultColors.background) {
      setThemeColors(savedTheme)
      setThemeVersion(v => v + 1)
    }
  }, [])

  // ref to track current colors for comparison (avoids stale closure issues)
  const currentColorsRef = useRef<ThemeColors>(themeColors)
  currentColorsRef.current = themeColors

  // stable setter that saves to localStorage and bumps version to trigger re-renders
  const setThemeColorsWithStorage = useCallback((colors: ThemeColors) => {
    const prev = currentColorsRef.current
    // skip update if colors haven't changed
    const isSame = prev.primary === colors.primary &&
      prev.secondary === colors.secondary &&
      prev.background === colors.background &&
      prev.accent === colors.accent &&
      prev.cardBg === colors.cardBg &&
      prev.border === colors.border
    if (isSame) return

    setThemeColors(colors)
    setThemeVersion(v => v + 1)
    if (typeof window !== 'undefined') {
      localStorage.setItem('chrono-theme-colors', JSON.stringify(colors))
    }
  }, [])

  // fetch theme from database when user logs in
  useEffect(() => {
    const loadThemeFromDatabase = async () => {
      // wait until session is loaded to know if we have a user
      if (status === 'loading') {
        return
      }

      if (!userEmail) {
        loadedForUserRef.current = null
        setIsLoaded(true)
        return
      }

      // skip if we already loaded for this user
      if (loadedForUserRef.current === userEmail) {
        return
      }

      try {
        // mark that we're loading for this user
        loadedForUserRef.current = userEmail

        // fetch user's theme preference from database
        const prefs = await getUserThemePreference(userEmail)
        const selectedThemeId = prefs.selectedThemeId

        // check if it's a default theme
        if (defaultThemes[selectedThemeId]) {
          const dbColors = defaultThemes[selectedThemeId]
          setThemeColorsWithStorage(dbColors)
        } else if (selectedThemeId.startsWith('custom-')) {
          // it's a custom theme, fetch custom themes
          const customThemes = await getUserCustomThemes(userEmail)
          const customTheme = customThemes.find(t => t.themeId === selectedThemeId)

          if (customTheme) {
            const dbColors: ThemeColors = {
              primary: customTheme.primaryColor,
              secondary: customTheme.secondaryColor,
              background: customTheme.backgroundColor,
              accent: customTheme.accentColor,
              cardBg: customTheme.cardBgColor || '#F8FAFC',
              border: customTheme.borderColor || '#E2E8F0'
            }
            setThemeColorsWithStorage(dbColors)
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
  }, [userEmail, status, setThemeColorsWithStorage])

  return (
    <ThemeContext.Provider value={{ themeColors, setThemeColors: setThemeColorsWithStorage, themeVersion }}>
      {/* show children immediately - we have initial theme from localStorage */}
      {children}
    </ThemeContext.Provider>
  )
}
