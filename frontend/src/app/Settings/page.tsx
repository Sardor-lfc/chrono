"use client"

import React, { useState, useEffect } from 'react'
import { useSession, signOut } from 'next-auth/react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  User, 
  Shield, 
  Bell, 
  Link, 
  CreditCard, 
  Database,
  Users,
  Loader2,
  AlertTriangle,
  LogIn
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'

import { mockSecuritySettings } from './data/mockSecuritySettings'
import { mockNotificationSettings } from './data/mockNotificationSettings'
import { mockIntegrations } from './data/mockIntegrations'
import { mockBillingInfo, subscriptionPlans } from './data/mockBillingInfo'
import { mockTeamSettings } from './data/mockTeamSettings'
import { mockDataPrivacySettings } from './data/mockDataPrivacy'
import { mockBackupSettings } from './data/mockBackupSettings'

import SettingsHeader from './components/SettingsHeader'
import ProfileSettings from './components/ProfileSettings'
import SecuritySettings from './components/SecuritySettings'
import NotificationSettings from './components/NotificationSettings'
 
import IntegrationsSettings from './components/IntegrationsSettings'
import BillingSettings from './components/BillingSettings'
import DataPrivacySettings from './components/DataPrivacySettings'
import { profileApi } from '@/lib/api/profile/profileApi'
import { deleteAccount } from '@/lib/api/auth/authApi'

// Type for user profile data
interface UserProfileData {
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

const SettingsPage = () => {
  const { data: session, status } = useSession()
  const [activeTab, setActiveTab] = useState('profile')
  const [userProfile, setUserProfile] = useState<UserProfileData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  
  // Mock data states (keeping these for other tabs that haven't been updated yet)
  const [securitySettings, setSecuritySettings] = useState(mockSecuritySettings)
  const [notificationSettings, setNotificationSettings] = useState(mockNotificationSettings)
  const [integrations, setIntegrations] = useState(mockIntegrations)
  const [billingInfo, setBillingInfo] = useState(mockBillingInfo)
  const [teamSettings, setTeamSettings] = useState(mockTeamSettings)
  const [dataPrivacySettings, setDataPrivacySettings] = useState(mockDataPrivacySettings)
  const [backupSettings, setBackupSettings] = useState(mockBackupSettings)

  useEffect(() => {
    if (status === 'authenticated' && session) {
      fetchUserProfile()
    } else if (status === 'unauthenticated') {
      setLoading(false)
    }
  }, [status, session])

  const fetchUserProfile = async () => {
    try {
      setLoading(true)
      setError(null)
      const profile = await profileApi.getProfile()
      
      // Transform the profile data to match the expected format
      setUserProfile({
        id: profile.id,
        name: profile.name,
        email: profile.email,
        avatar: profile.photoId ? `/uploads/${profile.photoId}` : undefined,
        jobTitle: profile.jobTitle,
        company: profile.company,
        timezone: profile.timezone || 'America/New_York',
        dateJoined: profile.joinedDate,
        lastLogin: new Date().toISOString(), // You can add this field to backend if needed
        phoneNumber: profile.phoneNumber,
        bio: profile.bio
      })
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch profile')
    } finally {
      setLoading(false)
    }
  }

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

  const handleUpdatePayment = () => {
    console.log('Updating payment method...')
  }

  const handleExportData = () => {
    console.log('Exporting user data...')
  }

  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false)
  const [deleteError, setDeleteError] = useState<string | null>(null)
  const [isDeleting, setIsDeleting] = useState(false)

  const handleDeleteAccount = async () => {
    try {
      setIsDeleting(true)
      setDeleteError(null)
      
      const result = await deleteAccount()
      
      if (result.success) {
        // Close dialog and sign out
        setIsDeleteDialogOpen(false)
        await signOut({ callbackUrl: '/login' })
      } else {
        setDeleteError(result.message)
      }
    } catch (err) {
      setDeleteError(err instanceof Error ? err.message : 'Failed to delete account')
    } finally {
      setIsDeleting(false)
    }
  }

  // Loading state
  if (status === 'loading' || (status === 'authenticated' && loading)) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center">
        <div className="flex items-center space-x-3">
          <Loader2 className="w-8 h-8 animate-spin text-purple-600" />
          <span className="text-lg text-gray-600">Loading settings...</span>
        </div>
      </div>
    )
  }

  // Not authenticated
  if (status === 'unauthenticated') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center">
        <Card className="w-full max-w-md">
          <CardHeader className="text-center">
            <div className="mx-auto w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mb-4">
              <AlertTriangle className="w-8 h-8 text-red-600" />
            </div>
            <CardTitle className="text-xl">Authentication Required</CardTitle>
          </CardHeader>
          <CardContent className="text-center space-y-4">
            <p className="text-gray-600">
              You need to be logged in to access your settings.
            </p>
            <Button 
              onClick={() => window.location.href = '/login'} 
              className="w-full bg-purple-600 hover:bg-purple-700"
            >
              <LogIn className="w-4 h-4 mr-2" />
              Sign In
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  // Error state
  if (error && !userProfile && status === 'authenticated') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center">
        <Card className="w-full max-w-md">
          <CardHeader className="text-center">
            <div className="mx-auto w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mb-4">
              <AlertTriangle className="w-8 h-8 text-red-600" />
            </div>
            <CardTitle className="text-xl">Error Loading Settings</CardTitle>
          </CardHeader>
          <CardContent className="text-center space-y-4">
            <p className="text-red-600">{error}</p>
            <Button 
              onClick={fetchUserProfile} 
              variant="outline" 
              className="w-full"
            >
              <Loader2 className="w-4 h-4 mr-2" />
              Try Again
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  // Don't render if we don't have user profile data yet
  if (!userProfile) {
    return null
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      <SettingsHeader
        userProfile={userProfile}
        onSave={handleSave}
        onExport={handleExport}
        onImport={handleImport}
      />

      <div className="max-w-7xl mx-auto px-6 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-6 lg:w-[720px]">
            <TabsTrigger value="profile" className="gap-2">
              <User className="h-4 w-4" />
              Profile
            </TabsTrigger>
            <TabsTrigger value="security" className="gap-2">
              <Shield className="h-4 w-4" />
              Security
            </TabsTrigger>
            <TabsTrigger value="notifications" className="gap-2">
              <Bell className="h-4 w-4" />
              Notifications
            </TabsTrigger>
            <TabsTrigger value="integrations" className="gap-2">
              <Link className="h-4 w-4" />
              Integrations
            </TabsTrigger>
            <TabsTrigger value="billing" className="gap-2">
              <CreditCard className="h-4 w-4" />
              Billing
            </TabsTrigger>
            <TabsTrigger value="data-privacy" className="gap-2">
              <Database className="h-4 w-4" />
              Data & Privacy
            </TabsTrigger>
          </TabsList>

          <TabsContent value="profile" className="space-y-6">
            <ProfileSettings />
          </TabsContent>

          <TabsContent value="security" className="space-y-6">
            <SecuritySettings
              securitySettings={securitySettings}
              onUpdate={(updates) => setSecuritySettings(prev => ({ ...prev, ...updates }))}
            />
          </TabsContent>

          <TabsContent value="notifications" className="space-y-6">
            <NotificationSettings
              notificationSettings={notificationSettings}
              onUpdate={(updates) => setNotificationSettings(prev => ({ ...prev, ...updates }))}
            />
          </TabsContent>

          <TabsContent value="integrations" className="space-y-6">
            <IntegrationsSettings
              integrations={integrations}
              onConnect={handleConnectIntegration}
              onDisconnect={handleDisconnectIntegration}
            />
          </TabsContent>

          <TabsContent value="billing" className="space-y-6">
            <BillingSettings
              billingInfo={billingInfo}
              subscriptionPlans={subscriptionPlans}
              onPlanChange={handlePlanChange}
              onUpdatePayment={handleUpdatePayment}
            />
          </TabsContent>

          <TabsContent value="data-privacy" className="space-y-6">
            <DataPrivacySettings
              dataPrivacySettings={dataPrivacySettings}
              backupSettings={backupSettings}
              onExportData={handleExportData}
              onDeleteAccount={() => setIsDeleteDialogOpen(true)}
              onUpdatePrivacy={(updates) => setDataPrivacySettings(prev => ({ ...prev, ...updates }))}
              onUpdateBackup={(updates) => setBackupSettings(prev => ({ ...prev, ...updates }))}
            />
          </TabsContent>
        </Tabs>
      </div>

             <Dialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
         <DialogContent>
           <DialogHeader>
             <DialogTitle className="text-red-600">⚠️ Delete Account</DialogTitle>
             <DialogDescription className="space-y-2">
               <p>Are you sure you want to permanently delete your account?</p>
               <div className="bg-red-50 p-3 rounded-lg text-sm">
                 <p className="font-semibold text-red-800">This will permanently:</p>
                 <ul className="list-disc ml-4 mt-1 text-red-700">
                   <li>Delete your user profile and personal data</li>
                   <li>Remove all your projects, tasks, and activities</li>
                   <li>Delete all time tracking records</li>
                   <li>Remove you from all team collaborations</li>
                 </ul>
                 <p className="font-semibold text-red-800 mt-2">This action cannot be undone!</p>
               </div>
             </DialogDescription>
           </DialogHeader>
           {deleteError && (
             <div className="bg-red-50 border border-red-200 rounded-lg p-3">
               <p className="text-red-600 text-sm font-medium">{deleteError}</p>
             </div>
           )}
           <DialogFooter className="space-x-2">
             <Button 
               variant="outline" 
               onClick={() => {
                 setIsDeleteDialogOpen(false)
                 setDeleteError(null)
               }}
               disabled={isDeleting}
             >
               Cancel
             </Button>
             <Button variant="destructive" onClick={handleDeleteAccount} disabled={isDeleting}>
               {isDeleting ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : null}
               {isDeleting ? 'Deleting Account...' : 'Yes, Delete My Account'}
             </Button>
           </DialogFooter>
         </DialogContent>
       </Dialog>
    </div>
  )
}

export default SettingsPage 