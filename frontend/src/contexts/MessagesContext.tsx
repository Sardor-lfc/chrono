'use client'

import React, { createContext, useContext, useState } from 'react'

interface MessagesContextType {
  showMessagesModal: boolean
  openMessages: () => void
  closeMessages: () => void
}

const MessagesContext = createContext<MessagesContextType | undefined>(undefined)

export const useMessages = () => {
  const context = useContext(MessagesContext)
  if (context === undefined) {
    throw new Error('useMessages must be used within a MessagesProvider')
  }
  return context
}

interface MessagesProviderProps {
  children: React.ReactNode
}

export const MessagesProvider: React.FC<MessagesProviderProps> = ({ children }) => {
  const [showMessagesModal, setShowMessagesModal] = useState(false)

  const openMessages = () => {
    setShowMessagesModal(true)
  }

  const closeMessages = () => {
    setShowMessagesModal(false)
  }

  return (
    <MessagesContext.Provider value={{ showMessagesModal, openMessages, closeMessages }}>
      {children}
    </MessagesContext.Provider>
  )
}
