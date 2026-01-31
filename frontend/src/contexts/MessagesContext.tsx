'use client'

import React, { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react'
import type { Conversation, AvailableUser, Message } from '@/types'
import {
  fetchConversations,
  createConversation as apiCreateConversation,
  sendMessage as apiSendMessage,
  markConversationAsRead as apiMarkAsRead,
  deleteConversation as apiDeleteConversation,
  getUnreadCount
} from '@/lib/api'

interface MessagesContextType {
  showMessagesModal: boolean
  openMessages: () => void
  closeMessages: () => void
  unreadCount: number
  conversations: Conversation[]
  createNewConversation: (user: AvailableUser) => Promise<Conversation | null>
  addMessageToConversation: (conversationId: string, message: Omit<Message, 'id'>) => Promise<void>
  markConversationAsRead: (conversationId: string) => Promise<void>
  deleteConversation: (conversationId: string) => Promise<void>
  refreshConversations: () => Promise<void>
  isLoading: boolean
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
  const [conversations, setConversations] = useState<Conversation[]>([])
  const [unreadCount, setUnreadCount] = useState(0)
  const [isLoading, setIsLoading] = useState(false)

  const refreshConversations = useCallback(async () => {
    try {
      setIsLoading(true)
      const [convs, count] = await Promise.all([
        fetchConversations(),
        getUnreadCount()
      ])
      setConversations(convs)
      setUnreadCount(count)
    } catch (err) {
      console.error('Failed to fetch conversations:', err)
    } finally {
      setIsLoading(false)
    }
  }, [])

  useEffect(() => {
    refreshConversations()
  }, [refreshConversations])

  const openMessages = useCallback(() => {
    setShowMessagesModal(true)
    refreshConversations()
  }, [refreshConversations])

  const closeMessages = useCallback(() => {
    setShowMessagesModal(false)
  }, [])

  const createNewConversation = useCallback(async (user: AvailableUser): Promise<Conversation | null> => {
    try {
      const conv = await apiCreateConversation(user.id)
      await refreshConversations()
      return conv
    } catch (err: any) {
      console.error('Failed to create conversation:', err?.message || err)
      return null
    }
  }, [refreshConversations])

  const addMessageToConversation = useCallback(async (conversationId: string, message: Omit<Message, 'id'>): Promise<void> => {
    try {
      const newMsg = await apiSendMessage(conversationId, message.content)

      setConversations(prev =>
        prev.map(conv => {
          if (conv.id === conversationId) {
            return {
              ...conv,
              messages: [...conv.messages, newMsg],
              lastMessage: message.content,
              lastMessageTime: 'now'
            }
          }
          return conv
        })
      )
    } catch (err) {
      console.error('Failed to send message:', err)
    }
  }, [])

  const markConversationAsRead = useCallback(async (conversationId: string): Promise<void> => {
    try {
      await apiMarkAsRead(conversationId)

      setConversations(prev =>
        prev.map(conv => {
          if (conv.id === conversationId) {
            return {
              ...conv,
              unreadCount: 0,
              messages: conv.messages.map(msg => ({ ...msg, isRead: true }))
            }
          }
          return conv
        })
      )

      const count = await getUnreadCount()
      setUnreadCount(count)
    } catch (err) {
      console.error('Failed to mark as read:', err)
    }
  }, [])

  const deleteConversation = useCallback(async (conversationId: string): Promise<void> => {
    try {
      await apiDeleteConversation(conversationId)
      setConversations(prev => prev.filter(conv => conv.id !== conversationId))
    } catch (err) {
      console.error('Failed to delete conversation:', err)
    }
  }, [])

  const value = useMemo<MessagesContextType>(() => ({
    showMessagesModal,
    openMessages,
    closeMessages,
    unreadCount,
    conversations,
    createNewConversation,
    addMessageToConversation,
    markConversationAsRead,
    deleteConversation,
    refreshConversations,
    isLoading
  }), [
    showMessagesModal, unreadCount, conversations, isLoading,
    openMessages, closeMessages, createNewConversation,
    addMessageToConversation, markConversationAsRead,
    deleteConversation, refreshConversations
  ])

  return (
    <MessagesContext.Provider value={value}>
      {children}
    </MessagesContext.Provider>
  )
}
