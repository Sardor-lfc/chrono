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
  accessibilityFeatures: string[]
  setAccessibilityFeatures: (features: string[]) => void
  animationsEnabled: boolean
  setAnimationsEnabled: (enabled: boolean) => void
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
  themeVersion: 0,
  accessibilityFeatures: [],
  setAccessibilityFeatures: () => {},
  animationsEnabled: true,
  setAnimationsEnabled: () => {}
})

const A11Y_STORAGE_KEY = 'chrono-a11y'
const MOTION_STORAGE_KEY = 'chrono-animations'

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

// must match IDs in Personalization/data/themes.ts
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
  const [accessibilityFeatures, setAccessibilityFeatures] = useState<string[]>([])
  const [animationsEnabled, setAnimationsEnabled] = useState(true)
  const { data: session, status } = useSession()
  const userEmail = session?.user?.email

  // accessibility flags ride on <html data-a11y="..."> and globals.css picks each one out with
  // a ~= selector. turning animations off is the same as reduced motion so it folds into the set.
  useEffect(() => {
    if (typeof document === 'undefined') return

    const flags = new Set(accessibilityFeatures)
    if (!animationsEnabled) flags.add('reduced-motion')

    const root = document.documentElement
    if (flags.size) root.setAttribute('data-a11y', Array.from(flags).join(' '))
    else root.removeAttribute('data-a11y')
  }, [accessibilityFeatures, animationsEnabled])

  // read the last known flags before the profile request lands, otherwise every page load
  // flashes the unadjusted layout for a moment first
  useEffect(() => {
    if (typeof window === 'undefined') return
    try {
      const saved = localStorage.getItem(A11Y_STORAGE_KEY)
      if (saved) setAccessibilityFeatures(JSON.parse(saved))
      setAnimationsEnabled(localStorage.getItem(MOTION_STORAGE_KEY) !== 'false')
    } catch {
      // corrupt entry, defaults will do
    }
  }, [])

  const applyAccessibility = useCallback((features: string[]) => {
    setAccessibilityFeatures(features)
    if (typeof window !== 'undefined') {
      localStorage.setItem(A11Y_STORAGE_KEY, JSON.stringify(features))
    }
  }, [])

  const applyAnimations = useCallback((enabled: boolean) => {
    setAnimationsEnabled(enabled)
    if (typeof window !== 'undefined') {
      localStorage.setItem(MOTION_STORAGE_KEY, String(enabled))
    }
  }, [])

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

        applyAccessibility(prefs.accessibilityFeatures ?? [])
        applyAnimations(prefs.animationsEnabled ?? true)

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
  }, [userEmail, status, applyTheme, applyAccessibility, applyAnimations])

  return (
    <ThemeContext.Provider value={{
      themeColors,
      setThemeColors: setThemeColorsWithStorage,
      themeVersion,
      accessibilityFeatures,
      setAccessibilityFeatures: applyAccessibility,
      animationsEnabled,
      setAnimationsEnabled: applyAnimations
    }}>
      {/* show children immediately - we have initial theme from localStorage */}
      {children}
    </ThemeContext.Provider>
  )
}
