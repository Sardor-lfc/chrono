import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Switch } from '@/components/ui/switch'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import {
  Shield,
  Download,
  Trash2,
  Eye,
  BarChart3,
  Mail,
  HardDrive,
  AlertTriangle,
  CheckCircle
} from 'lucide-react'
import { DataPrivacySettings as DataPrivacySettingsType, BackupSettings } from '../types'
import { getTextColor, getSubtextColor, getBorderColor } from '../utils/themeUtils'
import { useTranslation } from '@/app/Personalization/i18n/TranslationContext'

interface ThemeColors {
  primary: string
  secondary: string
  background: string
  accent: string
}

interface DataPrivacySettingsProps {
  dataPrivacySettings: DataPrivacySettingsType
  backupSettings: BackupSettings
  onUpdatePrivacy: (settings: Partial<DataPrivacySettingsType>) => void
  onUpdateBackup: (settings: Partial<BackupSettings>) => void
  onExportData: () => void
  onDeleteAccount: () => void
  themeColors: ThemeColors
}

const DataPrivacySettings: React.FC<DataPrivacySettingsProps> = ({
  dataPrivacySettings,
  backupSettings,
  onUpdatePrivacy,
  onUpdateBackup,
  onExportData,
  onDeleteAccount,
  themeColors
}) => {
  const { t } = useTranslation()
  const textColor = getTextColor(themeColors.background)
  const subtextColor = getSubtextColor(themeColors.background)

  const formatDate = (dateString?: string) => {
    if (!dateString) return t.settings.dataPrivacy.never
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  return (
    <div className="space-y-6">
      <Card className="shadow-lg border-0">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="h-5 w-5" />
            {t.settings.dataPrivacy.title}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <BarChart3 className="h-4 w-4 text-blue-600" />
                </div>
                <div>
                  <p className="font-medium">{t.settings.dataPrivacy.usageAnalytics}</p>
                  <p className="text-sm text-gray-600">{t.settings.dataPrivacy.usageAnalyticsDesc}</p>
                </div>
              </div>
              <Switch
                checked={dataPrivacySettings.analytics}
                onCheckedChange={(value) => onUpdatePrivacy({ analytics: value })}
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-red-100 rounded-lg">
                  <AlertTriangle className="h-4 w-4 text-red-600" />
                </div>
                <div>
                  <p className="font-medium">{t.settings.dataPrivacy.crashReports}</p>
                  <p className="text-sm text-gray-600">{t.settings.dataPrivacy.crashReportsDesc}</p>
                </div>
              </div>
              <Switch
                checked={dataPrivacySettings.crashReports}
                onCheckedChange={(value) => onUpdatePrivacy({ crashReports: value })}
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-green-100 rounded-lg">
                  <Eye className="h-4 w-4 text-green-600" />
                </div>
                <div>
                  <p className="font-medium">{t.settings.dataPrivacy.usageDataCollection}</p>
                  <p className="text-sm text-gray-600">{t.settings.dataPrivacy.usageDataCollectionDesc}</p>
                </div>
              </div>
              <Switch
                checked={dataPrivacySettings.usageData}
                onCheckedChange={(value) => onUpdatePrivacy({ usageData: value })}
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-purple-100 rounded-lg">
                  <Mail className="h-4 w-4 text-purple-600" />
                </div>
                <div>
                  <p className="font-medium">{t.settings.dataPrivacy.marketingEmails}</p>
                  <p className="text-sm text-gray-600">{t.settings.dataPrivacy.marketingEmailsDesc}</p>
                </div>
              </div>
              <Switch
                checked={dataPrivacySettings.marketingEmails}
                onCheckedChange={(value) => onUpdatePrivacy({ marketingEmails: value })}
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-orange-100 rounded-lg">
                  <Trash2 className="h-4 w-4 text-orange-600" />
                </div>
                <div>
                  <p className="font-medium">{t.settings.dataPrivacy.autoDeleteData}</p>
                  <p className="text-sm text-gray-600">{t.settings.dataPrivacy.autoDeleteDataDesc} {dataPrivacySettings.dataRetention} {t.settings.dataPrivacy.days}</p>
                </div>
              </div>
              <Switch
                checked={dataPrivacySettings.autoDelete}
                onCheckedChange={(value) => onUpdatePrivacy({ autoDelete: value })}
              />
            </div>
          </div>

          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="dataRetention">{t.settings.dataPrivacy.dataRetention}</Label>
              <select
                id="dataRetention"
                value={dataPrivacySettings.dataRetention}
                onChange={(e) => onUpdatePrivacy({ dataRetention: parseInt(e.target.value) })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value={90}>{t.settings.dataPrivacy.days90}</option>
                <option value={180}>{t.settings.dataPrivacy.days180}</option>
                <option value={365}>{t.settings.dataPrivacy.year1}</option>
                <option value={730}>{t.settings.dataPrivacy.years2}</option>
                <option value={1095}>{t.settings.dataPrivacy.years3}</option>
                <option value={-1}>{t.settings.dataPrivacy.neverDelete}</option>
              </select>
            </div>
          </div>
        </CardContent>
      </Card>
      
      <Card className="shadow-lg border-0">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <HardDrive className="h-5 w-5" />
            {t.settings.dataPrivacy.backupSync}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <HardDrive className="h-4 w-4 text-blue-600" />
                </div>
                <div>
                  <p className="font-medium">{t.settings.dataPrivacy.automaticBackup}</p>
                  <p className="text-sm text-gray-600">{t.settings.dataPrivacy.automaticBackupDesc}</p>
                </div>
              </div>
              <Switch
                checked={backupSettings.autoBackup}
                onCheckedChange={(value) => onUpdateBackup({ autoBackup: value })}
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-green-100 rounded-lg">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                </div>
                <div>
                  <p className="font-medium">{t.settings.dataPrivacy.cloudSync}</p>
                  <p className="text-sm text-gray-600">{t.settings.dataPrivacy.cloudSyncDesc}</p>
                </div>
              </div>
              <Switch
                checked={backupSettings.cloudSync}
                onCheckedChange={(value) => onUpdateBackup({ cloudSync: value })}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="backupFrequency">{t.settings.dataPrivacy.backupFrequency}</Label>
              <select
                id="backupFrequency"
                value={backupSettings.backupFrequency}
                onChange={(e) => onUpdateBackup({ backupFrequency: e.target.value as any })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="daily">{t.settings.dataPrivacy.daily}</option>
                <option value="weekly">{t.settings.dataPrivacy.weekly}</option>
                <option value="monthly">{t.settings.dataPrivacy.monthly}</option>
              </select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="retentionPeriod">{t.settings.dataPrivacy.backupRetention}</Label>
              <select
                id="retentionPeriod"
                value={backupSettings.retentionPeriod}
                onChange={(e) => onUpdateBackup({ retentionPeriod: parseInt(e.target.value) })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value={30}>{t.settings.dataPrivacy.days30}</option>
                <option value={60}>{t.settings.dataPrivacy.days60}</option>
                <option value={90}>{t.settings.dataPrivacy.days90}</option>
                <option value={180}>{t.settings.dataPrivacy.days180}</option>
                <option value={365}>{t.settings.dataPrivacy.year1}</option>
              </select>
            </div>
          </div>

          <div className="p-4 bg-gray-50 rounded-lg">
            <div className="flex items-center justify-between mb-2">
              <span className="font-medium">{t.settings.dataPrivacy.lastBackup}</span>
              <Badge variant="outline" className="text-xs">
                {formatDate(backupSettings.lastBackup)}
              </Badge>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">{t.settings.dataPrivacy.backupSize}</span>
              <span className="text-sm font-medium">{backupSettings.backupSize}</span>
            </div>
          </div>
        </CardContent>
      </Card>
      
      <Card className="shadow-lg border-0">
        <CardHeader>
          <CardTitle>{t.settings.dataPrivacy.dataExport}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div
            className="p-4 rounded-lg transition-colors"
            style={{
              backgroundColor: `${themeColors.primary}15`,
              borderWidth: '1px',
              borderStyle: 'solid',
              borderColor: `${themeColors.primary}30`
            }}
          >
            <div className="flex items-center gap-3 mb-3">
              <Download className="h-5 w-5" style={{ color: themeColors.primary }} />
              <div>
                <p className="font-medium" style={{ color: textColor }}>{t.settings.dataPrivacy.exportYourData}</p>
                <p className="text-sm" style={{ color: subtextColor }}>{t.settings.dataPrivacy.exportYourDataDesc}</p>
              </div>
            </div>
            <Button
              onClick={onExportData}
              className="w-full hover:opacity-90"
              style={{
                backgroundColor: themeColors.primary,
                color: '#fff'
              }}
            >
              <Download className="h-4 w-4 mr-2" />
              {t.settings.dataPrivacy.exportData}
            </Button>
          </div>

          <div className="p-4 bg-red-50 rounded-lg border border-red-200">
            <div className="flex items-center gap-3 mb-3">
              <Trash2 className="h-5 w-5 text-red-600" />
              <div>
                <p className="font-medium text-red-800">{t.settings.dataPrivacy.deleteAccount}</p>
                <p className="text-sm text-red-600">{t.settings.dataPrivacy.deleteAccountDesc}</p>
              </div>
            </div>
            <Button
              variant="destructive"
              onClick={onDeleteAccount}
              className="w-full"
            >
              <Trash2 className="h-4 w-4 mr-2" />
              {t.settings.dataPrivacy.deleteAccount}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default DataPrivacySettings 