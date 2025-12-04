import React from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Download, RotateCcw, Info, ArrowUp, ArrowDown, ArrowLeft, ArrowRight } from 'lucide-react'
import { KeyboardShortcut } from '../types'
import { SHORTCUT_CATEGORIES, MESSAGES, BUTTON_TEXT, KEY_SYMBOLS } from '../constants'

interface KeyboardShortcutsProps {
  keyboardShortcuts: KeyboardShortcut[]
  themeColors: {
    primary: string
    secondary: string
    background: string
    accent: string
  }
}

// Get icon for arrow keys
const getArrowKeyIcon = (key: string) => {
  const className = 'h-3 w-3'
  const icons: Record<string, JSX.Element> = {
    'ArrowUp': <ArrowUp className={className} />,
    'ArrowDown': <ArrowDown className={className} />,
    'ArrowLeft': <ArrowLeft className={className} />,
    'ArrowRight': <ArrowRight className={className} />,
  }
  return icons[key]
}

// Get keyboard key symbol or label
const getKeyLabel = (key: string): string | null => {
  return KEY_SYMBOLS[key as keyof typeof KEY_SYMBOLS] || null
}

// Renders a single keyboard key with appropriate styling
const KeyboardKey: React.FC<{ keyName: string }> = ({ keyName }) => {
  const arrowIcon = getArrowKeyIcon(keyName)
  const keySymbol = getKeyLabel(keyName)

  return (
    <kbd className="px-2 py-1 text-xs font-semibold text-gray-800 bg-gray-100 border border-gray-200 rounded-lg shadow-sm">
      {arrowIcon || keySymbol || keyName}
    </kbd>
  )
}

// Displays a single shortcut row with action and keys
const ShortcutRow: React.FC<{
  shortcut: KeyboardShortcut
}> = ({ shortcut }) => (
  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
    <div>
      <h4 className="font-medium text-gray-900">{shortcut.action}</h4>
    </div>
    <div className="flex items-center gap-2">
      <div className="flex items-center gap-1">
        {shortcut.keys.map((key, index) => (
          <React.Fragment key={index}>
            {index > 0 && <span className="text-gray-400">+</span>}
            <KeyboardKey keyName={key} />
          </React.Fragment>
        ))}
      </div>
      {shortcut.customizable && (
        <Button variant="outline" size="sm">
          {BUTTON_TEXT.CUSTOMIZE}
        </Button>
      )}
    </div>
  </div>
)

// Groups shortcuts by category and displays them in a card
const ShortcutCategoryCard: React.FC<{
  category: string
  shortcuts: KeyboardShortcut[]
  backgroundColor: string
  primaryColor: string
}> = ({ category, shortcuts, backgroundColor, primaryColor }) => (
  <Card className="shadow-lg border-0" style={{ backgroundColor }}>
    <CardHeader>
      <CardTitle className="capitalize" style={{ color: primaryColor }}>{category} Shortcuts</CardTitle>
    </CardHeader>
    <CardContent>
      <div className="space-y-3">
        {shortcuts.map((shortcut) => (
          <ShortcutRow key={shortcut.id} shortcut={shortcut} />
        ))}
      </div>
    </CardContent>
  </Card>
)

// Tips section for keyboard navigation
const NavigationTipsCard: React.FC<{ backgroundColor: string; primaryColor: string; accentColor: string }> = ({ backgroundColor, primaryColor, accentColor }) => (
  <Card className="shadow-lg border-2" style={{ backgroundColor, borderColor: accentColor }}>
    <CardHeader>
      <CardTitle className="flex items-center gap-2" style={{ color: primaryColor }}>
        <Info className="h-5 w-5" style={{ color: accentColor }} />
        Keyboard Navigation Tips
      </CardTitle>
    </CardHeader>
    <CardContent>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
        <TipsColumn
          title="General Navigation"
          tips={[
            'Use Tab to move between elements',
            'Use Shift+Tab to move backwards',
            'Use Enter or Space to activate buttons',
            'Use Escape to close dialogs',
          ]}
        />
        <TipsColumn
          title="Advanced Tips"
          tips={[
            'Hold Ctrl for multiple selections',
            'Use arrow keys in lists and menus',
            'Type to search in dropdown menus',
            'Use F6 to cycle between page sections',
          ]}
        />
      </div>
    </CardContent>
  </Card>
)

// Individual tips column component
const TipsColumn: React.FC<{ title: string; tips: string[] }> = ({ title, tips }) => (
  <div>
    <h4 className="font-medium mb-2">{title}</h4>
    <ul className="space-y-1 text-gray-600">
      {tips.map((tip, index) => (
        <li key={index}>• {tip}</li>
      ))}
    </ul>
  </div>
)

const KeyboardShortcuts: React.FC<KeyboardShortcutsProps> = ({ keyboardShortcuts, themeColors }) => {
  // Filter shortcuts by category
  const getShortcutsByCategory = (category: string) => {
    return keyboardShortcuts.filter(shortcut => shortcut.category === category)
  }

  return (
    <div className="space-y-6">
      {/* Header section */}
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold" style={{ color: themeColors.primary }}>{MESSAGES.SHORTCUTS_HEADER}</h2>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" style={{ borderColor: themeColors.primary, color: themeColors.primary }}>
            <Download className="h-4 w-4 mr-2" />
            {MESSAGES.EXPORT_SHORTCUTS}
          </Button>
          <Button variant="outline" size="sm" style={{ borderColor: themeColors.accent, color: themeColors.accent }}>
            <RotateCcw className="h-4 w-4 mr-2" />
            {MESSAGES.RESET_ALL}
          </Button>
        </div>
      </div>

      {/* Shortcut categories */}
      <div className="space-y-6">
        {SHORTCUT_CATEGORIES.map((category) => (
          <ShortcutCategoryCard
            key={category}
            category={category}
            shortcuts={getShortcutsByCategory(category)}
            backgroundColor={themeColors.background}
            primaryColor={themeColors.primary}
          />
        ))}
      </div>

      {/* Navigation tips card */}
      <NavigationTipsCard backgroundColor={themeColors.background} primaryColor={themeColors.primary} accentColor={themeColors.accent} />
    </div>
  )
}

export default KeyboardShortcuts
