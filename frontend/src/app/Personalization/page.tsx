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

// config for all the tabs we have
// each tab has a value, icon and label to show
const TAB_CONFIG = [
  {
    value: TABS.THEMES,
    icon: Palette,
    label: 'Themes',
  },
  {
    value: TABS.ACCESSIBILITY,
    icon: Accessibility,
    label: 'Accessibility',
  },
  {
    value: TABS.SHORTCUTS,
    icon: Keyboard,
    label: 'Shortcuts',
  },
  {
    value: TABS.INSIGHTS,
    icon: Brain,
    label: 'Insights',
  },
  {
    value: TABS.LANGUAGE,
    icon: Globe,
    label: 'Language',
  },
] as const

// small component for rendering each tab button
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
    className="gap-2 transition-colors"
    style={
      isActive && primaryColor
        ? { backgroundColor: primaryColor, color: 'white' }
        : accentColor
        ? { borderColor: accentColor }
        : {}
    }
  >
    <Icon className="h-4 w-4" />
    {label}
  </TabsTrigger>
)

const PersonalizationPage = () => {
  // keeping track of all settings here
  const [activeTab, setActiveTab] = useState<string>(TABS.THEMES)
  const [selectedTheme, setSelectedTheme] = useState('default-light')
  const [fontSize, setFontSize] = useState<number>(FONT_SIZE.DEFAULT)
  const [animationsEnabled, setAnimationsEnabled] = useState(true)
  const [soundEnabled, setSoundEnabled] = useState(true)
  const [selectedLanguage, setSelectedLanguage] = useState('en')
  const [availableThemes, setAvailableThemes] = useState(themes)
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [hasUserMadeChanges, setHasUserMadeChanges] = useState(false)

  // prevents duplicate fetches when component re-renders
  const loadedForUserRef = useRef<string | null>(null)

  // get the global theme context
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

      } catch (error) {
        console.error('Failed to load user preferences:', error)
        toast.error('Failed to load theme preferences')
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

  // whenever selectedTheme changes, update the global theme context
  useEffect(() => {
    if (currentTheme && !isLoading) {
      const colors = {
        primary: currentTheme.preview.primary,
        secondary: currentTheme.preview.secondary,
        background: currentTheme.preview.background,
        accent: currentTheme.preview.accent,
        cardBg: currentTheme.preview.cardBg,
        border: currentTheme.preview.border
      }
      setThemeColors(colors)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedTheme, isLoading])

  // save preferences to database when they change (debounced)
  useEffect(() => {
    // only save if user actually made changes, not on initial load
    if (!userEmail || isLoading || !hasUserMadeChanges) return

    const timeoutId = setTimeout(() => {
      console.log('[Personalization] Saving theme preference:', selectedTheme)
      saveUserThemePreference({
        userEmail,
        selectedThemeId: selectedTheme,
        fontSize,
        animationsEnabled,
        soundEnabled
      }).then(() => {
        console.log('[Personalization] Theme saved successfully')
        toast.success('Theme preference saved')
      }).catch(error => {
        console.error('Failed to save theme preference:', error)
        toast.error('Failed to save theme preference')
      })
    }, 500) // wait 500ms after last change before saving

    return () => {
      clearTimeout(timeoutId)
    }
  }, [selectedTheme, fontSize, animationsEnabled, soundEnabled, userEmail, isLoading, hasUserMadeChanges])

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
  }

  // handler for font size change
  const handleFontSizeChange = (size: number) => {
    setFontSize(size)
    setHasUserMadeChanges(true)
  }

  // delete theme handler
  const handleDeleteTheme = async (themeId: string) => {
    // don't allow deleting if it's the only theme or currently selected
    if (availableThemes.length <= 1) {
      toast.error('Cannot delete the last theme!', {
        description: 'You must have at least one theme available.'
      })
      return
    }
    if (themeId === selectedTheme) {
      toast.error('Cannot delete active theme', {
        description: 'Please select a different theme first before deleting this one.'
      })
      return
    }

    // find the theme name for the success message
    const deletedTheme = availableThemes.find(theme => theme.id === themeId)

    try {
      // Delete from database if it's a custom theme and user is logged in
      if (userEmail && themeId.startsWith('custom-')) {
        await deleteCustomThemeAPI(userEmail, themeId)
      }

      // remove the theme from available themes
      setAvailableThemes(availableThemes.filter(theme => theme.id !== themeId))

      toast.success('Theme deleted successfully', {
        description: `"${deletedTheme?.name}" has been removed from your themes.`
      })
    } catch (error) {
      console.error('Failed to delete theme:', error)
      toast.error('Failed to delete theme', {
        description: 'Please try again later.'
      })
    }
  }

  // create custom theme handler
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
      toast.error('Please log in to create custom themes')
      return
    }

    const themeId = `custom-${Date.now()}`

    // create a new theme object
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
      // Save to database
      await createCustomThemeAPI(userEmail, {
        themeId,
        themeName: themeData.name,
        description: themeData.description,
        primaryColor: themeData.primary,
        secondaryColor: themeData.secondary,
        backgroundColor: themeData.background,
        accentColor: themeData.accent
      })

      // add the new theme to available themes
      setAvailableThemes([...availableThemes, newTheme])

      toast.success('Theme created successfully', {
        description: `"${themeData.name}" has been added to your themes.`
      })
    } catch (error) {
      console.error('Failed to create theme:', error)
      toast.error('Failed to create theme', {
        description: 'Please try again later.'
      })
    }
  }

  // reset to default themes handler
  const handleResetToDefault = () => {
    // reset to the original 6 default themes
    setAvailableThemes(themes)

    // if current selected theme is not in default themes, switch to default-light
    const isCurrentThemeDefault = themes.some(theme => theme.id === selectedTheme)
    if (!isCurrentThemeDefault) {
      setSelectedTheme('default-light')
    }

    toast.success('Themes reset successfully', {
      description: 'All custom themes have been removed and defaults restored.'
    })
  }

  return (
    <div
      className="min-h-screen transition-colors duration-300"
      style={{ backgroundColor: themeColors.background }}
    >
      <div className="max-w-7xl mx-auto px-6 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          {/* render all the tab buttons at the top */}
          <TabsList className="grid w-full grid-cols-5 lg:w-[600px]">
            {TAB_CONFIG.map((tab) => (
              <PersonalizationTabTrigger
                key={tab.value}
                value={tab.value}
                icon={tab.icon}
                label={tab.label}
                isActive={activeTab === tab.value}
                primaryColor={themeColors.primary}
                accentColor={themeColors.accent}
              />
            ))}
          </TabsList>

          {/* themes tab - where all the theme customization happens */}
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

          {/* accessibility features tab */}
          <TabsContent value={TABS.ACCESSIBILITY} className="space-y-6">
            <AccessibilitySettings
              accessibilityFeatures={accessibilityFeatures}
              themeColors={themeColors}
            />
          </TabsContent>

          {/* keyboard shortcuts reference */}
          <TabsContent value={TABS.SHORTCUTS} className="space-y-6">
            <KeyboardShortcuts
              keyboardShortcuts={keyboardShortcuts}
              themeColors={themeColors}
            />
          </TabsContent>

          {/* productivity insights and tips */}
          <TabsContent value={TABS.INSIGHTS} className="space-y-6">
            <ProductivityInsights
              productivityInsights={productivityInsights}
              themeColors={themeColors}
            />
          </TabsContent>

          {/* language and regional settings */}
          <TabsContent value={TABS.LANGUAGE} className="space-y-6">
            <LanguageSettings
              languages={languages}
              selectedLanguage={selectedLanguage}
              onLanguageSelect={setSelectedLanguage}
              themeColors={themeColors}
            />
          </TabsContent>
        </Tabs>
      </div>

      {/* Create Theme Modal */}
      <CreateThemeModal
        isOpen={showCreateModal}
        onClose={() => setShowCreateModal(false)}
        onCreateTheme={handleCreateTheme}
      />
    </div>
  )
}

export default PersonalizationPage
