import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { Shield, Eye, BarChart3, Mail, Trash2, AlertTriangle } from 'lucide-react'
import { DataPrivacySettings as DataPrivacySettingsType } from '../../types'
import { useTranslation } from '@/app/Personalization/i18n/TranslationContext'
import { ToggleRow } from './ToggleRow'

interface PrivacyControlsCardProps {
  dataPrivacySettings: DataPrivacySettingsType
  onUpdatePrivacy: (settings: Partial<DataPrivacySettingsType>) => void
}

export function PrivacyControlsCard({ dataPrivacySettings, onUpdatePrivacy }: PrivacyControlsCardProps) {
  const { t } = useTranslation()

  return (
    <Card className="shadow-lg border-0">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Shield className="h-5 w-5" />
          {t.settings.dataPrivacy.title}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-4">
          <ToggleRow
            icon={BarChart3}
            color="blue"
            title={t.settings.dataPrivacy.usageAnalytics}
            description={t.settings.dataPrivacy.usageAnalyticsDesc}
            checked={dataPrivacySettings.analytics}
            onCheckedChange={(value) => onUpdatePrivacy({ analytics: value })}
          />
          <ToggleRow
            icon={AlertTriangle}
            color="red"
            title={t.settings.dataPrivacy.crashReports}
            description={t.settings.dataPrivacy.crashReportsDesc}
            checked={dataPrivacySettings.crashReports}
            onCheckedChange={(value) => onUpdatePrivacy({ crashReports: value })}
          />
          <ToggleRow
            icon={Eye}
            color="green"
            title={t.settings.dataPrivacy.usageDataCollection}
            description={t.settings.dataPrivacy.usageDataCollectionDesc}
            checked={dataPrivacySettings.usageData}
            onCheckedChange={(value) => onUpdatePrivacy({ usageData: value })}
          />
          <ToggleRow
            icon={Mail}
            color="purple"
            title={t.settings.dataPrivacy.marketingEmails}
            description={t.settings.dataPrivacy.marketingEmailsDesc}
            checked={dataPrivacySettings.marketingEmails}
            onCheckedChange={(value) => onUpdatePrivacy({ marketingEmails: value })}
          />
          <ToggleRow
            icon={Trash2}
            color="orange"
            title={t.settings.dataPrivacy.autoDeleteData}
            description={`${t.settings.dataPrivacy.autoDeleteDataDesc} ${dataPrivacySettings.dataRetention} ${t.settings.dataPrivacy.days}`}
            checked={dataPrivacySettings.autoDelete}
            onCheckedChange={(value) => onUpdatePrivacy({ autoDelete: value })}
          />
        </div>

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
      </CardContent>
    </Card>
  )
}
