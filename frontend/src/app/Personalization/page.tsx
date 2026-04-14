"use client"

import React, { useState, useEffect, useRef } from 'react'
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
import ProtectedRoute from '@/components/auth/ProtectedRoute'
import { PageLayout } from '@/components/layout'
import { Theme } from './types'
import {
  getUserThemePreference,
  saveUserThemePreference,
  getUserCustomThemes,
  createCustomTheme as createCustomThemeAPI,
  deleteCustomTheme as deleteCustomThemeAPI
} from '@/services/themePreferenceService'
import { useTranslation, TranslationProvider } from './i18n/TranslationContext'
import { SupportedLanguage } from './i18n'

const TAB_CONFIG = [
  { value: TABS.THEMES, icon: Palette },
  { value: TABS.ACCESSIBILITY, icon: Accessibility },
  { value: TABS.SHORTCUTS, icon: Keyboard },
  { value: TABS.INSIGHTS, icon: Brain },
  { value: TABS.LANGUAGE, icon: Globe },
] as const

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
  const { data: session } = useSession()
  const userEmail = session?.user?.email || ''

  useEffect(() => {
    const loadUserData = async () => {
      if (!userEmail) {
        loadedForUserRef.current = null
        setIsLoading(false)
        return
      }

      if (loadedForUserRef.current === userEmail) return
      loadedForUserRef.current = userEmail

      try {
        const customThemes = await getUserCustomThemes(userEmail)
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

        setAvailableThemes([...themes, ...convertedThemes])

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

  const currentTheme = availableThemes.find(theme => theme.id === selectedTheme)
  const themeColors = useThemeApply(currentTheme)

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
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isLoading])

  useEffect(() => {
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

    return () => clearTimeout(timeoutId)
  }, [selectedTheme, fontSize, animationsEnabled, soundEnabled, userEmail, isLoading, hasUserMadeChanges, language])

  const handleAnimationsToggle = () => {
    setAnimationsEnabled(!animationsEnabled)
    setHasUserMadeChanges(true)
  }
  const handleSoundToggle = () => {
    setSoundEnabled(!soundEnabled)
    setHasUserMadeChanges(true)
  }

  const handleThemeSelect = (themeId: string) => {
    setSelectedTheme(themeId)
    setHasUserMadeChanges(true)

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

  const handleFontSizeChange = (size: number) => {
    setFontSize(size)
    setHasUserMadeChanges(true)
  }

  const handleDeleteTheme = async (themeId: string) => {
    if (availableThemes.length <= 1) {
      toast.error(t.toasts.cannotDeleteLast, { description: t.toasts.cannotDeleteLastDesc })
      return
    }
    if (themeId === selectedTheme) {
      toast.error(t.toasts.cannotDeleteActive, { description: t.toasts.cannotDeleteActiveDesc })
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
      toast.error(t.toasts.deleteFailed, { description: t.toasts.tryAgainLater })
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
      toast.error(t.toasts.createFailed, { description: t.toasts.tryAgainLater })
    }
  }

  const handleResetToDefault = () => {
    setAvailableThemes(themes)
    if (!themes.some(theme => theme.id === selectedTheme)) {
      setSelectedTheme('default-light')
    }
    toast.success(t.toasts.themesReset, { description: t.toasts.themesResetDesc })
  }

  const handleLanguageSelect = (langCode: string) => {
    setLanguage(langCode as SupportedLanguage)
  }

  const tabLabels: Record<string, string> = {
    [TABS.THEMES]: t.tabs.themes,
    [TABS.ACCESSIBILITY]: t.tabs.accessibility,
    [TABS.SHORTCUTS]: t.tabs.shortcuts,
    [TABS.INSIGHTS]: t.tabs.insights,
    [TABS.LANGUAGE]: t.tabs.language,
  }

  return (
    <PageLayout maxWidth="5xl">
        <nav className="flex gap-1 mb-8 overflow-x-auto pb-2 -mx-4 px-4 sm:mx-0 sm:px-0 scrollbar-hide">
          {TAB_CONFIG.map(({ value, icon: Icon }) => {
            const isActive = activeTab === value
            return (
              <button
                key={value}
                onClick={() => setActiveTab(value)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
                  isActive ? 'text-white shadow-sm' : 'text-gray-500 hover:text-gray-700 hover:bg-gray-100/60'
                }`}
                style={isActive ? { backgroundColor: themeColors.primary } : {}}
              >
                <Icon className="h-4 w-4 flex-shrink-0" />
                <span className="hidden sm:inline">{tabLabels[value]}</span>
              </button>
            )
          })}
        </nav>

        <div>
          {activeTab === TABS.THEMES && (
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
          )}

          {activeTab === TABS.ACCESSIBILITY && (
            <AccessibilitySettings
              accessibilityFeatures={accessibilityFeatures}
              themeColors={themeColors}
            />
          )}

          {activeTab === TABS.SHORTCUTS && (
            <KeyboardShortcuts
              keyboardShortcuts={keyboardShortcuts}
              themeColors={themeColors}
            />
          )}

          {activeTab === TABS.INSIGHTS && (
            <ProductivityInsights
              productivityInsights={productivityInsights}
              themeColors={themeColors}
            />
          )}

          {activeTab === TABS.LANGUAGE && (
            <LanguageSettings
              languages={languages}
              selectedLanguage={language}
              onLanguageSelect={handleLanguageSelect}
              themeColors={themeColors}
            />
          )}
        </div>

      <CreateThemeModal
        isOpen={showCreateModal}
        onClose={() => setShowCreateModal(false)}
        onCreateTheme={handleCreateTheme}
      />
    </PageLayout>
  )
}

export default function PersonalizationPage() {
  const { data: session } = useSession()

  return (
    <ProtectedRoute>
      <TranslationProvider userEmail={session?.user?.email || undefined}>
        <PersonalizationContent />
      </TranslationProvider>
    </ProtectedRoute>
  )
}
