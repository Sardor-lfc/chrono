"use client"

import React from 'react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  User,
  Shield,
  Bell,
  CreditCard,
  Database
} from 'lucide-react'

import { useSettings } from './SettingsProvider'
import SettingsHeader from './SettingsHeader'
import ProfileSettings from './ProfileSettings'
import SecuritySettings from './SecuritySettings/index'
import NotificationSettings from './NotificationSettings'

import BillingSettings from './BillingSettings/BillingSettings'
import DataPrivacySettings from './DataPrivacySettings'
import { subscriptionPlans } from '../data/billingData'
import { useTheme } from '@/contexts/ThemeContext'
import { useTranslation } from '@/app/Personalization/i18n/TranslationContext'
import { Skeleton } from '@/components/ui/skeleton'

const SettingsContent: React.FC = () => {
  // Get settings state from provider
  const {
    activeTab,
    setActiveTab,
    userProfile,
    securitySettings,
    setSecuritySettings,
    notificationSettings,
    setNotificationSettings,
    billingInfo,
    dataPrivacySettings,
    setDataPrivacySettings,
    backupSettings,
    setBackupSettings,
    setIsDeleteDialogOpen,
    handleSave,
    handleExport,
    handleImport,
    handlePlanChange,
    handleExportData,
    saveStatus,
  } = useSettings()

  const { themeColors } = useTheme()
  const { t } = useTranslation()

  // profile hasnt come back yet - show placeholders instead of a blank screen
  if (!userProfile) {
    return (
      <div className="min-h-screen" style={{ backgroundColor: themeColors.background }}>
        <div className="max-w-7xl mx-auto px-3 py-4 sm:px-6 sm:py-8 space-y-6">
          <Skeleton className="h-16 w-full" />
          <div className="flex gap-2">
            {[1, 2, 3, 4, 5].map(i => (
              <Skeleton key={i} className="h-9 w-24" />
            ))}
          </div>
          <div className="space-y-4">
            {[1, 2, 3, 4].map(i => (
              <Skeleton key={i} className="h-12 w-full" />
            ))}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div
      className="min-h-screen transition-colors duration-300"
      style={{ backgroundColor: themeColors.background }}
    >
      {/* Save status notification */}
      {saveStatus && (
        <div className="fixed top-4 right-4 z-50 animate-in slide-in-from-top">
          <div className={`px-4 py-3 rounded-lg shadow-lg ${
            saveStatus.type === 'success'
              ? 'bg-green-500 text-white'
              : 'bg-red-500 text-white'
          }`}>
            <p className="font-medium">{saveStatus.message}</p>
          </div>
        </div>
      )}

      <SettingsHeader
        userProfile={userProfile}
        onSave={handleSave}
        onExport={handleExport}
        onImport={handleImport}
        themeColors={themeColors}
      />

      <div className="max-w-7xl mx-auto px-3 py-4 sm:px-6 sm:py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4 sm:space-y-6">
          <TabsList className="!flex overflow-x-auto no-scrollbar sm:!grid sm:grid-cols-5 sm:w-full lg:w-[600px] gap-1 h-auto p-1">
            <TabsTrigger
              value="profile"
              className="gap-1.5 sm:gap-2 transition-colors whitespace-nowrap flex-shrink-0 text-xs sm:text-sm px-2.5 sm:px-3 py-1.5 sm:py-2"
              style={
                activeTab === 'profile'
                  ? { backgroundColor: themeColors.primary, color: '#fff' }
                  : { borderColor: themeColors.accent }
              }
            >
              <User className="h-4 w-4" />
              {t.settings.tabs.profile}
            </TabsTrigger>
            <TabsTrigger
              value="security"
              className="gap-1.5 sm:gap-2 transition-colors whitespace-nowrap flex-shrink-0 text-xs sm:text-sm px-2.5 sm:px-3 py-1.5 sm:py-2"
              style={
                activeTab === 'security'
                  ? { backgroundColor: themeColors.primary, color: '#fff' }
                  : { borderColor: themeColors.accent }
              }
            >
              <Shield className="h-4 w-4" />
              {t.settings.tabs.security}
            </TabsTrigger>
            <TabsTrigger
              value="notifications"
              className="gap-1.5 sm:gap-2 transition-colors whitespace-nowrap flex-shrink-0 text-xs sm:text-sm px-2.5 sm:px-3 py-1.5 sm:py-2"
              style={
                activeTab === 'notifications'
                  ? { backgroundColor: themeColors.primary, color: '#fff' }
                  : { borderColor: themeColors.accent }
              }
            >
              <Bell className="h-4 w-4" />
              {t.settings.tabs.notifications}
            </TabsTrigger>

            <TabsTrigger
              value="billing"
              className="gap-1.5 sm:gap-2 transition-colors whitespace-nowrap flex-shrink-0 text-xs sm:text-sm px-2.5 sm:px-3 py-1.5 sm:py-2"
              style={
                activeTab === 'billing'
                  ? { backgroundColor: themeColors.primary, color: '#fff' }
                  : { borderColor: themeColors.accent }
              }
            >
              <CreditCard className="h-4 w-4" />
              {t.settings.tabs.billing}
            </TabsTrigger>
            <TabsTrigger
              value="data-privacy"
              className="gap-1.5 sm:gap-2 transition-colors whitespace-nowrap flex-shrink-0 text-xs sm:text-sm px-2.5 sm:px-3 py-1.5 sm:py-2"
              style={
                activeTab === 'data-privacy'
                  ? { backgroundColor: themeColors.primary, color: '#fff' }
                  : { borderColor: themeColors.accent }
              }
            >
              <Database className="h-4 w-4" />
              {t.settings.tabs.dataPrivacy}
            </TabsTrigger>
          </TabsList>

          <TabsContent value="profile" className="space-y-6">
            <ProfileSettings themeColors={themeColors} />
          </TabsContent>

          <TabsContent value="security" className="space-y-6">
            <SecuritySettings
              securitySettings={securitySettings}
              onUpdate={(updates) => setSecuritySettings(prev => ({ ...prev, ...updates }))}
              themeColors={themeColors}
            />
          </TabsContent>

          <TabsContent value="notifications" className="space-y-6">
            <NotificationSettings
              notificationSettings={notificationSettings}
              onUpdate={(updates) => setNotificationSettings(prev => ({ ...prev, ...updates }))}
              themeColors={themeColors}
            />
          </TabsContent>



          <TabsContent value="billing" className="space-y-6">
            <BillingSettings
              billingInfo={billingInfo}
              subscriptionPlans={subscriptionPlans}
              onPlanChange={handlePlanChange}
              themeColors={themeColors}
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
              themeColors={themeColors}
            />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}

export default SettingsContent 