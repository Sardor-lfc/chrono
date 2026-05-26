import { SecuritySettings } from '../types'

// fallbacks used until the backend responds (or if it fails)

export const defaultNotificationSettings = {
  emailNotifications: { projectUpdates: true, timeReminders: true, teamInvitations: true, weeklyReports: false, security: true },
  pushNotifications: { timerAlerts: true, breakReminders: true, taskDeadlines: true, teamMessages: false },
  inAppNotifications: { mentions: true, comments: true, approvals: true, milestones: true },
  frequency: 'immediate' as const
}

export const defaultBackupSettings = {
  autoBackup: true,
  backupFrequency: 'weekly' as const,
  cloudSync: true,
  lastBackup: undefined,
  backupSize: '0 MB',
  retentionPeriod: 90
}

export const defaultDataPrivacySettings = {
  dataRetention: 365,
  autoDelete: false,
  analytics: true,
  crashReports: true,
  usageData: true,
  marketingEmails: false,
  dataDownloadAvailable: true,
  lastBackup: undefined
}

export const defaultTeamSettings = {
  isAdmin: false,
  permissions: { addMembers: false, removeMembers: false, manageProjects: false, viewReports: false, manageSettings: false },
  teamSize: 0,
  invitations: [] as any[]
}

export const defaultSecuritySettings: SecuritySettings = {
  twoFactorEnabled: false,
  passwordLastChanged: new Date().toISOString(),
  activeSessions: [],
  loginAlerts: false,
  deviceTrust: false,
  sessionTimeout: 30,
}
