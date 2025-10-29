"use client"

import React from 'react'
import ProtectedRoute from '@/components/auth/ProtectedRoute'
import { SettingsProvider } from './components/SettingsProvider'
import SettingsContent from './components/SettingsContent'
import DeleteAccountDialogs from './components/DeleteAccountDialogs'

const SettingsPage = () => {
  return (
    <ProtectedRoute>
      <SettingsProvider>
        <SettingsContent />
        <DeleteAccountDialogs />
      </SettingsProvider>
    </ProtectedRoute>
  )
}

export default SettingsPage 