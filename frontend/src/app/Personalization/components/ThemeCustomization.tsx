import React from 'react'
import { Button } from '@/components/ui/button'
import { Plus, RotateCcw, Check, Minus, Trash2 } from 'lucide-react'
import { Theme } from '../types'
import { FONT_SIZE } from '../constants'
import {
  calculateFontSizePercentage,
  adjustFontSize,
  isThemeSelected
} from '../utils'
import { useTranslation } from '../i18n/TranslationContext'
import type { ThemeColors } from '@/contexts/ThemeContext'

interface ThemeCustomizationProps {
  themes: Theme[]
  selectedTheme: string
  fontSize: number
  animationsEnabled: boolean
  soundEnabled: boolean
  themeColors: ThemeColors
  onThemeSelect: (themeId: string) => void
  onFontSizeChange: (fontSize: number) => void
  onAnimationsToggle: () => void
  onSoundToggle: () => void
  onDeleteTheme?: (themeId: string) => void
  onCreateTheme?: () => void
  onResetToDefault?: () => void
}

const ThemeCard: React.FC<{
  theme: Theme
  isSelected: boolean
  onSelect: () => void
  onDelete?: (themeId: string) => void
}> = ({ theme, isSelected, onSelect, onDelete }) => (
  <div
    className={`relative group rounded-xl overflow-hidden cursor-pointer transition-all duration-200 ${
      isSelected ? 'ring-2 ring-offset-2 shadow-lg scale-[1.02]' : 'hover:shadow-md hover:-translate-y-0.5'
    }`}
    style={{
      '--tw-ring-color': isSelected ? theme.preview.primary : undefined,
      borderColor: theme.preview.border,
    } as React.CSSProperties}
    onClick={onSelect}
  >
    <div
      className="h-28 sm:h-32 relative"
      style={{ backgroundColor: theme.preview.background }}
    >
      <div className="absolute inset-0 p-4 flex items-end">
        <div className="flex gap-2 items-center">
          <div className="w-8 h-8 rounded-full shadow-sm" style={{ backgroundColor: theme.preview.primary }} />
          <div className="w-6 h-6 rounded-full shadow-sm" style={{ backgroundColor: theme.preview.secondary }} />
          <div className="w-5 h-5 rounded-full shadow-sm" style={{ backgroundColor: theme.preview.accent }} />
        </div>
      </div>

      {isSelected && (
        <div
          className="absolute top-3 right-3 w-7 h-7 rounded-full flex items-center justify-center"
          style={{ backgroundColor: theme.preview.primary }}
        >
          <Check className="h-4 w-4 text-white" />
        </div>
      )}

      {onDelete && (
        <button
          className="absolute top-3 right-3 w-7 h-7 rounded-full bg-red-500/90 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
          onClick={(e) => {
            e.stopPropagation()
            onDelete(theme.id)
          }}
        >
          <Trash2 className="h-3.5 w-3.5 text-white" />
        </button>
      )}
    </div>

    <div
      className="px-4 py-3 border-t"
      style={{
        backgroundColor: theme.preview.cardBg,
        borderColor: theme.preview.border,
      }}
    >
      <p className="font-medium text-sm" style={{ color: theme.preview.primary }}>
        {theme.name}
      </p>
      <p className="text-xs mt-0.5 text-gray-500 line-clamp-1">{theme.description}</p>
    </div>
  </div>
)

const FontSizeControl: React.FC<{
  fontSize: number
  onChange: (size: number) => void
  primaryColor: string
  accentColor: string
  label: string
}> = ({ fontSize, onChange, primaryColor, accentColor, label }) => (
  <div>
    <div className="flex items-center justify-between mb-3">
      <span className="text-sm font-medium" style={{ color: primaryColor }}>{label}</span>
      <span className="text-sm font-mono tabular-nums px-2 py-0.5 rounded" style={{ backgroundColor: `${accentColor}15`, color: accentColor }}>
        {fontSize}px
      </span>
    </div>
    <div className="flex items-center gap-3">
      <button
        className="w-8 h-8 rounded-lg border flex items-center justify-center transition-colors hover:bg-gray-50"
        onClick={() => onChange(adjustFontSize(fontSize, -FONT_SIZE.STEP))}
      >
        <Minus className="h-3.5 w-3.5 text-gray-600" />
      </button>
      <div className="flex-1 relative h-2 bg-gray-100 rounded-full overflow-hidden">
        <div
          className="absolute inset-y-0 left-0 rounded-full transition-all"
          style={{
            width: `${calculateFontSizePercentage(fontSize)}%`,
            backgroundColor: accentColor,
          }}
        />
      </div>
      <button
        className="w-8 h-8 rounded-lg border flex items-center justify-center transition-colors hover:bg-gray-50"
        onClick={() => onChange(adjustFontSize(fontSize, FONT_SIZE.STEP))}
      >
        <Plus className="h-3.5 w-3.5 text-gray-600" />
      </button>
    </div>
  </div>
)

const ToggleSwitch: React.FC<{
  label: string
  description: string
  enabled: boolean
  onToggle: () => void
  accentColor: string
  primaryColor: string
}> = ({ label, description, enabled, onToggle, accentColor, primaryColor }) => (
  <div className="flex items-center justify-between py-3">
    <div className="pr-4">
      <p className="text-sm font-medium" style={{ color: primaryColor }}>{label}</p>
      <p className="text-xs text-gray-500 mt-0.5">{description}</p>
    </div>
    <button
      onClick={onToggle}
      className={`relative w-11 h-6 rounded-full transition-colors flex-shrink-0 ${
        enabled ? '' : 'bg-gray-200'
      }`}
      style={enabled ? { backgroundColor: accentColor } : {}}
    >
      <span
        className={`absolute top-0.5 w-5 h-5 rounded-full bg-white shadow-sm transition-transform ${
          enabled ? 'translate-x-[22px]' : 'translate-x-0.5'
        }`}
      />
    </button>
  </div>
)

const ThemeCustomization: React.FC<ThemeCustomizationProps> = ({
  themes,
  selectedTheme,
  fontSize,
  animationsEnabled,
  soundEnabled,
  themeColors,
  onThemeSelect,
  onFontSizeChange,
  onAnimationsToggle,
  onSoundToggle,
  onDeleteTheme,
  onCreateTheme,
  onResetToDefault,
}) => {
  const { t } = useTranslation()

  return (
    <div className="space-y-8" style={{ fontSize: `${fontSize}px` }}>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-semibold" style={{ color: themeColors.primary }}>
            {t.headers.themeCustomization}
          </h2>
          <p className="text-sm text-gray-500 mt-1">Pick a theme or create your own</p>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={onCreateTheme}
            className="h-9 text-sm"
            style={{ borderColor: themeColors.primary, color: themeColors.primary }}
          >
            <Plus className="h-3.5 w-3.5 mr-1.5" />
            {t.buttons.createTheme}
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={onResetToDefault}
            className="h-9 text-sm text-gray-500 hover:text-gray-700"
          >
            <RotateCcw className="h-3.5 w-3.5 mr-1.5" />
            {t.buttons.resetDefault}
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        {themes.map((theme) => (
          <ThemeCard
            key={theme.id}
            theme={theme}
            isSelected={isThemeSelected(theme.id, selectedTheme)}
            onSelect={() => onThemeSelect(theme.id)}
            onDelete={theme.category === 'custom' ? onDeleteTheme : undefined}
          />
        ))}
      </div>

      <div
        className="rounded-xl border p-5 sm:p-6 space-y-5"
        style={{ borderColor: themeColors.border, backgroundColor: themeColors.cardBg }}
      >
        <h3 className="text-base font-semibold" style={{ color: themeColors.primary }}>
          {t.headers.additionalThemeSettings}
        </h3>

        <FontSizeControl
          fontSize={fontSize}
          onChange={onFontSizeChange}
          primaryColor={themeColors.primary}
          accentColor={themeColors.accent}
          label={t.labels.fontSize}
        />

        <div className="border-t pt-4" style={{ borderColor: themeColors.border }}>
          <ToggleSwitch
            label={t.labels.animations}
            description={t.labels.animationsDesc}
            enabled={animationsEnabled}
            onToggle={onAnimationsToggle}
            accentColor={themeColors.accent}
            primaryColor={themeColors.primary}
          />
          <ToggleSwitch
            label={t.labels.soundEffects}
            description={t.labels.soundDesc}
            enabled={soundEnabled}
            onToggle={onSoundToggle}
            accentColor={themeColors.accent}
            primaryColor={themeColors.primary}
          />
        </div>
      </div>
    </div>
  )
}

export default ThemeCustomization
