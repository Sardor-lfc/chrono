import React from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Plus, RotateCcw, Check, Minus, Volume2, VolumeX, Trash2 } from 'lucide-react'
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
  themeColors: {
    primary: string
    secondary: string
    background: string
    accent: string
  }
  onThemeSelect: (themeId: string) => void
  onFontSizeChange: (fontSize: number) => void
  onAnimationsToggle: () => void
  onSoundToggle: () => void
  onDeleteTheme?: (themeId: string) => void
  onCreateTheme?: () => void
  onResetToDefault?: () => void
}

// component for each theme card
// shows the theme name, description and color preview
const ThemeCard: React.FC<{
  theme: Theme
  isSelected: boolean
  onSelect: () => void
  onDelete?: (themeId: string) => void
}> = ({ theme, isSelected, onSelect, onDelete }) => (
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
        <ColorLegend preview={theme.preview} />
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

// shows labels for each color below the preview bar
const ColorLegend: React.FC<{ preview: Theme['preview'] }> = ({ preview }) => (
  <div className="flex gap-2">
    <ColorLabel color={preview.primary} label="Primary" />
    <ColorLabel color={preview.secondary} label="Secondary" />
    <ColorLabel color={preview.accent} label="Accent" />
  </div>
)

// single color label with a tiny bar and text
const ColorLabel: React.FC<{ color: string; label: string }> = ({ color, label }) => (
  <div className="flex-1 text-center">
    <div className="h-3 w-full rounded mb-1" style={{ backgroundColor: color }} />
    <span className="text-xs text-gray-500">{label}</span>
  </div>
)

// lets user adjust font size with plus/minus buttons
// also shows a progress bar of current size
const FontSizeControl: React.FC<{
  fontSize: number
  onChange: (size: number) => void
  primaryColor: string
  secondaryColor: string
  accentColor: string
}> = ({ fontSize, onChange, primaryColor, secondaryColor, accentColor }) => {
  const handleDecrease = () => onChange(adjustFontSize(fontSize, -FONT_SIZE.STEP))
  const handleIncrease = () => onChange(adjustFontSize(fontSize, FONT_SIZE.STEP))

  return (
    <div>
      <label className="text-sm font-medium mb-2 block" style={{ color: primaryColor }}>
        Font Size: {fontSize}px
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

// toggle switch for turning animations and sound on/off
const ToggleSetting: React.FC<{
  title: string
  description: string
  enabled: boolean
  onToggle: () => void
  showIcon?: boolean
  primaryColor: string
  accentColor: string
}> = ({ title, description, enabled, onToggle, showIcon = false, primaryColor, accentColor }) => (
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
  themeColors,
  onThemeSelect,
  onFontSizeChange,
  onAnimationsToggle,
  onSoundToggle,
  onDeleteTheme,
  onCreateTheme,
  onResetToDefault
}) => {
  return (
    <div className="space-y-6" style={{ fontSize: `${fontSize}px` }}>
      {/* top section with title and action buttons */}
      <div className="flex items-center justify-between">
        <h2
          className="text-2xl font-bold transition-colors"
          style={{ color: themeColors.primary }}
        >
          {MESSAGES.THEME_HEADER}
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
            {MESSAGES.CREATE_THEME}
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
            {MESSAGES.RESET_DEFAULT}
          </Button>
        </div>
      </div>

      {/* grid of all available theme cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {themes.map((theme) => (
          <ThemeCard
            key={theme.id}
            theme={theme}
            isSelected={isThemeSelected(theme.id, selectedTheme)}
            onSelect={() => onThemeSelect(theme.id)}
            onDelete={onDeleteTheme}
          />
        ))}
      </div>

      {/* card with extra settings like font size, animations etc */}
      <Card
        className="shadow-lg transition-colors border-2"
        style={{ borderColor: themeColors.accent, backgroundColor: themeColors.background }}
      >
        <CardHeader>
          <CardTitle style={{ color: themeColors.primary }}>
            Additional Theme Settings
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <FontSizeControl
            fontSize={fontSize}
            onChange={onFontSizeChange}
            primaryColor={themeColors.primary}
            secondaryColor={themeColors.secondary}
            accentColor={themeColors.accent}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <ToggleSetting
              title={MESSAGES.ANIMATIONS_LABEL}
              description={MESSAGES.ANIMATIONS_DESC}
              enabled={animationsEnabled}
              onToggle={onAnimationsToggle}
              primaryColor={themeColors.primary}
              accentColor={themeColors.accent}
            />
            <ToggleSetting
              title={MESSAGES.SOUND_LABEL}
              description={MESSAGES.SOUND_DESC}
              enabled={soundEnabled}
              onToggle={onSoundToggle}
              showIcon
              primaryColor={themeColors.primary}
              accentColor={themeColors.accent}
            />
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default ThemeCustomization
