import React from 'react'
import { Badge } from '@/components/ui/badge'
import { Type, Contrast, MousePointer } from 'lucide-react'
import { AccessibilityFeature } from '../types'
import { useTranslation } from '../i18n/TranslationContext'
import type { ThemeColors } from '@/contexts/ThemeContext'

interface AccessibilitySettingsProps {
  accessibilityFeatures: AccessibilityFeature[]
  enabledIds: string[]
  onToggle: (featureId: string) => void
  themeColors: ThemeColors
}

const FeatureRow: React.FC<{
  feature: AccessibilityFeature
  enabled: boolean
  onToggle: () => void
  accentColor: string
  primaryColor: string
  borderColor: string
}> = ({ feature, enabled, onToggle, accentColor, primaryColor, borderColor }) => (
  <div
    className="flex items-center gap-3 sm:gap-4 p-3 sm:p-4 rounded-xl border transition-colors hover:shadow-sm"
    style={{ borderColor }}
  >
    <div
      className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg flex items-center justify-center flex-shrink-0"
      style={{
        backgroundColor: enabled ? `${accentColor}15` : '#f3f4f6',
        color: enabled ? accentColor : '#9ca3af',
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
      role="switch"
      aria-checked={enabled}
      aria-label={feature.name}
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

const QuickAction: React.FC<{
  icon: React.ReactNode
  label: string
  active: boolean
  onClick: () => void
  accentColor: string
}> = ({ icon, label, active, onClick, accentColor }) => (
  <button
    onClick={onClick}
    aria-pressed={active}
    className="flex items-center gap-3 p-3 sm:p-4 rounded-xl border transition-colors text-left w-full"
    style={{
      borderColor: active ? accentColor : '#e5e7eb',
      backgroundColor: active ? `${accentColor}08` : 'transparent',
    }}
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

const AccessibilitySettings: React.FC<AccessibilitySettingsProps> = ({
  accessibilityFeatures,
  enabledIds,
  onToggle,
  themeColors,
}) => {
  const { t } = useTranslation()
  const isOn = (id: string) => enabledIds.includes(id)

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
        <p className="text-sm text-gray-500 mt-1">
          These save to your account and apply everywhere, not just this page
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <QuickAction
          icon={<Type className="h-4 w-4" />}
          label={t.buttons.increaseTextSize}
          active={isOn('large-text')}
          onClick={() => onToggle('large-text')}
          accentColor={themeColors.accent}
        />
        <QuickAction
          icon={<Contrast className="h-4 w-4" />}
          label={t.buttons.highContrast}
          active={isOn('high-contrast')}
          onClick={() => onToggle('high-contrast')}
          accentColor={themeColors.accent}
        />
        <QuickAction
          icon={<MousePointer className="h-4 w-4" />}
          label={t.buttons.reduceMotion}
          active={isOn('reduced-motion')}
          onClick={() => onToggle('reduced-motion')}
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
                enabled={isOn(feature.id)}
                onToggle={() => onToggle(feature.id)}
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
