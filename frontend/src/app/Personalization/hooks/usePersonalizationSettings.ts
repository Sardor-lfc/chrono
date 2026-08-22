import { useEffect, useRef, useState } from 'react'
import { toast } from 'sonner'
import { useSession } from 'next-auth/react'

import { themes } from '../data/themes'
import { TABS, FONT_SIZE } from '../constants'
import { useThemeApply } from './useThemeApply'
import { useTheme } from '@/contexts/ThemeContext'
import { Theme } from '../types'
import {
  getUserThemePreference,
  saveUserThemePreference,
  getUserCustomThemes,
  createCustomTheme as createCustomThemeAPI,
  deleteCustomTheme as deleteCustomThemeAPI
} from '@/services/themePreferenceService'
import { useTranslation } from '../i18n/TranslationContext'
import { SupportedLanguage } from '../i18n'

interface CreateThemeInput {
  name: string
  description: string
  primary: string
  secondary: string
  background: string
  accent: string
  cardBg: string
  border: string
}

export function usePersonalizationSettings() {
  const { t, language, setLanguage } = useTranslation()
  const {
    setThemeColors,
    accessibilityFeatures,
    setAccessibilityFeatures,
    animationsEnabled,
    setAnimationsEnabled
  } = useTheme()
  const { data: session } = useSession()
  const userEmail = session?.user?.email || ''

  const [activeTab, setActiveTab] = useState<string>(TABS.THEMES)
  const [selectedTheme, setSelectedTheme] = useState('default-light')
  const [fontSize, setFontSize] = useState<number>(FONT_SIZE.DEFAULT)
  const [soundEnabled, setSoundEnabled] = useState(true)
  const [availableThemes, setAvailableThemes] = useState(themes)
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [hasUserMadeChanges, setHasUserMadeChanges] = useState(false)

  const loadedForUserRef = useRef<string | null>(null)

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
        language,
        accessibilityFeatures
      }).then(() => {
        toast.success(t.toasts.preferenceSaved)
      }).catch(() => {
        toast.error(t.toasts.preferenceFailed)
      })
    }, 500)

    return () => clearTimeout(timeoutId)
  }, [selectedTheme, fontSize, animationsEnabled, soundEnabled, userEmail, isLoading,
      hasUserMadeChanges, language, accessibilityFeatures])

  const handleAnimationsToggle = () => {
    setAnimationsEnabled(!animationsEnabled)
    setHasUserMadeChanges(true)
  }

  const handleAccessibilityToggle = (featureId: string) => {
    const next = accessibilityFeatures.includes(featureId)
      ? accessibilityFeatures.filter(id => id !== featureId)
      : [...accessibilityFeatures, featureId]

    setAccessibilityFeatures(next)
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

  const handleCreateTheme = async (themeData: CreateThemeInput) => {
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

  return {
    t,
    language,
    activeTab,
    setActiveTab,
    selectedTheme,
    fontSize,
    animationsEnabled,
    soundEnabled,
    accessibilityFeatures,
    availableThemes,
    themeColors,
    showCreateModal,
    setShowCreateModal,
    handleThemeSelect,
    handleFontSizeChange,
    handleAnimationsToggle,
    handleAccessibilityToggle,
    handleSoundToggle,
    handleDeleteTheme,
    handleCreateTheme,
    handleResetToDefault,
    handleLanguageSelect,
  }
}
