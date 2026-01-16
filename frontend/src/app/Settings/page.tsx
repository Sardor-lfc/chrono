"use client"

import React from 'react'
import { useSession } from 'next-auth/react'
import ProtectedRoute from '@/components/auth/ProtectedRoute'
import { SettingsProvider } from './components/SettingsProvider'
import SettingsContent from './components/SettingsContent'
import DeleteAccountDialogs from './components/DeleteAccountDialogs'
import { TranslationProvider } from '../Personalization/i18n/TranslationContext'

const SettingsPage = () => {
  const { data: session } = useSession()

  return (
    <ProtectedRoute>
      <TranslationProvider userEmail={session?.user?.email || undefined}>
        <SettingsProvider>
          <SettingsContent />
          <DeleteAccountDialogs />
        </SettingsProvider>
      </TranslationProvider>
    </ProtectedRoute>
  )
}

export default SettingsPage 