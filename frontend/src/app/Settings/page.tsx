"use client"

import React, { useState } from 'react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  User, 
  Shield, 
  Bell, 
  Clock, 
  Link, 
  CreditCard, 
  Database,
  Users,
  Palette
} from 'lucide-react'

import { mockUserProfile } from './data/mockUserProfile'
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

const SettingsPage = () => {
  const [activeTab, setActiveTab] = useState('profile')
  const [userProfile, setUserProfile] = useState(mockUserProfile)
  const [securitySettings, setSecuritySettings] = useState(mockSecuritySettings)
  const [notificationSettings, setNotificationSettings] = useState(mockNotificationSettings)
  const [integrations, setIntegrations] = useState(mockIntegrations)
  const [billingInfo, setBillingInfo] = useState(mockBillingInfo)
  const [teamSettings, setTeamSettings] = useState(mockTeamSettings)
  const [dataPrivacySettings, setDataPrivacySettings] = useState(mockDataPrivacySettings)
  const [backupSettings, setBackupSettings] = useState(mockBackupSettings)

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

  const handleDeleteAccount = () => {
    console.log('Deleting account...')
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
          <TabsList className="grid w-full grid-cols-9 lg:w-[900px]">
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
            <TabsTrigger value="team" className="gap-2">
              <Users className="h-4 w-4" />
              Team
            </TabsTrigger>
            <TabsTrigger value="data-privacy" className="gap-2">
              <Database className="h-4 w-4" />
              Data & Privacy
            </TabsTrigger>
            
          </TabsList>

          <TabsContent value="profile" className="space-y-6">
            <ProfileSettings
              userProfile={userProfile}
              onUpdate={(updates) => setUserProfile(prev => ({ ...prev, ...updates }))}
            />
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

          <TabsContent value="team" className="space-y-6">
            <div className="text-center py-12">
              <Users className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Team Settings</h3>
              <p className="text-gray-600">Team management features will be available here</p>
            </div>
          </TabsContent>

          <TabsContent value="data-privacy" className="space-y-6">
            <DataPrivacySettings
              dataPrivacySettings={dataPrivacySettings}
              backupSettings={backupSettings}
              onUpdatePrivacy={(updates) => setDataPrivacySettings(prev => ({ ...prev, ...updates }))}
              onUpdateBackup={(updates) => setBackupSettings(prev => ({ ...prev, ...updates }))}
              onExportData={handleExportData}
              onDeleteAccount={handleDeleteAccount}
            />
          </TabsContent>

          <TabsContent value="appearance" className="space-y-6">
            <div className="text-center py-12">
              <Palette className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Appearance Settings</h3>
              <p className="text-gray-600">Theme and appearance customization will be available here</p>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}

export default SettingsPage 