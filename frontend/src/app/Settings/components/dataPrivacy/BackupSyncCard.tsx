import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { HardDrive, CheckCircle } from 'lucide-react'
import { BackupSettings } from '../../types'
import { useTranslation } from '@/app/Personalization/i18n/TranslationContext'
import { ToggleRow } from './ToggleRow'

interface BackupSyncCardProps {
  backupSettings: BackupSettings
  onUpdateBackup: (settings: Partial<BackupSettings>) => void
}

export function BackupSyncCard({ backupSettings, onUpdateBackup }: BackupSyncCardProps) {
  const { t } = useTranslation()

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
    <Card className="shadow-lg border-0">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <HardDrive className="h-5 w-5" />
          {t.settings.dataPrivacy.backupSync}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-4">
          <ToggleRow
            icon={HardDrive}
            color="blue"
            title={t.settings.dataPrivacy.automaticBackup}
            description={t.settings.dataPrivacy.automaticBackupDesc}
            checked={backupSettings.autoBackup}
            onCheckedChange={(value) => onUpdateBackup({ autoBackup: value })}
          />
          <ToggleRow
            icon={CheckCircle}
            color="green"
            title={t.settings.dataPrivacy.cloudSync}
            description={t.settings.dataPrivacy.cloudSyncDesc}
            checked={backupSettings.cloudSync}
            onCheckedChange={(value) => onUpdateBackup({ cloudSync: value })}
          />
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
            <Badge variant="outline" className="text-xs">{formatDate(backupSettings.lastBackup)}</Badge>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-600">{t.settings.dataPrivacy.backupSize}</span>
            <span className="text-sm font-medium">{backupSettings.backupSize}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
