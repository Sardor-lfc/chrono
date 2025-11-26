import React from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Plus, RotateCcw, Check, Minus, Volume2, VolumeX } from 'lucide-react'
import { Theme } from '../types'
import { FONT_SIZE, MESSAGES, BUTTON_TEXT } from '../constants'
import {
  calculateFontSizePercentage,
  adjustFontSize,
  getThemeCardClasses,
  isThemeSelected
} from '../utils'

interface ThemeCustomizationProps {
  themes: Theme[]
  selectedTheme: string
  fontSize: number
  animationsEnabled: boolean
  soundEnabled: boolean
  onThemeSelect: (themeId: string) => void
  onFontSizeChange: (fontSize: number) => void
  onAnimationsToggle: () => void
  onSoundToggle: () => void
}

// Single theme preview card
const ThemeCard: React.FC<{
  theme: Theme
  isSelected: boolean
  onSelect: () => void
}> = ({ theme, isSelected, onSelect }) => (
  <Card
    className={getThemeCardClasses(isSelected)}
    onClick={onSelect}
  >
    <CardHeader>
      <div className="flex items-center justify-between">
        <div>
          <CardTitle className="text-lg">{theme.name}</CardTitle>
          <CardDescription>{theme.description}</CardDescription>
        </div>
        {isSelected && <Check className="h-5 w-5 text-blue-500" />}
      </div>
    </CardHeader>

    <CardContent>
      <div className="space-y-3">
        <ColorPreviewBar preview={theme.preview} />
        <ColorLegend preview={theme.preview} />
      </div>
    </CardContent>
  </Card>
)

// Color preview bar showing theme colors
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

// Legend showing color names
const ColorLegend: React.FC<{ preview: Theme['preview'] }> = ({ preview }) => (
  <div className="flex gap-2">
    <ColorLabel color={preview.primary} label="Primary" />
    <ColorLabel color={preview.secondary} label="Secondary" />
    <ColorLabel color={preview.accent} label="Accent" />
  </div>
)

// Individual color label
const ColorLabel: React.FC<{ color: string; label: string }> = ({ color, label }) => (
  <div className="flex-1 text-center">
    <div className="h-3 w-full rounded mb-1" style={{ backgroundColor: color }} />
    <span className="text-xs text-gray-500">{label}</span>
  </div>
)

// Font size slider control
const FontSizeControl: React.FC<{
  fontSize: number
  onChange: (size: number) => void
}> = ({ fontSize, onChange }) => {
  const handleDecrease = () => onChange(adjustFontSize(fontSize, -FONT_SIZE.STEP))
  const handleIncrease = () => onChange(adjustFontSize(fontSize, FONT_SIZE.STEP))

  return (
    <div>
      <label className="text-sm font-medium text-gray-700 mb-2 block">
        Font Size: {fontSize}px
      </label>
      <div className="flex items-center gap-4">
        <Button variant="outline" size="sm" onClick={handleDecrease}>
          <Minus className="h-4 w-4" />
        </Button>
        <div className="flex-1 bg-gray-200 rounded-full h-2">
          <div
            className="bg-blue-600 h-2 rounded-full transition-all"
            style={{ width: `${calculateFontSizePercentage(fontSize)}%` }}
          />
        </div>
        <Button variant="outline" size="sm" onClick={handleIncrease}>
          <Plus className="h-4 w-4" />
        </Button>
      </div>
    </div>
  )
}

// Toggle button for animations and sound
const ToggleSetting: React.FC<{
  title: string
  description: string
  enabled: boolean
  onToggle: () => void
  showIcon?: boolean
}> = ({ title, description, enabled, onToggle, showIcon = false }) => (
  <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
    <div>
      <h4 className="font-medium">{title}</h4>
      <p className="text-sm text-gray-600">{description}</p>
    </div>
    <Button
      variant={enabled ? "default" : "outline"}
      size="sm"
      onClick={onToggle}
    >
      {showIcon ? (
        enabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />
      ) : (
        enabled ? BUTTON_TEXT.ON : BUTTON_TEXT.OFF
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
  onThemeSelect,
  onFontSizeChange,
  onAnimationsToggle,
  onSoundToggle
}) => {
  return (
    <div className="space-y-6">
      {/* Header section with action buttons */}
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">{MESSAGES.THEME_HEADER}</h2>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm">
            <Plus className="h-4 w-4 mr-2" />
            {MESSAGES.CREATE_THEME}
          </Button>
          <Button variant="outline" size="sm">
            <RotateCcw className="h-4 w-4 mr-2" />
            {MESSAGES.RESET_DEFAULT}
          </Button>
        </div>
      </div>

      {/* Theme cards grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {themes.map((theme) => (
          <ThemeCard
            key={theme.id}
            theme={theme}
            isSelected={isThemeSelected(theme.id, selectedTheme)}
            onSelect={() => onThemeSelect(theme.id)}
          />
        ))}
      </div>

      {/* Additional settings card */}
      <Card className="shadow-lg border-0">
        <CardHeader>
          <CardTitle>Additional Theme Settings</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <FontSizeControl fontSize={fontSize} onChange={onFontSizeChange} />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <ToggleSetting
              title={MESSAGES.ANIMATIONS_LABEL}
              description={MESSAGES.ANIMATIONS_DESC}
              enabled={animationsEnabled}
              onToggle={onAnimationsToggle}
            />
            <ToggleSetting
              title={MESSAGES.SOUND_LABEL}
              description={MESSAGES.SOUND_DESC}
              enabled={soundEnabled}
              onToggle={onSoundToggle}
              showIcon
            />
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default ThemeCustomization
