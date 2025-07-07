"use client"

import React, { useState } from 'react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Palette, Accessibility, Keyboard, Brain, Globe } from 'lucide-react'

import { themes } from './data/mockThemes'
import { accessibilityFeatures } from './data/mockAccessibilityFeatures'
import { keyboardShortcuts } from './data/mockKeyboardShortcuts'
import { productivityInsights } from './data/mockProductivityInsights'
import { languages } from './data/mockLanguages'
import PersonalizationHeader from './components/PersonalizationHeader'
import ThemeCustomization from './components/ThemeCustomization'
import AccessibilitySettings from './components/AccessibilitySettings'
import KeyboardShortcuts from './components/KeyboardShortcuts'
import ProductivityInsights from './components/ProductivityInsights'
import LanguageSettings from './components/LanguageSettings'

const PersonalizationPage = () => {
  const [activeTab, setActiveTab] = useState('themes')
  const [selectedTheme, setSelectedTheme] = useState('default-light')
  const [fontSize, setFontSize] = useState(16)
  const [animationsEnabled, setAnimationsEnabled] = useState(true)
  const [soundEnabled, setSoundEnabled] = useState(true)
  const [selectedLanguage, setSelectedLanguage] = useState('en')

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      <PersonalizationHeader />

      <div className="max-w-7xl mx-auto px-6 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-5 lg:w-[600px]">
            <TabsTrigger value="themes" className="gap-2">
              <Palette className="h-4 w-4" />
              Themes
            </TabsTrigger>
            <TabsTrigger value="accessibility" className="gap-2">
              <Accessibility className="h-4 w-4" />
              Accessibility
            </TabsTrigger>
            <TabsTrigger value="shortcuts" className="gap-2">
              <Keyboard className="h-4 w-4" />
              Shortcuts
            </TabsTrigger>
            <TabsTrigger value="insights" className="gap-2">
              <Brain className="h-4 w-4" />
              Insights
            </TabsTrigger>
            <TabsTrigger value="language" className="gap-2">
              <Globe className="h-4 w-4" />
              Language
            </TabsTrigger>
          </TabsList>

          <TabsContent value="themes" className="space-y-6">
            <ThemeCustomization
              themes={themes}
              selectedTheme={selectedTheme}
              fontSize={fontSize}
              animationsEnabled={animationsEnabled}
              soundEnabled={soundEnabled}
              onThemeSelect={setSelectedTheme}
              onFontSizeChange={setFontSize}
              onAnimationsToggle={() => setAnimationsEnabled(!animationsEnabled)}
              onSoundToggle={() => setSoundEnabled(!soundEnabled)}
            />
          </TabsContent>

          <TabsContent value="accessibility" className="space-y-6">
            <AccessibilitySettings accessibilityFeatures={accessibilityFeatures} />
          </TabsContent>

          <TabsContent value="shortcuts" className="space-y-6">
            <KeyboardShortcuts keyboardShortcuts={keyboardShortcuts} />
          </TabsContent>

          <TabsContent value="insights" className="space-y-6">
            <ProductivityInsights productivityInsights={productivityInsights} />
          </TabsContent>

          <TabsContent value="language" className="space-y-6">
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