"use client"

import React, { useState, useEffect, useRef } from 'react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Palette, Accessibility, Keyboard, Brain, Globe } from 'lucide-react'
import { toast } from 'sonner'
import { useSession } from 'next-auth/react'

import { themes } from './data/mockThemes'
import { accessibilityFeatures } from './data/mockAccessibilityFeatures'
import { keyboardShortcuts } from './data/mockKeyboardShortcuts'
import { productivityInsights } from './data/mockProductivityInsights'
import { languages } from './data/mockLanguages'

import ThemeCustomization from './components/ThemeCustomization'
import AccessibilitySettings from './components/AccessibilitySettings'
import KeyboardShortcuts from './components/KeyboardShortcuts'
import ProductivityInsights from './components/ProductivityInsights'
import LanguageSettings from './components/LanguageSettings'
import CreateThemeModal from './components/CreateThemeModal'

import { TABS, FONT_SIZE } from './constants'
import { useThemeApply } from './hooks/useThemeApply'
import { useTheme } from '@/contexts/ThemeContext'
import { Theme } from './types'
import {
  getUserThemePreference,
  saveUserThemePreference,
  getUserCustomThemes,
  createCustomTheme as createCustomThemeAPI,
  deleteCustomTheme as deleteCustomThemeAPI
} from '@/services/themePreferenceService'
import { useTranslation } from './i18n/TranslationContext'
import { SupportedLanguage } from './i18n'

// tab config - just icon and value, labels come from translations
const TAB_ICONS = {
  [TABS.THEMES]: Palette,
  [TABS.ACCESSIBILITY]: Accessibility,
  [TABS.SHORTCUTS]: Keyboard,
  [TABS.INSIGHTS]: Brain,
  [TABS.LANGUAGE]: Globe,
} as const

const PersonalizationTabTrigger: React.FC<{
  value: string
  icon: React.ElementType
  label: string
  isActive?: boolean
  primaryColor?: string
  accentColor?: string
}> = ({ value, icon: Icon, label, isActive, primaryColor, accentColor }) => (
  <TabsTrigger
    value={value}
    className="gap-1.5 sm:gap-2 transition-colors px-2 sm:px-3"
    style={
      isActive && primaryColor
        ? { backgroundColor: primaryColor, color: 'white' }
        : accentColor
        ? { borderColor: accentColor }
        : {}
    }
  >
    <Icon className="h-4 w-4 flex-shrink-0" />
    <span className="hidden sm:inline">{label}</span>
  </TabsTrigger>
)

const PersonalizationContent = () => {
  const { t, language, setLanguage } = useTranslation()

  const [activeTab, setActiveTab] = useState<string>(TABS.THEMES)
  const [selectedTheme, setSelectedTheme] = useState('default-light')
  const [fontSize, setFontSize] = useState<number>(FONT_SIZE.DEFAULT)
  const [animationsEnabled, setAnimationsEnabled] = useState(true)
  const [soundEnabled, setSoundEnabled] = useState(true)
  const [availableThemes, setAvailableThemes] = useState(themes)
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [hasUserMadeChanges, setHasUserMadeChanges] = useState(false)

  const loadedForUserRef = useRef<string | null>(null)

  const { setThemeColors, themeColors: contextThemeColors } = useTheme()

  // get user session
  const { data: session } = useSession()
  const userEmail = session?.user?.email || ''

  // load preferences and custom themes from database on mount
  useEffect(() => {
    const loadUserData = async () => {
      if (!userEmail) {
        loadedForUserRef.current = null
        setIsLoading(false)
        return
      }

      // skip if already loaded for this user (prevents duplicate API calls)
      if (loadedForUserRef.current === userEmail) {
        return
      }

      // mark loading to prevent duplicate fetches
      loadedForUserRef.current = userEmail

      try {
        // Load custom themes first (fast, no flickering)
        const customThemes = await getUserCustomThemes(userEmail)

        // Convert custom themes to Theme format
        const convertedThemes: Theme[] = customThemes.map(ct => ({
          id: ct.themeId,
          name: ct.themeName,
          description: ct.description,
          preview: {
            primary: ct.primaryColor,
            secondary: ct.secondaryColor,
            background: ct.backgroundColor,
            accent: ct.accentColor,
            cardBg: ct.cardBgColor || '#F8FAFC',
            border: ct.borderColor || '#E2E8F0'
          },
          category: 'custom' as const
        }))

        // Merge default themes with custom themes
        setAvailableThemes([...themes, ...convertedThemes])

        // Load theme preferences (only to set UI state, not to apply theme)
        const prefs = await getUserThemePreference(userEmail)
        setSelectedTheme(prefs.selectedThemeId)
        setFontSize(prefs.fontSize)
        setAnimationsEnabled(prefs.animationsEnabled)
        setSoundEnabled(prefs.soundEnabled)

      } catch (err) {
        toast.error(t.toasts.loadFailed)
      } finally {
        setIsLoading(false)
      }
    }

    loadUserData()
  }, [userEmail])

  // grab the full theme object based on which theme id is selected
  const currentTheme = availableThemes.find(theme => theme.id === selectedTheme)

  // get the actual color values from our hook
  const themeColors = useThemeApply(currentTheme)

  // apply theme from database on initial load
  useEffect(() => {
    if (isLoading || !currentTheme) return

    setThemeColors({
      primary: currentTheme.preview.primary,
      secondary: currentTheme.preview.secondary,
      background: currentTheme.preview.background,
      accent: currentTheme.preview.accent,
      cardBg: currentTheme.preview.cardBg,
      border: currentTheme.preview.border
    })
    // only run when loading completes, not on every currentTheme change
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isLoading])

  // save preferences to database when they change (debounced)
  useEffect(() => {
    // only save if user actually made changes, not on initial load
    if (!userEmail || isLoading || !hasUserMadeChanges) return

    const timeoutId = setTimeout(() => {
      saveUserThemePreference({
        userEmail,
        selectedThemeId: selectedTheme,
        fontSize,
        animationsEnabled,
        soundEnabled,
        language
      }).then(() => {
        toast.success(t.toasts.preferenceSaved)
      }).catch(() => {
        toast.error(t.toasts.preferenceFailed)
      })
    }, 500)

    return () => {
      clearTimeout(timeoutId)
    }
  }, [selectedTheme, fontSize, animationsEnabled, soundEnabled, userEmail, isLoading, hasUserMadeChanges, language])

  // simple toggle handlers for animations and sound
  const handleAnimationsToggle = () => {
    setAnimationsEnabled(!animationsEnabled)
    setHasUserMadeChanges(true)
  }
  const handleSoundToggle = () => {
    setSoundEnabled(!soundEnabled)
    setHasUserMadeChanges(true)
  }

  // handler for theme selection
  const handleThemeSelect = (themeId: string) => {
    setSelectedTheme(themeId)
    setHasUserMadeChanges(true)

    // immediately apply theme to global context
    const theme = availableThemes.find(t => t.id === themeId)
    if (theme) {
      setThemeColors({
        primary: theme.preview.primary,
        secondary: theme.preview.secondary,
        background: theme.preview.background,
        accent: theme.preview.accent,
        cardBg: theme.preview.cardBg,
        border: theme.preview.border
      })
    }
  }

  // handler for font size change
  const handleFontSizeChange = (size: number) => {
    setFontSize(size)
    setHasUserMadeChanges(true)
  }

  const handleDeleteTheme = async (themeId: string) => {
    if (availableThemes.length <= 1) {
      toast.error(t.toasts.cannotDeleteLast, {
        description: t.toasts.cannotDeleteLastDesc
      })
      return
    }
    if (themeId === selectedTheme) {
      toast.error(t.toasts.cannotDeleteActive, {
        description: t.toasts.cannotDeleteActiveDesc
      })
      return
    }

    const deletedTheme = availableThemes.find(theme => theme.id === themeId)

    try {
      if (userEmail && themeId.startsWith('custom-')) {
        await deleteCustomThemeAPI(userEmail, themeId)
      }

      setAvailableThemes(availableThemes.filter(theme => theme.id !== themeId))

      toast.success(t.toasts.themeDeleted, {
        description: `"${deletedTheme?.name}" ${t.toasts.themeDeletedDesc}`
      })
    } catch (err) {
      toast.error(t.toasts.deleteFailed, {
        description: t.toasts.tryAgainLater
      })
    }
  }

  const handleCreateTheme = async (themeData: {
    name: string
    description: string
    primary: string
    secondary: string
    background: string
    accent: string
    cardBg: string
    border: string
  }) => {
    if (!userEmail) {
      toast.error(t.toasts.loginRequired)
      return
    }

    const themeId = `custom-${Date.now()}`

    const newTheme: Theme = {
      id: themeId,
      name: themeData.name,
      description: themeData.description,
      preview: {
        primary: themeData.primary,
        secondary: themeData.secondary,
        background: themeData.background,
        accent: themeData.accent,
        cardBg: themeData.cardBg,
        border: themeData.border
      },
      category: 'custom'
    }

    try {
      await createCustomThemeAPI(userEmail, {
        themeId,
        themeName: themeData.name,
        description: themeData.description,
        primaryColor: themeData.primary,
        secondaryColor: themeData.secondary,
        backgroundColor: themeData.background,
        accentColor: themeData.accent,
        cardBgColor: themeData.cardBg,
        borderColor: themeData.border
      })

      setAvailableThemes([...availableThemes, newTheme])

      toast.success(t.toasts.themeCreated, {
        description: `"${themeData.name}" ${t.toasts.themeCreatedDesc}`
      })
    } catch (err) {
      toast.error(t.toasts.createFailed, {
        description: t.toasts.tryAgainLater
      })
    }
  }

  const handleResetToDefault = () => {
    setAvailableThemes(themes)

    const isCurrentThemeDefault = themes.some(theme => theme.id === selectedTheme)
    if (!isCurrentThemeDefault) {
      setSelectedTheme('default-light')
    }

    toast.success(t.toasts.themesReset, {
      description: t.toasts.themesResetDesc
    })
  }

  const handleLanguageSelect = (langCode: string) => {
    setLanguage(langCode as SupportedLanguage)
  }

  // map tab values to their translated labels
  const getTabLabel = (tabValue: string) => {
    const labelMap: Record<string, string> = {
      [TABS.THEMES]: t.tabs.themes,
      [TABS.ACCESSIBILITY]: t.tabs.accessibility,
      [TABS.SHORTCUTS]: t.tabs.shortcuts,
      [TABS.INSIGHTS]: t.tabs.insights,
      [TABS.LANGUAGE]: t.tabs.language,
    }
    return labelMap[tabValue] || tabValue
  }

  return (
    <div
      className="min-h-screen transition-colors duration-300"
      style={{ backgroundColor: themeColors.background }}
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-6 py-4 sm:py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-5 lg:w-[600px]">
            {Object.values(TABS).map((tabValue) => (
              <PersonalizationTabTrigger
                key={tabValue}
                value={tabValue}
                icon={TAB_ICONS[tabValue]}
                label={getTabLabel(tabValue)}
                isActive={activeTab === tabValue}
                primaryColor={themeColors.primary}
                accentColor={themeColors.accent}
              />
            ))}
          </TabsList>

          <TabsContent value={TABS.THEMES} className="space-y-6">
            <ThemeCustomization
              themes={availableThemes}
              selectedTheme={selectedTheme}
              fontSize={fontSize}
              animationsEnabled={animationsEnabled}
              soundEnabled={soundEnabled}
              themeColors={themeColors}
              onThemeSelect={handleThemeSelect}
              onFontSizeChange={handleFontSizeChange}
              onAnimationsToggle={handleAnimationsToggle}
              onSoundToggle={handleSoundToggle}
              onDeleteTheme={handleDeleteTheme}
              onCreateTheme={() => setShowCreateModal(true)}
              onResetToDefault={handleResetToDefault}
            />
          </TabsContent>

          <TabsContent value={TABS.ACCESSIBILITY} className="space-y-6">
            <AccessibilitySettings
              accessibilityFeatures={accessibilityFeatures}
              themeColors={themeColors}
            />
          </TabsContent>

          <TabsContent value={TABS.SHORTCUTS} className="space-y-6">
            <KeyboardShortcuts
              keyboardShortcuts={keyboardShortcuts}
              themeColors={themeColors}
            />
          </TabsContent>

          <TabsContent value={TABS.INSIGHTS} className="space-y-6">
            <ProductivityInsights
              productivityInsights={productivityInsights}
              themeColors={themeColors}
            />
          </TabsContent>

          <TabsContent value={TABS.LANGUAGE} className="space-y-6">
            <LanguageSettings
              languages={languages}
              selectedLanguage={language}
              onLanguageSelect={handleLanguageSelect}
              themeColors={themeColors}
            />
          </TabsContent>
        </Tabs>
      </div>

      <CreateThemeModal
        isOpen={showCreateModal}
        onClose={() => setShowCreateModal(false)}
        onCreateTheme={handleCreateTheme}
      />
    </div>
  )
}

export default function PersonalizationPage() {
  return <PersonalizationContent />
}
