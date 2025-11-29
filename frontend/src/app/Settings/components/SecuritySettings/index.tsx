import React from 'react'
import { SecuritySettings as SecuritySettingsType } from '../../types'
import TwoFactorAuthSection from './TwoFactorAuthSection'
import PasswordSection from './PasswordSection'

import ActiveSessionsSection from './ActiveSessionsSection'

interface ThemeColors {
  primary: string
  secondary: string
  background: string
  accent: string
}

interface SecuritySettingsProps {
  securitySettings: SecuritySettingsType
  onUpdate: (settings: Partial<SecuritySettingsType>) => void
  themeColors: ThemeColors
}

const SecuritySettings: React.FC<SecuritySettingsProps> = ({ securitySettings, onUpdate, themeColors }) => {
  return (
    <div className="space-y-6">
      <TwoFactorAuthSection onUpdate={onUpdate} themeColors={themeColors} />
      <PasswordSection
        securitySettings={securitySettings}
        onUpdate={onUpdate}
        themeColors={themeColors}
      />

      <ActiveSessionsSection
        securitySettings={securitySettings}
        onUpdate={onUpdate}
        themeColors={themeColors}
      />
    </div>
  )
}

export default SecuritySettings 