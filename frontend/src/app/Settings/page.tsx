"use client"

import React from 'react'
import { useSession } from 'next-auth/react'

import { SettingsProvider } from './components/SettingsProvider'
import SettingsLoadingStates from './components/SettingsLoadingStates'
import SettingsContent from './components/SettingsContent'
import DeleteAccountDialogs from './components/DeleteAccountDialogs'

const SettingsPage = () => {
  const { status, data: session } = useSession()

  console.log('SettingsPage - status:', status)
  console.log('SettingsPage - session:', session)

  // Simple test to see if the page is rendering
  console.log('SettingsPage - rendering page')

  return (
    <div>
      <div style={{ padding: '20px', background: 'red', color: 'white' }}>
        Settings Page is Loading - Status: {status}
      </div>
      <SettingsProvider>
        <SettingsLoadingStates status={status} />
        {status === 'authenticated' && (
          <>
            <SettingsContent />
            <DeleteAccountDialogs />
          </>
        )}
      </SettingsProvider>
    </div>
  )
}

export default SettingsPage 