'use client'

import React, { createContext, useContext } from 'react'
import { useSession } from 'next-auth/react'
import { NotificationContextType } from './types'
import { useNotificationApi } from './hooks/useNotificationApi'

// the context itself - starts undefined until provider wraps the app
const NotificationContext = createContext<NotificationContextType | undefined>(undefined)

interface NotificationProviderProps {
  children: React.ReactNode
}

// wraps your app and gives access to notification state everywhere
export const NotificationProvider: React.FC<NotificationProviderProps> = ({ children }) => {
  const { data: session } = useSession()
  const userEmail = session?.user?.email

  // all the heavy lifting happens in this hook now
  const notificationState = useNotificationApi({ userEmail })

  return (
    <NotificationContext.Provider value={notificationState}>
      {children}
    </NotificationContext.Provider>
  )
}

// use this hook to access notifications from any component
// throws an error if you forget to wrap with NotificationProvider
export const useNotifications = (): NotificationContextType => {
  const context = useContext(NotificationContext)

  if (!context) {
    throw new Error('useNotifications must be used within a NotificationProvider')
  }

  return context
}
