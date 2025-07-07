import { DataPrivacySettings } from '../types'

export const mockDataPrivacySettings: DataPrivacySettings = {
  dataRetention: 365,
  autoDelete: false,
  analytics: true,
  crashReports: true,
  usageData: true,
  marketingEmails: false,
  dataDownloadAvailable: true,
  lastBackup: '2024-01-20T02:00:00Z'
} 