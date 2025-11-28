import React from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Settings, Type, Contrast, MousePointer } from 'lucide-react'
import { AccessibilityFeature } from '../types'
import { MESSAGES, BUTTON_TEXT } from '../constants'
import { getAccessibilityIconClasses } from '../utils'

interface AccessibilitySettingsProps {
  accessibilityFeatures: AccessibilityFeature[]
  themeColors: {
    primary: string
    secondary: string
    background: string
    accent: string
  }
}

// Individual accessibility feature card
const AccessibilityFeatureCard: React.FC<{
  feature: AccessibilityFeature
  onToggle: () => void
  backgroundColor: string
  primaryColor: string
  accentColor: string
}> = ({ feature, onToggle, backgroundColor, primaryColor, accentColor }) => (
  <Card className="shadow-lg hover:shadow-xl transition-shadow border-2" style={{ backgroundColor, borderColor: accentColor }}>
    <CardContent className="p-6">
      <div className="flex items-start gap-4">
        <div className={`h-12 w-12 rounded-lg flex items-center justify-center ${getAccessibilityIconClasses(feature.enabled)}`}>
          {feature.icon}
        </div>

        <div className="flex-1">
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-semibold" style={{ color: primaryColor }}>{feature.name}</h3>
            <Button
              variant={feature.enabled ? "default" : "outline"}
              size="sm"
              onClick={onToggle}
              style={feature.enabled ? { backgroundColor: accentColor, borderColor: accentColor } : { borderColor: primaryColor, color: primaryColor }}
            >
              {feature.enabled ? BUTTON_TEXT.ENABLED : BUTTON_TEXT.ENABLE}
            </Button>
          </div>
          <p className="text-sm mb-3" style={{ color: '#6B7280' }}>{feature.description}</p>
          <Badge variant="outline" className="capitalize" style={{ borderColor: primaryColor, color: primaryColor }}>
            {feature.category}
          </Badge>
        </div>
      </div>
    </CardContent>
  </Card>
)

// Quick action button for common accessibility features
const QuickActionButton: React.FC<{
  icon: React.ReactNode
  label: string
  onClick?: () => void
}> = ({ icon, label, onClick }) => (
  <Button variant="outline" className="h-16 flex-col gap-2" onClick={onClick}>
    {icon}
    {label}
  </Button>
)

const AccessibilitySettings: React.FC<AccessibilitySettingsProps> = ({ accessibilityFeatures, themeColors }) => {
  // This would normally connect to actual toggle logic
  const handleFeatureToggle = (featureId: string) => {
    console.log('Toggle feature:', featureId)
  }

  return (
    <div className="space-y-6">
      {/* Header section */}
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold" style={{ color: themeColors.primary }}>{MESSAGES.ACCESSIBILITY_HEADER}</h2>
        <Button variant="outline" className="gap-2" style={{ borderColor: themeColors.primary, color: themeColors.primary }}>
          <Settings className="h-4 w-4" />
          {MESSAGES.ADVANCED_SETTINGS}
        </Button>
      </div>

      {/* Accessibility features grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {accessibilityFeatures.map((feature) => (
          <AccessibilityFeatureCard
            key={feature.id}
            feature={feature}
            onToggle={() => handleFeatureToggle(feature.id)}
            backgroundColor={themeColors.background}
            primaryColor={themeColors.primary}
            accentColor={themeColors.accent}
          />
        ))}
      </div>

      {/* Quick actions card */}
      <Card className="shadow-lg border-0" style={{ backgroundColor: themeColors.background }}>
        <CardHeader>
          <CardTitle style={{ color: themeColors.primary }}>Quick Actions</CardTitle>
          <CardDescription>Common accessibility adjustments</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <QuickActionButton
              icon={<Type className="h-5 w-5" />}
              label="Increase Text Size"
            />
            <QuickActionButton
              icon={<Contrast className="h-5 w-5" />}
              label="High Contrast"
            />
            <QuickActionButton
              icon={<MousePointer className="h-5 w-5" />}
              label="Reduce Motion"
            />
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default AccessibilitySettings
