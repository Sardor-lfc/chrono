import React from 'react'
import { Button } from '@/components/ui/button'
import { Download, RotateCcw, ArrowUp, ArrowDown, ArrowLeft, ArrowRight } from 'lucide-react'
import { KeyboardShortcut } from '../types'
import { SHORTCUT_CATEGORIES, KEY_SYMBOLS } from '../constants'
import { useTranslation } from '../i18n/TranslationContext'
import type { ThemeColors } from '@/contexts/ThemeContext'

interface KeyboardShortcutsProps {
  keyboardShortcuts: KeyboardShortcut[]
  themeColors: ThemeColors
}

const getArrowIcon = (key: string) => {
  const cls = 'h-3 w-3'
  const map: Record<string, JSX.Element> = {
    ArrowUp: <ArrowUp className={cls} />,
    ArrowDown: <ArrowDown className={cls} />,
    ArrowLeft: <ArrowLeft className={cls} />,
    ArrowRight: <ArrowRight className={cls} />,
  }
  return map[key]
}

const Key: React.FC<{ name: string }> = ({ name }) => {
  const arrow = getArrowIcon(name)
  const symbol = KEY_SYMBOLS[name as keyof typeof KEY_SYMBOLS]

  return (
    <kbd className="inline-flex items-center justify-center min-w-[28px] h-7 px-2 text-xs font-medium text-gray-700 bg-gray-50 border border-gray-200 rounded-md shadow-[0_1px_0_1px_rgba(0,0,0,0.04)]">
      {arrow || symbol || name}
    </kbd>
  )
}

const ShortcutRow: React.FC<{
  shortcut: KeyboardShortcut
  customizeLabel: string
  borderColor: string
}> = ({ shortcut, customizeLabel, borderColor }) => (
  <div
    className="flex items-center justify-between py-3 px-1 border-b last:border-b-0"
    style={{ borderColor }}
  >
    <span className="text-sm text-gray-700">{shortcut.action}</span>
    <div className="flex items-center gap-2">
      <div className="flex items-center gap-1">
        {shortcut.keys.map((key, i) => (
          <React.Fragment key={i}>
            {i > 0 && <span className="text-xs text-gray-400">+</span>}
            <Key name={key} />
          </React.Fragment>
        ))}
      </div>
      {shortcut.customizable && (
        <button className="text-xs text-gray-400 hover:text-gray-600 transition-colors ml-2">
          {customizeLabel}
        </button>
      )}
    </div>
  </div>
)

const KeyboardShortcuts: React.FC<KeyboardShortcutsProps> = ({ keyboardShortcuts, themeColors }) => {
  const { t } = useTranslation()

  const getByCategory = (cat: string) => keyboardShortcuts.filter(s => s.category === cat)

  const getCategoryTitle = (cat: string) => {
    const titles: Record<string, string> = {
      navigation: t.shortcutCategories.navigation,
      actions: t.shortcutCategories.actions,
      editing: t.shortcutCategories.editing,
      views: t.shortcutCategories.views,
    }
    return titles[cat] || cat
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-semibold" style={{ color: themeColors.primary }}>
            {t.headers.keyboardShortcuts}
          </h2>
          <p className="text-sm text-gray-500 mt-1">Speed up your workflow with keyboard shortcuts</p>
        </div>
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            className="h-9 text-sm"
            style={{ borderColor: themeColors.primary, color: themeColors.primary }}
          >
            <Download className="h-3.5 w-3.5 mr-1.5" />
            {t.buttons.exportShortcuts}
          </Button>
          <Button
            variant="ghost"
            size="sm"
            className="h-9 text-sm text-gray-500"
          >
            <RotateCcw className="h-3.5 w-3.5 mr-1.5" />
            {t.buttons.resetAll}
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {SHORTCUT_CATEGORIES.map((cat) => {
          const shortcuts = getByCategory(cat)
          if (!shortcuts.length) return null

          return (
            <div
              key={cat}
              className="rounded-xl border p-5"
              style={{ borderColor: themeColors.border, backgroundColor: themeColors.cardBg }}
            >
              <h3
                className="text-sm font-medium uppercase tracking-wider mb-1"
                style={{ color: themeColors.primary }}
              >
                {getCategoryTitle(cat)}
              </h3>
              <div>
                {shortcuts.map((s) => (
                  <ShortcutRow
                    key={s.id}
                    shortcut={s}
                    customizeLabel={t.buttons.customize}
                    borderColor={themeColors.border}
                  />
                ))}
              </div>
            </div>
          )
        })}
      </div>

      <div
        className="rounded-xl border p-5"
        style={{ borderColor: themeColors.border, backgroundColor: themeColors.cardBg }}
      >
        <h3 className="text-sm font-medium mb-4" style={{ color: themeColors.primary }}>
          {t.headers.keyboardNavigationTips}
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-gray-400 mb-2">
              {t.headers.generalNavigation}
            </p>
            <ul className="space-y-1.5">
              {[t.navigationTips.useTab, t.navigationTips.useShiftTab, t.navigationTips.useEnterSpace, t.navigationTips.useEscape].map((tip, i) => (
                <li key={i} className="text-sm text-gray-600 flex items-start gap-2">
                  <span className="text-gray-300 mt-0.5">&#8226;</span>
                  {tip}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-gray-400 mb-2">
              {t.headers.advancedTips}
            </p>
            <ul className="space-y-1.5">
              {[t.navigationTips.holdCtrl, t.navigationTips.useArrowKeys, t.navigationTips.typeToSearch, t.navigationTips.useF6].map((tip, i) => (
                <li key={i} className="text-sm text-gray-600 flex items-start gap-2">
                  <span className="text-gray-300 mt-0.5">&#8226;</span>
                  {tip}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}

export default KeyboardShortcuts
