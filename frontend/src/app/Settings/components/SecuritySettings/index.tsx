import React from 'react'
import { SecuritySettings as SecuritySettingsType } from '../../types'
import TwoFactorAuthSection from './TwoFactorAuthSection'
import PasswordSection from './PasswordSection'
import SessionTimeoutSection from './SessionTimeoutSection'
import ActiveSessionsSection from './ActiveSessionsSection'

interface SecuritySettingsProps {
  securitySettings: SecuritySettingsType
  onUpdate: (settings: Partial<SecuritySettingsType>) => void
}

const SecuritySettings: React.FC<SecuritySettingsProps> = ({ securitySettings, onUpdate }) => {
  return (
    <div className="space-y-6">
      <TwoFactorAuthSection onUpdate={onUpdate} />
      <PasswordSection 
        securitySettings={securitySettings} 
        onUpdate={onUpdate} 
      />
      <SessionTimeoutSection 
        securitySettings={securitySettings} 
        onUpdate={onUpdate} 
      />
      <ActiveSessionsSection 
        securitySettings={securitySettings} 
        onUpdate={onUpdate} 
      />
    </div>
  )
}

export default SecuritySettings 