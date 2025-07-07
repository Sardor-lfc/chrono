import { ReactNode } from 'react'

export interface UserProfile {
  id: string
  name: string
  email: string
  avatar?: string
  jobTitle?: string
  company?: string
  timezone: string
  dateJoined: string
  lastLogin: string
  phoneNumber?: string
  bio?: string
}

export interface SecuritySettings {
  twoFactorEnabled: boolean
  passwordLastChanged: string
  activeSessions: Session[]
  loginAlerts: boolean
  deviceTrust: boolean
  sessionTimeout: number
}

export interface Session {
  id: string
  device: string
  browser: string
  location: string
  ipAddress: string
  lastActive: string
  isCurrent: boolean
}

export interface NotificationSettings {
  emailNotifications: {
    projectUpdates: boolean
    timeReminders: boolean
    teamInvitations: boolean
    weeklyReports: boolean
    security: boolean
  }
  pushNotifications: {
    timerAlerts: boolean
    breakReminders: boolean
    taskDeadlines: boolean
    teamMessages: boolean
  }
  inAppNotifications: {
    mentions: boolean
    comments: boolean
    approvals: boolean
    milestones: boolean
  }
  frequency: 'immediate' | 'daily' | 'weekly' | 'never'
}

export interface TimeTrackingPreferences {
  defaultProject?: string
  autoStart: boolean
  autoStop: boolean
  idleDetection: boolean
  idleThreshold: number
  breakReminders: boolean
  breakInterval: number
  workdayStart: string
  workdayEnd: string
  weekendTracking: boolean
  roundingRules: 'none' | 'up' | 'down' | 'nearest'
  roundingInterval: number
}

export interface Integration {
  id: string
  name: string
  description: string
  icon: ReactNode
  connected: boolean
  lastSync?: string
  status: 'active' | 'inactive' | 'error'
  category: 'calendar' | 'productivity' | 'communication' | 'project-management'
}

export interface DataPrivacySettings {
  dataRetention: number
  autoDelete: boolean
  analytics: boolean
  crashReports: boolean
  usageData: boolean
  marketingEmails: boolean
  dataDownloadAvailable: boolean
  lastBackup?: string
}

export interface SubscriptionPlan {
  id: string
  name: string
  price: number
  period: 'monthly' | 'yearly'
  features: string[]
  isActive: boolean
  renewalDate?: string
  isPopular?: boolean
}

export interface BillingInfo {
  currentPlan: SubscriptionPlan
  usageStats: {
    projectsUsed: number
    projectsLimit: number
    teamMembersUsed: number
    teamMembersLimit: number
    storageUsed: number
    storageLimit: number
  }
  invoiceHistory: Invoice[]
  paymentMethod?: PaymentMethod
}

export interface Invoice {
  id: string
  date: string
  amount: number
  status: 'paid' | 'pending' | 'overdue'
  description: string
  downloadUrl?: string
}

export interface PaymentMethod {
  id: string
  type: 'card' | 'paypal' | 'bank'
  last4?: string
  brand?: string
  expiryDate?: string
}

export interface TeamSettings {
  isAdmin: boolean
  permissions: {
    addMembers: boolean
    removeMembers: boolean
    manageProjects: boolean
    viewReports: boolean
    manageSettings: boolean
  }
  teamSize: number
  invitations: TeamInvitation[]
}

export interface TeamInvitation {
  id: string
  email: string
  role: 'admin' | 'member' | 'viewer'
  status: 'pending' | 'accepted' | 'expired'
  sentDate: string
  expiryDate: string
}

export interface BackupSettings {
  autoBackup: boolean
  backupFrequency: 'daily' | 'weekly' | 'monthly'
  cloudSync: boolean
  lastBackup?: string
  backupSize?: string
  retentionPeriod: number
}

export interface AppearanceSettings {
  theme: 'light' | 'dark' | 'auto'
  compactMode: boolean
  sidebarCollapsed: boolean
  language: string
  dateFormat: string
  timeFormat: '12h' | '24h'
  currency: string
  firstDayOfWeek: 'monday' | 'sunday'
} 