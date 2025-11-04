"use client"

import React from 'react'
import ProtectedRoute from '@/components/auth/ProtectedRoute'
import { SettingsProvider } from './components/SettingsProvider'
import SettingsContent from './components/SettingsContent'
import DeleteAccountDialogs from './components/DeleteAccountDialogs'

/**
 * Main Settings Page
 * Wraps settings in ProtectedRoute for authenticated users only
 */
const SettingsPage = () => {
  return (
    <ProtectedRoute>
      {/* Provider wraps all settings components to share state */}
      <SettingsProvider>
        {/* Main settings content with all the tabs */}
        <SettingsContent />

        {/* Delete account confirmation dialogs */}
        <DeleteAccountDialogs />
      </SettingsProvider>
    </ProtectedRoute>
  )
}

export default SettingsPage 