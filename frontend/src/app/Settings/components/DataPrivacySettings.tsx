import { DataPrivacySettings as DataPrivacySettingsType, BackupSettings } from '../types'
import type { ThemeColors } from '@/contexts/ThemeContext'
import { PrivacyControlsCard } from './dataPrivacy/PrivacyControlsCard'
import { BackupSyncCard } from './dataPrivacy/BackupSyncCard'
import { DataExportCard } from './dataPrivacy/DataExportCard'

interface DataPrivacySettingsProps {
  dataPrivacySettings: DataPrivacySettingsType
  backupSettings: BackupSettings
  onUpdatePrivacy: (settings: Partial<DataPrivacySettingsType>) => void
  onUpdateBackup: (settings: Partial<BackupSettings>) => void
  onExportData: () => void
  onDeleteAccount: () => void
  themeColors: ThemeColors
}

export default function DataPrivacySettings({
  dataPrivacySettings,
  backupSettings,
  onUpdatePrivacy,
  onUpdateBackup,
  onExportData,
  onDeleteAccount,
  themeColors
}: DataPrivacySettingsProps) {
  return (
    <div className="space-y-6">
      <PrivacyControlsCard dataPrivacySettings={dataPrivacySettings} onUpdatePrivacy={onUpdatePrivacy} />
      <BackupSyncCard backupSettings={backupSettings} onUpdateBackup={onUpdateBackup} />
      <DataExportCard onExportData={onExportData} onDeleteAccount={onDeleteAccount} themeColors={themeColors} />
    </div>
  )
}
