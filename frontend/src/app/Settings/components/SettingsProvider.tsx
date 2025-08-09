"use client"

import React, { createContext, useContext, useState, useEffect } from 'react'
import { useSession, signOut } from 'next-auth/react'
import { profileApi } from '@/lib/api/profile/profileApi'
import { deleteAccount } from '@/lib/api/auth/authApi'
import { fetchProjects } from '@/lib/api/projects/projectsApi'
import { fetchTeamMembers } from '@/lib/api/team/teamApi'

 
import { mockNotificationSettings } from '../data/mockNotificationSettings'
import { mockIntegrations } from '../data/mockIntegrations'
import { initialBillingInfo, subscriptionPlans } from '../data/billingData'
import { mockTeamSettings } from '../data/mockTeamSettings'
import { mockDataPrivacySettings } from '../data/mockDataPrivacy'
import { mockBackupSettings } from '../data/mockBackupSettings'

// Import types
import { 
  SecuritySettings, 
  NotificationSettings, 
  DataPrivacySettings, 
  BackupSettings,
  Integration,
  BillingInfo,
  TeamSettings 
} from '../types'

// Type for user profile data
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
  
  // Mock data states
  securitySettings: SecuritySettings;
  setSecuritySettings: React.Dispatch<React.SetStateAction<SecuritySettings>>;
  notificationSettings: NotificationSettings;
  setNotificationSettings: React.Dispatch<React.SetStateAction<NotificationSettings>>;
  integrations: Integration[];
  setIntegrations: React.Dispatch<React.SetStateAction<Integration[]>>;
  billingInfo: BillingInfo;
  setBillingInfo: React.Dispatch<React.SetStateAction<BillingInfo>>;
  teamSettings: TeamSettings;
  setTeamSettings: React.Dispatch<React.SetStateAction<TeamSettings>>;
  dataPrivacySettings: DataPrivacySettings;
  setDataPrivacySettings: React.Dispatch<React.SetStateAction<DataPrivacySettings>>;
  backupSettings: BackupSettings;
  setBackupSettings: React.Dispatch<React.SetStateAction<BackupSettings>>;
  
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
  handleConnectIntegration: (integrationId: string) => void;
  handleDisconnectIntegration: (integrationId: string) => void;
  handlePlanChange: (planId: string) => void;
  handleExportData: () => void;
  handleDeleteAccount: () => void;
  stopDeletion: () => void;
}

const SettingsContext = createContext<SettingsContextType | undefined>(undefined);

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
  
  // User profile state
  const [userProfile, setUserProfile] = useState<UserProfileData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [activeTab, setActiveTab] = useState('profile')
  
  // Local default security settings (replaces deleted mock file)
  const defaultSecuritySettings: SecuritySettings = {
    twoFactorEnabled: false,
    passwordLastChanged: new Date().toISOString(),
    activeSessions: [],
    loginAlerts: false,
    deviceTrust: false,
    sessionTimeout: 30,
  }

  // Mock data states
  const [securitySettings, setSecuritySettings] = useState<SecuritySettings>(defaultSecuritySettings)
  const [notificationSettings, setNotificationSettings] = useState<NotificationSettings>(mockNotificationSettings)
  const [integrations, setIntegrations] = useState<Integration[]>(mockIntegrations)
  const [billingInfo, setBillingInfo] = useState<BillingInfo>(initialBillingInfo)
  const [teamSettings, setTeamSettings] = useState<TeamSettings>(mockTeamSettings)
  const [dataPrivacySettings, setDataPrivacySettings] = useState<DataPrivacySettings>(mockDataPrivacySettings)
  const [backupSettings, setBackupSettings] = useState<BackupSettings>(mockBackupSettings)
  
  // Delete account states
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false)
  const [deleteError, setDeleteError] = useState<string | null>(null)
  const [isDeleting, setIsDeleting] = useState(false)
  const [showCountdown, setShowCountdown] = useState(false)
  const [countdown, setCountdown] = useState(30)
  const [countdownInterval, setCountdownInterval] = useState<NodeJS.Timeout | null>(null)
  const [deletionCancelled, setDeletionCancelled] = useState(false)

  // Define functions first
  const fetchProjectCount = async () => {
    try {
      console.log('Fetching project count...')
      const projects = await fetchProjects()
      const projectCount = projects.length
      
      // Update billing info with actual project count
      setBillingInfo(prev => ({
        ...prev,
        usageStats: {
          ...prev.usageStats,
          projectsUsed: projectCount
        }
      }))
      
      console.log('Project count updated:', projectCount)
    } catch (err) {
      console.error('Error fetching project count:', err)
      // Keep the mock data if API call fails
    }
  }

  const fetchTeamMemberCount = async () => {
    try {
      console.log('Fetching team member count...')
      const teamMembers = await fetchTeamMembers()
      const teamMemberCount = teamMembers.length
      
      // Update billing info with actual team member count
      setBillingInfo(prev => ({
        ...prev,
        usageStats: {
          ...prev.usageStats,
          teamMembersUsed: teamMemberCount
        }
      }))
      
      console.log('Team member count updated:', teamMemberCount)
    } catch (err) {
      console.error('Error fetching team member count:', err)
      // Keep the mock data if API call fails
    }
  }

  const refreshUsageStats = async () => {
    await Promise.all([
      fetchProjectCount(),
      fetchTeamMemberCount()
    ])
  }

  useEffect(() => {
    if (status === 'authenticated' && session) {
      fetchUserProfile()
      refreshUsageStats()
    } else if (status === 'unauthenticated') {
      setLoading(false)
    }
  }, [status, session])

  const fetchUserProfile = async () => {
    try {
      setLoading(true)
      setError(null)
      console.log('Fetching user profile...')
      
      const profile = await profileApi.getProfile()
      console.log('Profile fetched successfully:', profile)
      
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
      console.log('Using fallback mock data...')
    
      setError(null) // Clear error since we have fallback data
    } finally {
      setLoading(false)
    }
  }

  // Event handlers
  const handleSave = () => {
    console.log('Saving settings...')
  }

  const handleExport = () => {
    console.log('Exporting settings...')
  }

  const handleImport = () => {
    console.log('Importing settings...')
  }

  const handleConnectIntegration = (integrationId: string) => {
    setIntegrations(prev => 
      prev.map(integration => 
        integration.id === integrationId 
          ? { ...integration, connected: true, status: 'active' as const }
          : integration
      )
    )
  }

  const handleDisconnectIntegration = (integrationId: string) => {
    setIntegrations(prev => 
      prev.map(integration => 
        integration.id === integrationId 
          ? { ...integration, connected: false, status: 'inactive' as const }
          : integration
      )
    )
  }

  const handlePlanChange = (planId: string) => {
    console.log('Changing plan to:', planId)
  }

  const handleExportData = () => {
    console.log('Exporting user data...')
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
    
    // Mock data states
    securitySettings,
    setSecuritySettings,
    notificationSettings,
    setNotificationSettings,
    integrations,
    setIntegrations,
    billingInfo,
    setBillingInfo,
    teamSettings,
    setTeamSettings,
    dataPrivacySettings,
    setDataPrivacySettings,
    backupSettings,
    setBackupSettings,
    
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
    handleConnectIntegration,
    handleDisconnectIntegration,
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