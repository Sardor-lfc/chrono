"use client"

import React from 'react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  User, 
  Shield, 
  Bell, 
  Link, 
  CreditCard, 
  Database
} from 'lucide-react'

import { useSettings } from './SettingsProvider'
import SettingsHeader from './SettingsHeader'
import ProfileSettings from './ProfileSettings'
import SecuritySettings from './SecuritySettings/index'
import NotificationSettings from './NotificationSettings'
import IntegrationsSettings from './IntegrationsSettings'
import BillingSettings from './BillingSettings/BillingSettings'
import DataPrivacySettings from './DataPrivacySettings'
import { subscriptionPlans } from '../data/mockBillingInfo'

const SettingsContent: React.FC = () => {
  const {
    activeTab,
    setActiveTab,
    userProfile,
    securitySettings,
    setSecuritySettings,
    notificationSettings,
    setNotificationSettings,
    integrations,
    billingInfo,
    dataPrivacySettings,
    setDataPrivacySettings,
    backupSettings,
    setBackupSettings,
    setIsDeleteDialogOpen,
    handleSave,
    handleExport,
    handleImport,
    handleConnectIntegration,
    handleDisconnectIntegration,
    handlePlanChange,
    handleUpdatePayment,
    handleExportData,
  } = useSettings()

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
    </div>
  )
}

export default SettingsContent 