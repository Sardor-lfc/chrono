"use client"

import React from 'react'
import { useSession } from 'next-auth/react'

import { SettingsProvider } from './components/SettingsProvider'
import SettingsLoadingStates from './components/SettingsLoadingStates'
import SettingsContent from './components/SettingsContent'
import DeleteAccountDialogs from './components/DeleteAccountDialogs'

const SettingsPage = () => {
  const { status } = useSession()

  return (
    <SettingsProvider>
      <SettingsLoadingStates status={status} />
      {status === 'authenticated' && (
        <>
          <SettingsContent />
          <DeleteAccountDialogs />
        </>
      )}
    </SettingsProvider>
  )
}

export default SettingsPage 