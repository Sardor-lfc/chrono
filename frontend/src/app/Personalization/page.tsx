"use client"

import React from 'react'
import { Palette, Accessibility, Keyboard, Brain, Globe } from 'lucide-react'
import { useSession } from 'next-auth/react'

import { accessibilityFeatures } from './data/accessibilityFeatures'
import { keyboardShortcuts } from './data/keyboardShortcuts'
import { languages } from './data/languages'

import ThemeCustomization from './components/ThemeCustomization'
import AccessibilitySettings from './components/AccessibilitySettings'
import KeyboardShortcuts from './components/KeyboardShortcuts'
import ProductivityInsights from './components/ProductivityInsights'
import LanguageSettings from './components/LanguageSettings'
import CreateThemeModal from './components/CreateThemeModal'

import { TABS } from './constants'
import { usePersonalizationSettings } from './hooks/usePersonalizationSettings'
import ProtectedRoute from '@/components/auth/ProtectedRoute'
import { PageLayout } from '@/components/layout'
import { TranslationProvider } from './i18n/TranslationContext'

const TAB_CONFIG = [
  { value: TABS.THEMES, icon: Palette },
  { value: TABS.ACCESSIBILITY, icon: Accessibility },
  { value: TABS.SHORTCUTS, icon: Keyboard },
  { value: TABS.INSIGHTS, icon: Brain },
  { value: TABS.LANGUAGE, icon: Globe },
] as const

const PersonalizationContent = () => {
  const {
    t,
    language,
    activeTab,
    setActiveTab,
    selectedTheme,
    fontSize,
    animationsEnabled,
    soundEnabled,
    accessibilityFeatures: enabledAccessibility,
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
  } = usePersonalizationSettings()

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
              enabledIds={enabledAccessibility}
              onToggle={handleAccessibilityToggle}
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
            <ProductivityInsights themeColors={themeColors} />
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
