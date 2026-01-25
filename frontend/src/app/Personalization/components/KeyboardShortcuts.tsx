import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Download, RotateCcw, Info, ArrowUp, ArrowDown, ArrowLeft, ArrowRight } from 'lucide-react'
import { KeyboardShortcut } from '../types'
import { SHORTCUT_CATEGORIES, KEY_SYMBOLS } from '../constants'
import { useTranslation } from '../i18n/TranslationContext'

interface KeyboardShortcutsProps {
  keyboardShortcuts: KeyboardShortcut[]
  themeColors: {
    primary: string
    secondary: string
    background: string
    accent: string
    cardBg: string
    border: string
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

const ShortcutRow: React.FC<{
  shortcut: KeyboardShortcut
  customizeLabel: string
}> = ({ shortcut, customizeLabel }) => (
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
          {customizeLabel}
        </Button>
      )}
    </div>
  </div>
)

const ShortcutCategoryCard: React.FC<{
  category: string
  shortcuts: KeyboardShortcut[]
  backgroundColor: string
  primaryColor: string
  categoryTitle: string
  customizeLabel: string
}> = ({ shortcuts, backgroundColor, primaryColor, categoryTitle, customizeLabel }) => (
  <Card className="shadow-lg border-0" style={{ backgroundColor }}>
    <CardHeader>
      <CardTitle style={{ color: primaryColor }}>{categoryTitle}</CardTitle>
    </CardHeader>
    <CardContent>
      <div className="space-y-3">
        {shortcuts.map((shortcut) => (
          <ShortcutRow key={shortcut.id} shortcut={shortcut} customizeLabel={customizeLabel} />
        ))}
      </div>
    </CardContent>
  </Card>
)

const NavigationTipsCard: React.FC<{
  backgroundColor: string
  primaryColor: string
  accentColor: string
  labels: {
    title: string
    generalTitle: string
    advancedTitle: string
    generalTips: string[]
    advancedTips: string[]
  }
}> = ({ backgroundColor, primaryColor, accentColor, labels }) => (
  <Card className="shadow-lg border-2" style={{ backgroundColor, borderColor: accentColor }}>
    <CardHeader>
      <CardTitle className="flex items-center gap-2" style={{ color: primaryColor }}>
        <Info className="h-5 w-5" style={{ color: accentColor }} />
        {labels.title}
      </CardTitle>
    </CardHeader>
    <CardContent>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
        <TipsColumn title={labels.generalTitle} tips={labels.generalTips} />
        <TipsColumn title={labels.advancedTitle} tips={labels.advancedTips} />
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
  const { t } = useTranslation()

  const getShortcutsByCategory = (category: string) => {
    return keyboardShortcuts.filter(shortcut => shortcut.category === category)
  }

  const getCategoryTitle = (category: string) => {
    const titles: Record<string, string> = {
      navigation: t.shortcutCategories.navigation,
      actions: t.shortcutCategories.actions,
      editing: t.shortcutCategories.editing,
      views: t.shortcutCategories.views,
    }
    return titles[category] || category
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold" style={{ color: themeColors.primary }}>
          {t.headers.keyboardShortcuts}
        </h2>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" style={{ borderColor: themeColors.primary, color: themeColors.primary }}>
            <Download className="h-4 w-4 mr-2" />
            {t.buttons.exportShortcuts}
          </Button>
          <Button variant="outline" size="sm" style={{ borderColor: themeColors.accent, color: themeColors.accent }}>
            <RotateCcw className="h-4 w-4 mr-2" />
            {t.buttons.resetAll}
          </Button>
        </div>
      </div>

      <div className="space-y-6">
        {SHORTCUT_CATEGORIES.map((category) => (
          <ShortcutCategoryCard
            key={category}
            category={category}
            shortcuts={getShortcutsByCategory(category)}
            backgroundColor={themeColors.background}
            primaryColor={themeColors.primary}
            categoryTitle={getCategoryTitle(category)}
            customizeLabel={t.buttons.customize}
          />
        ))}
      </div>

      <NavigationTipsCard
        backgroundColor={themeColors.background}
        primaryColor={themeColors.primary}
        accentColor={themeColors.accent}
        labels={{
          title: t.headers.keyboardNavigationTips,
          generalTitle: t.headers.generalNavigation,
          advancedTitle: t.headers.advancedTips,
          generalTips: [
            t.navigationTips.useTab,
            t.navigationTips.useShiftTab,
            t.navigationTips.useEnterSpace,
            t.navigationTips.useEscape,
          ],
          advancedTips: [
            t.navigationTips.holdCtrl,
            t.navigationTips.useArrowKeys,
            t.navigationTips.typeToSearch,
            t.navigationTips.useF6,
          ],
        }}
      />
    </div>
  )
}

export default KeyboardShortcuts
