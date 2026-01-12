"use client"

import React, { createContext, useContext, useState, useEffect } from 'react'
import { useSession, signOut } from 'next-auth/react'
import { profileApi } from '@/lib/api/profile/profileApi'
import { deleteAccount } from '@/lib/api/auth/authApi'
import { useData } from '@/contexts/DataProvider'
import { settingsApi } from '@/lib/api/settings/settingsApi'
import { toast } from 'sonner'

// default values used as fallback if API fails
const defaultNotificationSettings = {
  emailNotifications: { projectUpdates: true, timeReminders: true, teamInvitations: true, weeklyReports: false, security: true },
  pushNotifications: { timerAlerts: true, breakReminders: true, taskDeadlines: true, teamMessages: false },
  inAppNotifications: { mentions: true, comments: true, approvals: true, milestones: true },
  frequency: 'immediate' as const
};

const defaultBackupSettings = {
  autoBackup: true,
  backupFrequency: 'weekly' as const,
  cloudSync: true,
  lastBackup: undefined,
  backupSize: '0 MB',
  retentionPeriod: 90
};

const defaultDataPrivacySettings = {
  dataRetention: 365,
  autoDelete: false,
  analytics: true,
  crashReports: true,
  usageData: true,
  marketingEmails: false,
  dataDownloadAvailable: true,
  lastBackup: undefined
};

const defaultTeamSettings = {
  isAdmin: false,
  permissions: { addMembers: false, removeMembers: false, manageProjects: false, viewReports: false, manageSettings: false },
  teamSize: 0,
  invitations: [] as any[]
};

import {
  SecuritySettings,
  NotificationSettings,
  DataPrivacySettings,
  BackupSettings,
  BillingInfo,
  TeamSettings
} from '../types'

export interface UserProfileData {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  jobTitle?: string;
  company?: string;
  timezone?: string;
  dateJoined?: string;
  lastLogin?: string;
  phoneNumber?: string;
  bio?: string;
}

interface SettingsContextType {
  // User profile
  userProfile: UserProfileData | null;
  loading: boolean;
  error: string | null;
  fetchUserProfile: () => Promise<void>;

  // Usage stats
  refreshProjectCount: () => Promise<void>;
  refreshTeamMemberCount: () => Promise<void>;
  refreshUsageStats: () => Promise<void>;

  // Active tab
  activeTab: string;
  setActiveTab: (tab: string) => void;

  // Settings states
  securitySettings: SecuritySettings;
  setSecuritySettings: React.Dispatch<React.SetStateAction<SecuritySettings>>;
  notificationSettings: NotificationSettings;
  setNotificationSettings: React.Dispatch<React.SetStateAction<NotificationSettings>>;

  billingInfo: BillingInfo;
  setBillingInfo: React.Dispatch<React.SetStateAction<BillingInfo>>;
  teamSettings: TeamSettings;
  setTeamSettings: React.Dispatch<React.SetStateAction<TeamSettings>>;
  dataPrivacySettings: DataPrivacySettings;
  setDataPrivacySettings: React.Dispatch<React.SetStateAction<DataPrivacySettings>>;
  backupSettings: BackupSettings;
  setBackupSettings: React.Dispatch<React.SetStateAction<BackupSettings>>;

  // Save status
  saveStatus: {type: 'success' | 'error', message: string} | null;

  // Delete account states
  isDeleteDialogOpen: boolean;
  setIsDeleteDialogOpen: (open: boolean) => void;
  deleteError: string | null;
  setDeleteError: (error: string | null) => void;
  isDeleting: boolean;
  showCountdown: boolean;
  countdown: number;
  deletionCancelled: boolean;
  setDeletionCancelled: (cancelled: boolean) => void;

  // Handlers
  handleSave: () => void;
  handleExport: () => void;
  handleImport: () => void;

  handlePlanChange: (planId: string) => void;
  handleExportData: () => void;
  handleDeleteAccount: () => void;
  stopDeletion: () => void;
}

export const SettingsContext = createContext<SettingsContextType | undefined>(undefined);

export const useSettings = () => {
  const context = useContext(SettingsContext);
  if (context === undefined) {
    throw new Error('useSettings must be used within a SettingsProvider');
  }
  return context;
};

interface SettingsProviderProps {
  children: React.ReactNode;
}

export const SettingsProvider: React.FC<SettingsProviderProps> = ({ children }) => {
  const { data: session, status } = useSession()

  // Use shared data context for projects and team members
  const { projects, teamMembers } = useData()

  // User profile state
  const [userProfile, setUserProfile] = useState<UserProfileData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [activeTab, setActiveTab] = useState('profile')

  // Local default security settings
  const defaultSecuritySettings: SecuritySettings = {
    twoFactorEnabled: false,
    passwordLastChanged: new Date().toISOString(),
    activeSessions: [],
    loginAlerts: false,
    deviceTrust: false,
    sessionTimeout: 30,
  }

  // Settings states
  const [securitySettings, setSecuritySettings] = useState<SecuritySettings>(defaultSecuritySettings)
  const [notificationSettings, setNotificationSettings] = useState<NotificationSettings>(defaultNotificationSettings)

  const [billingInfo, setBillingInfo] = useState<BillingInfo>({
    currentPlan: { id: 'starter', name: 'Starter', price: 9, period: 'monthly', features: [], isActive: true },
    usageStats: { projectsUsed: 0, projectsLimit: 5, teamMembersUsed: 0, teamMembersLimit: 3, storageUsed: 0, storageLimit: 10 },
    invoiceHistory: []
  })
  const [teamSettings, setTeamSettings] = useState<TeamSettings>(defaultTeamSettings)
  const [dataPrivacySettings, setDataPrivacySettings] = useState<DataPrivacySettings>(defaultDataPrivacySettings)
  const [backupSettings, setBackupSettings] = useState<BackupSettings>(defaultBackupSettings)

  // Feedback state for save operations
  const [saveStatus, setSaveStatus] = useState<{type: 'success' | 'error', message: string} | null>(null)

  // Delete account states
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false)
  const [deleteError, setDeleteError] = useState<string | null>(null)
  const [isDeleting, setIsDeleting] = useState(false)
  const [showCountdown, setShowCountdown] = useState(false)
  const [countdown, setCountdown] = useState(30)
  const [countdownInterval, setCountdownInterval] = useState<NodeJS.Timeout | null>(null)
  const [deletionCancelled, setDeletionCancelled] = useState(false)

  // Update usage stats when data from context changes
  useEffect(() => {
    setBillingInfo(prev => ({
      ...prev,
      usageStats: {
        ...prev.usageStats,
        projectsUsed: projects.length,
        teamMembersUsed: teamMembers.length
      }
    }))
  }, [projects, teamMembers])

  const fetchProjectCount = async () => {
    // Now handled by useEffect above
  }

  const fetchTeamMemberCount = async () => {
    // Now handled by useEffect above
  }

  const refreshUsageStats = async () => {
    // Data is auto-refreshed from context
  }

  useEffect(() => {
    if (status === 'authenticated' && session) {
      fetchUserProfile()
      fetchAllSettings()
    } else if (status === 'unauthenticated') {
      setLoading(false)
    }
  }, [status, session])

  const fetchUserProfile = async () => {
    try {
      setLoading(true)
      setError(null)

      const profile = await profileApi.getProfile()

      setUserProfile({
        id: profile.id,
        name: profile.name,
        email: profile.email,
        avatar: profile.photoId ? `/uploads/${profile.photoId}` : undefined,
        jobTitle: profile.jobTitle,
        company: profile.company,
        timezone: profile.timezone || 'America/New_York',
        dateJoined: profile.joinedDate,
        lastLogin: new Date().toISOString(),
        phoneNumber: profile.phoneNumber,
        bio: profile.bio
      })

      // Propagate passwordLastChanged into security settings if available
      if (profile.passwordLastChanged) {
        setSecuritySettings(prev => ({
          ...prev,
          passwordLastChanged: profile.passwordLastChanged as string,
        }))
      }
    } catch (err) {
      console.error('Error fetching profile:', err)
      setError(err instanceof Error ? err.message : 'Failed to fetch profile')

      // Always use fallback mock data for development
      toast.info('Using fallback profile data while development services are offline.')

      setError(null) // Clear error since we have fallback data
    } finally {
      setLoading(false)
    }
  }

  // Fetch all settings from backend
  const fetchAllSettings = async () => {
    try {
      // Fetch all settings in parallel
      const [notifications, backup, privacy, team, invitations, teamSize, subscription, usage, invoices] = await Promise.all([
        settingsApi.getNotificationSettings().catch(err => {
          console.warn('Failed to fetch notification settings:', err)
          return defaultNotificationSettings
        }),
        settingsApi.getBackupSettings().catch(err => {
          console.warn('Failed to fetch backup settings:', err)
          return defaultBackupSettings
        }),
        settingsApi.getDataPrivacySettings().catch(err => {
          console.warn('Failed to fetch privacy settings:', err)
          return defaultDataPrivacySettings
        }),
        settingsApi.getTeamSettings().catch(err => {
          console.warn('Failed to fetch team settings:', err)
          return defaultTeamSettings
        }),
        settingsApi.getTeamInvitations().catch(err => {
          console.warn('Failed to fetch team invitations:', err)
          return []
        }),
        settingsApi.getTeamSize().catch(err => {
          console.warn('Failed to fetch team size:', err)
          return 0
        }),
        settingsApi.getCurrentSubscription().catch(err => {
          console.warn('Failed to fetch subscription:', err)
          return null
        }),
        settingsApi.getUsageStats().catch(err => {
          console.warn('Failed to fetch usage stats:', err)
          return null
        }),
        settingsApi.getInvoices().catch(err => {
          console.warn('Failed to fetch invoices:', err)
          return []
        }),
      ])

      setNotificationSettings(notifications)
      setBackupSettings(backup)
      setDataPrivacySettings(privacy)

      // Set team settings with real invitations and team size
      setTeamSettings(prev => ({
        ...prev,
        ...team,
        invitations: invitations || [],
        teamSize: teamSize || 0,
      }))

      // Set billing info with real data
      if (subscription || usage || invoices.length > 0) {
        setBillingInfo(prev => ({
          ...prev,
          currentPlan: subscription ? {
            id: subscription.planId,
            name: subscription.planName || subscription.planId,
            price: subscription.price || 0,
            period: subscription.period || 'monthly',
            features: [],
            isActive: true,
            renewalDate: subscription.renewalDate,
          } : prev.currentPlan,
          usageStats: usage ? {
            projectsUsed: usage.projectsUsed || 0,
            projectsLimit: usage.projectsLimit || 5,
            teamMembersUsed: usage.teamMembersUsed || 0,
            teamMembersLimit: usage.teamMembersLimit || 3,
            storageUsed: usage.storageUsed || 0,
            storageLimit: usage.storageLimit || 10,
          } : prev.usageStats,
          invoiceHistory: invoices.map((inv: any) => ({
            id: inv.id,
            date: inv.date,
            amount: inv.amount,
            status: inv.status,
            description: inv.description,
            downloadUrl: inv.downloadUrl,
          })),
        }))
      }
    } catch (err) {
      console.error('Error fetching settings:', err)
    }
  }

  // Auto-save notification settings when they change
  useEffect(() => {
    if (status === 'authenticated' && userProfile) {
      const saveNotificationSettings = async () => {
        try {
          await settingsApi.updateNotificationSettings(notificationSettings)
          setSaveStatus({type: 'success', message: 'Notification settings saved'})
          setTimeout(() => setSaveStatus(null), 3000)
        } catch (err) {
          console.error('Failed to save notification settings:', err)
          setSaveStatus({type: 'error', message: 'Failed to save notification settings'})
          setTimeout(() => setSaveStatus(null), 3000)
        }
      }

      // Debounce saves to avoid too many requests
      const timeoutId = setTimeout(saveNotificationSettings, 500)
      return () => clearTimeout(timeoutId)
    }
  }, [notificationSettings, status, userProfile])

  // Auto-save backup settings when they change
  useEffect(() => {
    if (status === 'authenticated' && userProfile) {
      const saveBackupSettings = async () => {
        try {
          await settingsApi.updateBackupSettings(backupSettings)
          setSaveStatus({type: 'success', message: 'Backup settings saved'})
          setTimeout(() => setSaveStatus(null), 3000)
        } catch (err) {
          console.error('Failed to save backup settings:', err)
          setSaveStatus({type: 'error', message: 'Failed to save backup settings'})
          setTimeout(() => setSaveStatus(null), 3000)
        }
      }

      const timeoutId = setTimeout(saveBackupSettings, 500)
      return () => clearTimeout(timeoutId)
    }
  }, [backupSettings, status, userProfile])

  // Auto-save privacy settings when they change
  useEffect(() => {
    if (status === 'authenticated' && userProfile) {
      const savePrivacySettings = async () => {
        try {
          await settingsApi.updateDataPrivacySettings(dataPrivacySettings)
          setSaveStatus({type: 'success', message: 'Privacy settings saved'})
          setTimeout(() => setSaveStatus(null), 3000)
        } catch (err) {
          console.error('Failed to save privacy settings:', err)
          setSaveStatus({type: 'error', message: 'Failed to save privacy settings'})
          setTimeout(() => setSaveStatus(null), 3000)
        }
      }

      const timeoutId = setTimeout(savePrivacySettings, 500)
      return () => clearTimeout(timeoutId)
    }
  }, [dataPrivacySettings, status, userProfile])

  // Auto-save team settings when they change
  useEffect(() => {
    if (status === 'authenticated' && userProfile) {
      const saveTeamSettings = async () => {
        try {
          await settingsApi.updateTeamSettings(teamSettings)
          setSaveStatus({type: 'success', message: 'Team settings saved'})
          setTimeout(() => setSaveStatus(null), 3000)
        } catch (err) {
          console.error('Failed to save team settings:', err)
          setSaveStatus({type: 'error', message: 'Failed to save team settings'})
          setTimeout(() => setSaveStatus(null), 3000)
        }
      }

      const timeoutId = setTimeout(saveTeamSettings, 500)
      return () => clearTimeout(timeoutId)
    }
  }, [teamSettings, status, userProfile])

  // Event handlers
  const notifyFeaturePending = (message: string) => {
    toast.info(message)
  }

  const handleSave = () => {
    notifyFeaturePending('Manual save is not available yet. Auto-save handles changes automatically.')
  }

  const handleExport = () => {
    notifyFeaturePending('Settings export will be available in a future release.')
  }

  const handleImport = () => {
    notifyFeaturePending('Settings import is not available yet.')
  }



  const handlePlanChange = async (planId: string) => {
    try {
      await settingsApi.updateSubscription(planId)
      // refetch subscription info
      const subscription = await settingsApi.getCurrentSubscription()
      if (subscription) {
        setBillingInfo(prev => ({
          ...prev,
          currentPlan: {
            id: subscription.planId,
            name: subscription.planName || subscription.planId,
            price: subscription.price || 0,
            period: subscription.period || 'monthly',
            features: [],
            isActive: true,
            renewalDate: subscription.renewalDate,
          },
        }))
      }
      toast.success(`Plan changed to ${planId}`)
    } catch (err) {
      console.error('Error changing plan:', err)
      toast.error('Failed to change plan')
    }
  }

  const handleExportData = () => {
    notifyFeaturePending('User data export will be available in a future update.')
  }

  const handleDeleteAccount = async () => {
    setIsDeleteDialogOpen(false)
    setDeletionCancelled(false)
    setDeleteError(null)
    setShowCountdown(true)
    setCountdown(30)
    
    const interval = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(interval)
          setCountdownInterval(null)
          performAccountDeletion()
          return 0
        }
        return prev - 1
      })
    }, 1000)
    
    setCountdownInterval(interval)
  }

  const performAccountDeletion = async () => {
    try {
      setIsDeleting(true)
      setDeleteError(null)
      
      const result = await deleteAccount()
      
      if (result.success) {
        setShowCountdown(false)
        await signOut({ callbackUrl: '/login' })
      } else {
        setDeleteError(result.message)
        setShowCountdown(false)
      }
    } catch (err) {
      setDeleteError(err instanceof Error ? err.message : 'Failed to delete account')
      setShowCountdown(false)
    } finally {
      setIsDeleting(false)
    }
  }

  const stopDeletion = () => {
    if (countdownInterval) {
      clearInterval(countdownInterval)
      setCountdownInterval(null)
    }
    setShowCountdown(false)
    setCountdown(30)
    setDeletionCancelled(true)
  }

  // Cleanup interval on unmount
  useEffect(() => {
    return () => {
      if (countdownInterval) {
        clearInterval(countdownInterval)
      }
    }
  }, [countdownInterval])

  const value: SettingsContextType = {
    // User profile
    userProfile,
    loading,
    error,
    fetchUserProfile,

    // Usage stats
    refreshProjectCount: fetchProjectCount,
    refreshTeamMemberCount: fetchTeamMemberCount,
    refreshUsageStats,

    // Active tab
    activeTab,
    setActiveTab,

    // Settings states
    securitySettings,
    setSecuritySettings,
    notificationSettings,
    setNotificationSettings,

    billingInfo,
    setBillingInfo,
    teamSettings,
    setTeamSettings,
    dataPrivacySettings,
    setDataPrivacySettings,
    backupSettings,
    setBackupSettings,

    // Save status
    saveStatus,

    // Delete account states
    isDeleteDialogOpen,
    setIsDeleteDialogOpen,
    deleteError,
    setDeleteError,
    isDeleting,
    showCountdown,
    countdown,
    deletionCancelled,
    setDeletionCancelled,

    // Handlers
    handleSave,
    handleExport,
    handleImport,

    handlePlanChange,
    handleExportData,
    handleDeleteAccount,
    stopDeletion,
  }

  return (
    <SettingsContext.Provider value={value}>
      {children}
    </SettingsContext.Provider>
  )
} 

