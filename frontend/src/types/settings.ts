// Settings and preferences types

// Security settings
export interface SecuritySettings {
  twoFactorEnabled: boolean;
  passwordLastChanged: string;
  activeSessions: import('./user').UserSession[];
  loginAlerts: boolean;
  deviceTrust: boolean;
  sessionTimeout: number;
}

// Time tracking preferences
export interface TimeTrackingPreferences {
  defaultProject?: string;
  autoStart: boolean;
  autoStop: boolean;
  idleDetection: boolean;
  idleThreshold: number;
  breakReminders: boolean;
  breakInterval: number;
  workdayStart: string;
  workdayEnd: string;
  weekendTracking: boolean;
  roundingRules: 'none' | 'up' | 'down' | 'nearest';
  roundingInterval: number;
}

// Data privacy settings
export interface DataPrivacySettings {
  dataRetention: number;
  autoDelete: boolean;
  analytics: boolean;
  crashReports: boolean;
  usageData: boolean;
  marketingEmails: boolean;
  dataDownloadAvailable: boolean;
  lastBackup?: string;
}

// Subscription plan
export interface SubscriptionPlan {
  id: string;
  name: string;
  price: number;
  period: 'monthly' | 'yearly';
  features: string[];
  isActive: boolean;
  renewalDate?: string;
  isPopular?: boolean;
}

// Billing info
export interface BillingInfo {
  currentPlan: SubscriptionPlan;
  usageStats: {
    projectsUsed: number;
    projectsLimit: number;
    teamMembersUsed: number;
    teamMembersLimit: number;
    storageUsed: number;
    storageLimit: number;
  };
  invoiceHistory: import('./client').Invoice[];
}

// Backup settings
export interface BackupSettings {
  autoBackup: boolean;
  backupFrequency: 'daily' | 'weekly' | 'monthly';
  cloudSync: boolean;
  lastBackup?: string;
  backupSize?: string;
  retentionPeriod: number;
}

// Appearance settings
export interface AppearanceSettings {
  theme: 'light' | 'dark' | 'auto';
  compactMode: boolean;
  sidebarCollapsed: boolean;
  language: string;
  dateFormat: string;
  timeFormat: '12h' | '24h';
  currency: string;
  firstDayOfWeek: 'monday' | 'sunday';
}
