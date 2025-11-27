"use client"

import React, { useState } from 'react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Palette, Accessibility, Keyboard, Brain, Globe } from 'lucide-react'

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

import { TABS, FONT_SIZE } from './constants'
import { useThemeApply } from './hooks/useThemeApply'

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
}> = ({ value, icon: Icon, label }) => (
  <TabsTrigger value={value} className="gap-2">
    <Icon className="h-4 w-4" />
    {label}
  </TabsTrigger>
)

const PersonalizationPage = () => {
  // keeping track of all settings here
  const [activeTab, setActiveTab] = useState(TABS.THEMES)
  const [selectedTheme, setSelectedTheme] = useState('default-light')
  const [fontSize, setFontSize] = useState(FONT_SIZE.DEFAULT)
  const [animationsEnabled, setAnimationsEnabled] = useState(true)
  const [soundEnabled, setSoundEnabled] = useState(true)
  const [selectedLanguage, setSelectedLanguage] = useState('en')

  // grab the full theme object based on which theme id is selected
  const currentTheme = themes.find(theme => theme.id === selectedTheme)

  // get the actual color values from our hook
  const themeColors = useThemeApply(currentTheme)

  // simple toggle handlers for animations and sound
  const handleAnimationsToggle = () => setAnimationsEnabled(!animationsEnabled)
  const handleSoundToggle = () => setSoundEnabled(!soundEnabled)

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
              />
            ))}
          </TabsList>

          {/* themes tab - where all the theme customization happens */}
          <TabsContent value={TABS.THEMES} className="space-y-6">
            <ThemeCustomization
              themes={themes}
              selectedTheme={selectedTheme}
              fontSize={fontSize}
              animationsEnabled={animationsEnabled}
              soundEnabled={soundEnabled}
              themeColors={themeColors}
              onThemeSelect={setSelectedTheme}
              onFontSizeChange={setFontSize}
              onAnimationsToggle={handleAnimationsToggle}
              onSoundToggle={handleSoundToggle}
            />
          </TabsContent>

          {/* accessibility features tab */}
          <TabsContent value={TABS.ACCESSIBILITY} className="space-y-6">
            <AccessibilitySettings accessibilityFeatures={accessibilityFeatures} />
          </TabsContent>

          {/* keyboard shortcuts reference */}
          <TabsContent value={TABS.SHORTCUTS} className="space-y-6">
            <KeyboardShortcuts keyboardShortcuts={keyboardShortcuts} />
          </TabsContent>

          {/* productivity insights and tips */}
          <TabsContent value={TABS.INSIGHTS} className="space-y-6">
            <ProductivityInsights productivityInsights={productivityInsights} />
          </TabsContent>

          {/* language and regional settings */}
          <TabsContent value={TABS.LANGUAGE} className="space-y-6">
            <LanguageSettings
              languages={languages}
              selectedLanguage={selectedLanguage}
              onLanguageSelect={setSelectedLanguage}
            />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}

export default PersonalizationPage
