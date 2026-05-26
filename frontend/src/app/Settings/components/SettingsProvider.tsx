"use client"

import React, { createContext, useContext, useState, useEffect } from 'react'
import { useSession } from 'next-auth/react'
import { profileApi } from '@/lib/api/profile/profileApi'
import { useData } from '@/contexts/DataProvider'
import { settingsApi } from '@/lib/api/settings/settingsApi'
import { toast } from 'sonner'
import {
  SecuritySettings,
  NotificationSettings,
  DataPrivacySettings,
  BackupSettings,
  BillingInfo,
  TeamSettings
} from '../types'
import {
  defaultNotificationSettings,
  defaultBackupSettings,
  defaultDataPrivacySettings,
  defaultTeamSettings,
  defaultSecuritySettings
} from './settingsDefaults'
import { useAccountDeletion } from './useAccountDeletion'
import { useAutoSaveSetting } from './useAutoSaveSetting'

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
  userProfile: UserProfileData | null;
  loading: boolean;
  error: string | null;
  fetchUserProfile: () => Promise<void>;

  refreshProjectCount: () => Promise<void>;
  refreshTeamMemberCount: () => Promise<void>;
  refreshUsageStats: () => Promise<void>;

  activeTab: string;
  setActiveTab: (tab: string) => void;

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

  saveStatus: { type: 'success' | 'error', message: string } | null;

  isDeleteDialogOpen: boolean;
  setIsDeleteDialogOpen: (open: boolean) => void;
  deleteError: string | null;
  setDeleteError: (error: string | null) => void;
  isDeleting: boolean;
  showCountdown: boolean;
  countdown: number;
  deletionCancelled: boolean;
  setDeletionCancelled: (cancelled: boolean) => void;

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
  const { projects, teamMembers } = useData()

  const [userProfile, setUserProfile] = useState<UserProfileData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [activeTab, setActiveTab] = useState('profile')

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
  const [saveStatus, setSaveStatus] = useState<{ type: 'success' | 'error', message: string } | null>(null)

  const deletion = useAccountDeletion()

  // usage counts come straight from the shared data context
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

  // kept for the context API; counts now refresh through the data context above
  const fetchProjectCount = async () => {}
  const fetchTeamMemberCount = async () => {}
  const refreshUsageStats = async () => {}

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

      if (profile.passwordLastChanged) {
        setSecuritySettings(prev => ({
          ...prev,
          passwordLastChanged: profile.passwordLastChanged as string,
        }))
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch profile')
      toast.info('Using fallback profile data while development services are offline.')
      setError(null)
    } finally {
      setLoading(false)
    }
  }

  const fetchAllSettings = async () => {
    try {
      const [notifications, backup, privacy, team, invitations, teamSize, subscription, usage, invoices] = await Promise.all([
        settingsApi.getNotificationSettings().catch(() => defaultNotificationSettings),
        settingsApi.getBackupSettings().catch(() => defaultBackupSettings),
        settingsApi.getDataPrivacySettings().catch(() => defaultDataPrivacySettings),
        settingsApi.getTeamSettings().catch(() => defaultTeamSettings),
        settingsApi.getTeamInvitations().catch(() => []),
        settingsApi.getTeamSize().catch(() => 0),
        settingsApi.getCurrentSubscription().catch(() => null),
        settingsApi.getUsageStats().catch(() => null),
        settingsApi.getInvoices().catch(() => []),
      ])

      setNotificationSettings(notifications)
      setBackupSettings(backup)
      setDataPrivacySettings(privacy)

      setTeamSettings(prev => ({
        ...prev,
        ...team,
        invitations: invitations || [],
        teamSize: teamSize || 0,
      }))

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
    } catch {
      // settings will use defaults
    }
  }

  const savingEnabled = status === 'authenticated' && !!userProfile
  useAutoSaveSetting(notificationSettings, savingEnabled, v => settingsApi.updateNotificationSettings(v), 'Notification settings', setSaveStatus)
  useAutoSaveSetting(backupSettings, savingEnabled, v => settingsApi.updateBackupSettings(v), 'Backup settings', setSaveStatus)
  useAutoSaveSetting(dataPrivacySettings, savingEnabled, v => settingsApi.updateDataPrivacySettings(v), 'Privacy settings', setSaveStatus)
  useAutoSaveSetting(teamSettings, savingEnabled, v => settingsApi.updateTeamSettings(v), 'Team settings', setSaveStatus)

  const notifyFeaturePending = (message: string) => toast.info(message)
  const handleSave = () => notifyFeaturePending('Manual save is not available yet. Auto-save handles changes automatically.')
  const handleExport = () => notifyFeaturePending('Settings export will be available in a future release.')
  const handleImport = () => notifyFeaturePending('Settings import is not available yet.')
  const handleExportData = () => notifyFeaturePending('User data export will be available in a future update.')

  const handlePlanChange = async (planId: string) => {
    try {
      await settingsApi.updateSubscription(planId)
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
    } catch {
      toast.error('Failed to change plan')
    }
  }

  const value: SettingsContextType = {
    userProfile,
    loading,
    error,
    fetchUserProfile,

    refreshProjectCount: fetchProjectCount,
    refreshTeamMemberCount: fetchTeamMemberCount,
    refreshUsageStats,

    activeTab,
    setActiveTab,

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

    saveStatus,

    ...deletion,

    handleSave,
    handleExport,
    handleImport,
    handlePlanChange,
    handleExportData,
  }

  return (
    <SettingsContext.Provider value={value}>
      {children}
    </SettingsContext.Provider>
  )
}
