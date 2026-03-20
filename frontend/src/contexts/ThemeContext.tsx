'use client'

import React, { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react'
import { useSession } from 'next-auth/react'
import { getUserThemePreference, getUserCustomThemes } from '@/services/themePreferenceService'

export interface ThemeColors {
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

// default theme colors (light theme - eye-comfort)
const defaultColors: ThemeColors = {
  primary: '#4F6EF7',
  secondary: '#6B7280',
  background: '#F9FAFB',
  accent: '#22C3A6',
  cardBg: '#FFFFFF',
  border: '#E5E7EB'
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

// must match IDs in Personalization/data/mockThemes.ts
const defaultThemes: Record<string, ThemeColors> = {
  'default-light': {
    primary: '#4F6EF7',
    secondary: '#6B7280',
    background: '#F9FAFB',
    accent: '#22C3A6',
    cardBg: '#FFFFFF',
    border: '#E5E7EB'
  },
  'default-dark': {
    primary: '#60A5FA',
    secondary: '#94A3B8',
    background: '#1E293B',
    accent: '#34D399',
    cardBg: '#334155',
    border: '#475569'
  },
  'ocean-breeze': {
    primary: '#0EA5E9',
    secondary: '#0284C7',
    background: '#F0F9FF',
    accent: '#06B6D4',
    cardBg: '#E0F2FE',
    border: '#BAE6FD'
  },
  'forest-green': {
    primary: '#059669',
    secondary: '#047857',
    background: '#F0FDF4',
    accent: '#10B981',
    cardBg: '#DCFCE7',
    border: '#BBF7D0'
  },
  'midnight-purple': {
    primary: '#8B5CF6',
    secondary: '#7C3AED',
    background: '#1E1B4B',
    accent: '#A855F7',
    cardBg: '#312E81',
    border: '#4338CA'
  },
  'high-contrast': {
    primary: '#000000',
    secondary: '#4B5563',
    background: '#FFFFFF',
    accent: '#DC2626',
    cardBg: '#F3F4F6',
    border: '#D1D5DB'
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

  // track if user manually changed theme - prevents database load from overwriting
  const userChangedThemeRef = useRef(false)

  // ref to track current colors for comparison (avoids stale closure issues)
  const currentColorsRef = useRef<ThemeColors>(themeColors)
  currentColorsRef.current = themeColors

  const syncCSSVars = useCallback((colors: ThemeColors) => {
    if (typeof document === 'undefined') return
    const root = document.documentElement
    root.style.setProperty('--chrono-primary', colors.primary)
    root.style.setProperty('--chrono-secondary', colors.secondary)
    root.style.setProperty('--chrono-background', colors.background)
    root.style.setProperty('--chrono-accent', colors.accent)
    root.style.setProperty('--chrono-card-bg', colors.cardBg)
    root.style.setProperty('--chrono-border', colors.border)
  }, [])

  const applyTheme = useCallback((colors: ThemeColors) => {
    const prev = currentColorsRef.current
    const isSame = prev.primary === colors.primary &&
      prev.secondary === colors.secondary &&
      prev.background === colors.background &&
      prev.accent === colors.accent &&
      prev.cardBg === colors.cardBg &&
      prev.border === colors.border
    if (isSame) return

    setThemeColors(colors)
    setThemeVersion(v => v + 1)
    syncCSSVars(colors)
    if (typeof window !== 'undefined') {
      localStorage.setItem('chrono-theme-colors', JSON.stringify(colors))
    }
  }, [syncCSSVars])

  // load theme from localStorage on client mount
  useEffect(() => {
    if (loadedFromLocalStorageRef.current) return
    loadedFromLocalStorageRef.current = true

    const savedTheme = getInitialTheme()
    if (savedTheme.primary !== defaultColors.primary ||
        savedTheme.background !== defaultColors.background) {
      setThemeColors(savedTheme)
      setThemeVersion(v => v + 1)
      syncCSSVars(savedTheme)
    } else {
      syncCSSVars(defaultColors)
    }
  }, [syncCSSVars])

  const setThemeColorsWithStorage = useCallback((colors: ThemeColors) => {
    userChangedThemeRef.current = true
    applyTheme(colors)
  }, [applyTheme])

  // fetch theme from database when user logs in
  useEffect(() => {
    const loadThemeFromDatabase = async () => {
      if (status === 'loading') return

      if (!userEmail) {
        loadedForUserRef.current = null
        setIsLoaded(true)
        return
      }

      if (loadedForUserRef.current === userEmail) return

      try {
        loadedForUserRef.current = userEmail

        const prefs = await getUserThemePreference(userEmail)
        const selectedThemeId = prefs.selectedThemeId

        // don't overwrite if user already changed theme manually
        if (userChangedThemeRef.current) {
          return
        }

        if (defaultThemes[selectedThemeId]) {
          applyTheme(defaultThemes[selectedThemeId])
        } else if (selectedThemeId.startsWith('custom-')) {
          const customThemes = await getUserCustomThemes(userEmail)
          const customTheme = customThemes.find(t => t.themeId === selectedThemeId)

          if (customTheme && !userChangedThemeRef.current) {
            applyTheme({
              primary: customTheme.primaryColor,
              secondary: customTheme.secondaryColor,
              background: customTheme.backgroundColor,
              accent: customTheme.accentColor,
              cardBg: customTheme.cardBgColor || '#F8FAFC',
              border: customTheme.borderColor || '#E2E8F0'
            })
          }
        }
      } catch (err) {
        // keep using localStorage or default theme
      } finally {
        setIsLoaded(true)
      }
    }

    loadThemeFromDatabase()
  }, [userEmail, status, applyTheme])

  return (
    <ThemeContext.Provider value={{ themeColors, setThemeColors: setThemeColorsWithStorage, themeVersion }}>
      {/* show children immediately - we have initial theme from localStorage */}
      {children}
    </ThemeContext.Provider>
  )
}
