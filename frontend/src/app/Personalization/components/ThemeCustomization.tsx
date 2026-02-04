import React from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Plus, RotateCcw, Check, Minus, Volume2, VolumeX, Trash2 } from 'lucide-react'
import { Theme } from '../types'
import { FONT_SIZE } from '../constants'
import {
  calculateFontSizePercentage,
  adjustFontSize,
  getThemeCardClasses,
  isThemeSelected
} from '../utils'
import { useTranslation } from '../i18n/TranslationContext'

interface ThemeCustomizationProps {
  themes: Theme[]
  selectedTheme: string
  fontSize: number
  animationsEnabled: boolean
  soundEnabled: boolean
  themeColors: {
    primary: string
    secondary: string
    background: string
    accent: string
    cardBg: string
    border: string
  }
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
  colorLabels: { primary: string; secondary: string; accent: string }
}> = ({ theme, isSelected, onSelect, onDelete, colorLabels }) => (
  <Card
    className={`${getThemeCardClasses(isSelected)} cursor-pointer`}
    onClick={onSelect}
  >
    <CardHeader>
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <CardTitle className="text-lg">{theme.name}</CardTitle>
          <CardDescription>{theme.description}</CardDescription>
        </div>
        <div className="flex items-center gap-2">
          {isSelected && <Check className="h-5 w-5 text-blue-500" />}
          {onDelete && (
            <Button
              variant="ghost"
              size="sm"
              onClick={(e) => {
                e.stopPropagation()
                onDelete(theme.id)
              }}
              className="h-8 w-8 p-0 hover:bg-red-50 hover:text-red-600"
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          )}
        </div>
      </div>
    </CardHeader>

    <CardContent>
      <div className="space-y-3">
        <ColorPreviewBar preview={theme.preview} />
        <ColorLegend preview={theme.preview} labels={colorLabels} />
      </div>
    </CardContent>
  </Card>
)

// preview bar that shows all the theme colors side by side
const ColorPreviewBar: React.FC<{ preview: Theme['preview'] }> = ({ preview }) => (
  <div
    className="h-20 rounded-lg border-2 p-3 flex items-center gap-2"
    style={{ backgroundColor: preview.background }}
  >
    <div className="h-4 w-8 rounded" style={{ backgroundColor: preview.primary }} />
    <div className="h-4 w-6 rounded" style={{ backgroundColor: preview.secondary }} />
    <div className="h-4 w-4 rounded" style={{ backgroundColor: preview.accent }} />
  </div>
)

const ColorLegend: React.FC<{
  preview: Theme['preview']
  labels: { primary: string; secondary: string; accent: string }
}> = ({ preview, labels }) => (
  <div className="flex gap-2">
    <ColorLabel color={preview.primary} label={labels.primary} />
    <ColorLabel color={preview.secondary} label={labels.secondary} />
    <ColorLabel color={preview.accent} label={labels.accent} />
  </div>
)

// single color label with a tiny bar and text
const ColorLabel: React.FC<{ color: string; label: string }> = ({ color, label }) => (
  <div className="flex-1 text-center">
    <div className="h-3 w-full rounded mb-1" style={{ backgroundColor: color }} />
    <span className="text-xs text-gray-500">{label}</span>
  </div>
)

const FontSizeControl: React.FC<{
  fontSize: number
  onChange: (size: number) => void
  primaryColor: string
  secondaryColor: string
  accentColor: string
  label: string
}> = ({ fontSize, onChange, primaryColor, secondaryColor, accentColor, label }) => {
  const handleDecrease = () => onChange(adjustFontSize(fontSize, -FONT_SIZE.STEP))
  const handleIncrease = () => onChange(adjustFontSize(fontSize, FONT_SIZE.STEP))

  return (
    <div>
      <label className="text-sm font-medium mb-2 block" style={{ color: primaryColor }}>
        {label}: {fontSize}px
      </label>
      <div className="flex items-center gap-4">
        <Button
          variant="outline"
          size="sm"
          onClick={handleDecrease}
          style={{ borderColor: secondaryColor }}
        >
          <Minus className="h-4 w-4" />
        </Button>
        {/* progress bar showing current font size */}
        <div className="flex-1 bg-gray-200 rounded-full h-2">
          <div
            className="h-2 rounded-full transition-all"
            style={{
              width: `${calculateFontSizePercentage(fontSize)}%`,
              backgroundColor: accentColor
            }}
          />
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={handleIncrease}
          style={{ borderColor: secondaryColor }}
        >
          <Plus className="h-4 w-4" />
        </Button>
      </div>
    </div>
  )
}

const ToggleSetting: React.FC<{
  title: string
  description: string
  enabled: boolean
  onToggle: () => void
  showIcon?: boolean
  primaryColor: string
  accentColor: string
  buttonLabels: { on: string; off: string }
}> = ({ title, description, enabled, onToggle, showIcon = false, primaryColor, accentColor, buttonLabels }) => (
  <div
    className="flex items-center justify-between p-4 rounded-lg transition-colors"
    style={{ backgroundColor: `${accentColor}15` }}
  >
    <div>
      <h4 className="font-medium" style={{ color: primaryColor }}>{title}</h4>
      <p className="text-sm text-gray-600">{description}</p>
    </div>
    <Button
      variant={enabled ? "default" : "outline"}
      size="sm"
      onClick={onToggle}
      style={enabled ? { backgroundColor: accentColor, borderColor: accentColor } : { borderColor: primaryColor }}
    >
      {showIcon ? (
        enabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />
      ) : (
        enabled ? buttonLabels.on : buttonLabels.off
      )}
    </Button>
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
  onResetToDefault
}) => {
  const { t } = useTranslation()

  const colorLabels = {
    primary: t.labels.primary,
    secondary: t.labels.secondary,
    accent: t.labels.accent,
  }

  const buttonLabels = { on: t.buttons.on, off: t.buttons.off }

  return (
    <div className="space-y-6" style={{ fontSize: `${fontSize}px` }}>
      <div className="flex items-center justify-between">
        <h2
          className="text-2xl font-bold transition-colors"
          style={{ color: themeColors.primary }}
        >
          {t.headers.themeCustomization}
        </h2>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={onCreateTheme}
            style={{
              borderColor: themeColors.primary,
              color: themeColors.primary
            }}
            className="hover:opacity-80 transition-opacity"
          >
            <Plus className="h-4 w-4 mr-2" />
            {t.buttons.createTheme}
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={onResetToDefault}
            style={{
              borderColor: themeColors.accent,
              color: themeColors.accent
            }}
            className="hover:opacity-80 transition-opacity"
          >
            <RotateCcw className="h-4 w-4 mr-2" />
            {t.buttons.resetDefault}
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {themes.map((theme) => (
          <ThemeCard
            key={theme.id}
            theme={theme}
            isSelected={isThemeSelected(theme.id, selectedTheme)}
            onSelect={() => onThemeSelect(theme.id)}
            onDelete={theme.category === 'custom' ? onDeleteTheme : undefined}
            colorLabels={colorLabels}
          />
        ))}
      </div>

      <Card
        className="shadow-lg transition-colors border-2"
        style={{ borderColor: themeColors.accent, backgroundColor: themeColors.background }}
      >
        <CardHeader>
          <CardTitle style={{ color: themeColors.primary }}>
            {t.headers.additionalThemeSettings}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <FontSizeControl
            fontSize={fontSize}
            onChange={onFontSizeChange}
            primaryColor={themeColors.primary}
            secondaryColor={themeColors.secondary}
            accentColor={themeColors.accent}
            label={t.labels.fontSize}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <ToggleSetting
              title={t.labels.animations}
              description={t.labels.animationsDesc}
              enabled={animationsEnabled}
              onToggle={onAnimationsToggle}
              primaryColor={themeColors.primary}
              accentColor={themeColors.accent}
              buttonLabels={buttonLabels}
            />
            <ToggleSetting
              title={t.labels.soundEffects}
              description={t.labels.soundDesc}
              enabled={soundEnabled}
              onToggle={onSoundToggle}
              showIcon
              primaryColor={themeColors.primary}
              accentColor={themeColors.accent}
              buttonLabels={buttonLabels}
            />
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default ThemeCustomization
