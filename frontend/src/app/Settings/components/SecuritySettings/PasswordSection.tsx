import React, { useState } from 'react'
import { getSession, signOut } from 'next-auth/react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Switch } from '@/components/ui/switch'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog'
import {
  Key,
  AlertTriangle,
  Monitor,
  Eye,
  EyeOff,
  Loader2
} from 'lucide-react'
import { SecuritySettings as SecuritySettingsType } from '../../types'
import ChangePasswordDialog from './ChangePasswordDialog'
import { getTextColor, getSubtextColor, getBorderColor } from '../../utils/themeUtils'
import { useTranslation } from '@/app/Personalization/i18n/TranslationContext'

interface ThemeColors {
  primary: string
  secondary: string
  background: string
  accent: string
}

interface PasswordSectionProps {
  securitySettings: SecuritySettingsType
  onUpdate: (settings: Partial<SecuritySettingsType>) => void
  themeColors: ThemeColors
}

const PasswordSection: React.FC<PasswordSectionProps> = ({ securitySettings, onUpdate, themeColors }) => {
  const { t } = useTranslation()
  const textColor = getTextColor(themeColors.background)
  const subtextColor = getSubtextColor(themeColors.background)
  const [showChangePasswordDialog, setShowChangePasswordDialog] = useState(false);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    })
  }

  return (
    <Card
      className="shadow-lg transition-colors"
      style={{
        backgroundColor: `${themeColors.background}e6`,
        borderColor: getBorderColor(themeColors.accent, '40')
      }}
    >
      <CardHeader>
        <CardTitle className="flex items-center gap-2 transition-colors" style={{ color: textColor }}>
          <Key className="h-5 w-5" style={{ color: themeColors.primary }} />
          {t.settings.security.passwordOptions}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg" style={{ backgroundColor: `${themeColors.accent}20` }}>
                  <AlertTriangle className="h-4 w-4" style={{ color: themeColors.accent }} />
                </div>
                <div>
                  <p className="font-medium transition-colors" style={{ color: textColor }}>{t.settings.security.loginAlerts}</p>
                  <p className="text-sm transition-colors" style={{ color: subtextColor }}>{t.settings.security.loginAlertsDesc}</p>
                </div>
              </div>
              <Switch
                checked={securitySettings.loginAlerts}
                onCheckedChange={(enabled) => onUpdate({ loginAlerts: enabled })}
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg" style={{ backgroundColor: `${themeColors.primary}20` }}>
                  <Monitor className="h-4 w-4" style={{ color: themeColors.primary }} />
                </div>
                <div>
                  <p className="font-medium transition-colors" style={{ color: textColor }}>{t.settings.security.trustDevice}</p>
                  <p className="text-sm transition-colors" style={{ color: subtextColor }}>{t.settings.security.trustDeviceDesc}</p>
                </div>
              </div>
              <Switch
                checked={securitySettings.deviceTrust}
                onCheckedChange={(enabled) => onUpdate({ deviceTrust: enabled })}
              />
            </div>
          </div>

          <div className="space-y-4">
            <div
              className="p-4 rounded-lg transition-colors"
              style={{
                backgroundColor: `${themeColors.background}99`,
                borderWidth: '1px',
                borderStyle: 'solid',
                borderColor: getBorderColor(themeColors.accent, '30')
              }}
            >
              <div className="flex items-center gap-2 mb-2">
                <Key className="h-4 w-4" style={{ color: themeColors.accent }} />
                <span className="font-medium transition-colors" style={{ color: textColor }}>{t.settings.security.password}</span>
              </div>
              <p className="text-sm mb-3 transition-colors" style={{ color: subtextColor }}>
                {t.settings.security.lastChanged} {formatDate(securitySettings.passwordLastChanged)}
              </p>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowChangePasswordDialog(true)}
                className="hover:opacity-80"
                style={{
                  borderColor: themeColors.accent,
                  color: textColor,
                  backgroundColor: `${themeColors.background}99`
                }}
              >
                {t.settings.security.changePassword}
              </Button>
            </div>
          </div>
        </div>
      </CardContent>

      {/* Change Password Dialog */}
      <ChangePasswordDialog
        open={showChangePasswordDialog}
        onOpenChange={setShowChangePasswordDialog}
        onPasswordChanged={(iso) => onUpdate({ passwordLastChanged: iso })}
      />
    </Card>
  )
}

export default PasswordSection 