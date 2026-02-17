import React from 'react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Type, Contrast, MousePointer } from 'lucide-react'
import { AccessibilityFeature } from '../types'
import { useTranslation } from '../i18n/TranslationContext'
import type { ThemeColors } from '@/contexts/ThemeContext'

interface AccessibilitySettingsProps {
  accessibilityFeatures: AccessibilityFeature[]
  themeColors: ThemeColors
}

const FeatureRow: React.FC<{
  feature: AccessibilityFeature
  onToggle: () => void
  accentColor: string
  primaryColor: string
  borderColor: string
}> = ({ feature, onToggle, accentColor, primaryColor, borderColor }) => (
  <div
    className="flex items-center gap-3 sm:gap-4 p-3 sm:p-4 rounded-xl border transition-colors hover:shadow-sm"
    style={{ borderColor }}
  >
    <div
      className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg flex items-center justify-center flex-shrink-0"
      style={{
        backgroundColor: feature.enabled ? `${accentColor}15` : '#f3f4f6',
        color: feature.enabled ? accentColor : '#9ca3af',
      }}
    >
      {feature.icon}
    </div>

    <div className="flex-1 min-w-0">
      <div className="flex items-center gap-2">
        <span className="text-sm font-medium" style={{ color: primaryColor }}>
          {feature.name}
        </span>
        <Badge
          variant="outline"
          className="text-[10px] px-1.5 py-0 capitalize hidden sm:inline-flex"
          style={{ borderColor: `${primaryColor}30`, color: `${primaryColor}99` }}
        >
          {feature.category}
        </Badge>
      </div>
      <p className="text-xs text-gray-500 mt-0.5 line-clamp-1">{feature.description}</p>
    </div>

    <button
      onClick={onToggle}
      className={`relative w-11 h-6 rounded-full transition-colors flex-shrink-0 ${
        feature.enabled ? '' : 'bg-gray-200'
      }`}
      style={feature.enabled ? { backgroundColor: accentColor } : {}}
    >
      <span
        className={`absolute top-0.5 w-5 h-5 rounded-full bg-white shadow-sm transition-transform ${
          feature.enabled ? 'translate-x-[22px]' : 'translate-x-0.5'
        }`}
      />
    </button>
  </div>
)

const QuickAction: React.FC<{
  icon: React.ReactNode
  label: string
  onClick?: () => void
  accentColor: string
}> = ({ icon, label, onClick, accentColor }) => (
  <button
    onClick={onClick}
    className="flex items-center gap-3 p-3 sm:p-4 rounded-xl border border-gray-200 hover:border-gray-300 transition-colors text-left w-full"
  >
    <div
      className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
      style={{ backgroundColor: `${accentColor}10`, color: accentColor }}
    >
      {icon}
    </div>
    <span className="text-sm font-medium text-gray-700">{label}</span>
  </button>
)

const AccessibilitySettings: React.FC<AccessibilitySettingsProps> = ({ accessibilityFeatures, themeColors }) => {
  const { t } = useTranslation()

  const handleFeatureToggle = (_featureId: string) => {
    // TODO: wire up toggle persistence
  }

  const categories = ['visual', 'motor', 'cognitive', 'auditory'] as const
  const grouped = categories.reduce((acc, cat) => {
    const features = accessibilityFeatures.filter(f => f.category === cat)
    if (features.length) acc[cat] = features
    return acc
  }, {} as Record<string, AccessibilityFeature[]>)

  return (
    <div className="space-y-6 sm:space-y-8">
      <div>
        <h2 className="text-lg sm:text-xl font-semibold" style={{ color: themeColors.primary }}>
          {t.headers.accessibilityFeatures}
        </h2>
        <p className="text-sm text-gray-500 mt-1">Adjust settings to make the app work better for you</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <QuickAction
          icon={<Type className="h-4 w-4" />}
          label={t.buttons.increaseTextSize}
          accentColor={themeColors.accent}
        />
        <QuickAction
          icon={<Contrast className="h-4 w-4" />}
          label={t.buttons.highContrast}
          accentColor={themeColors.accent}
        />
        <QuickAction
          icon={<MousePointer className="h-4 w-4" />}
          label={t.buttons.reduceMotion}
          accentColor={themeColors.accent}
        />
      </div>

      {Object.entries(grouped).map(([category, features]) => (
        <div key={category}>
          <h3
            className="text-sm font-medium uppercase tracking-wider mb-3"
            style={{ color: `${themeColors.primary}80` }}
          >
            {category}
          </h3>
          <div className="space-y-2">
            {features.map((feature) => (
              <FeatureRow
                key={feature.id}
                feature={feature}
                onToggle={() => handleFeatureToggle(feature.id)}
                accentColor={themeColors.accent}
                primaryColor={themeColors.primary}
                borderColor={themeColors.border}
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}

export default AccessibilitySettings
