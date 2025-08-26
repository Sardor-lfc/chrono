'use client'

import React, { createContext, useContext, useState, useEffect } from 'react'
import { Conversation, AvailableUser, Message } from '@/components/GlobalMessagesModal/types'

interface MessagesContextType {
  showMessagesModal: boolean
  openMessages: () => void
  closeMessages: () => void
  unreadCount: number
  conversations: Conversation[]
  createNewConversation: (user: any) => Conversation
  addMessageToConversation: (conversationId: string, message: any) => void
  markConversationAsRead: (conversationId: string) => void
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

const CONVERSATIONS_STORAGE_KEY = 'chrono_conversations'

export const MessagesProvider: React.FC<MessagesProviderProps> = ({ children }) => {
  const [showMessagesModal, setShowMessagesModal] = useState(false)
  const [conversations, setConversations] = useState<Conversation[]>([])

  // Load conversations from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(CONVERSATIONS_STORAGE_KEY)
      if (stored) {
        const parsedConversations = JSON.parse(stored)
        setConversations(parsedConversations)
      }
    } catch (error) {
      console.error('Error loading conversations from localStorage:', error)
    }
  }, [])

  // Save conversations to localStorage whenever they change
  useEffect(() => {
    try {
      localStorage.setItem(CONVERSATIONS_STORAGE_KEY, JSON.stringify(conversations))
    } catch (error) {
      console.error('Error saving conversations to localStorage:', error)
    }
  }, [conversations])

  // Calculate total unread count
  const unreadCount = conversations.reduce((total, conv) => total + conv.unreadCount, 0)

  const openMessages = () => {
    setShowMessagesModal(true)
  }

  const closeMessages = () => {
    setShowMessagesModal(false)
  }

  const createNewConversation = (user: AvailableUser): Conversation => {
    const newConversation: Conversation = {
      id: user.id,
      name: user.name,
      avatar: user.avatar,
      lastMessage: '',
      lastMessageTime: 'now',
      unreadCount: 0,
      isOnline: user.isOnline,
      messages: []
    }

    setConversations(prev => [newConversation, ...prev])
    return newConversation
  }

  const addMessageToConversation = (conversationId: string, message: Omit<Message, 'id'>): void => {
    const newMessage: Message = {
      ...message,
      id: Date.now().toString()
    }

    setConversations(prev =>
      prev.map(conv => {
        if (conv.id === conversationId) {
          return {
            ...conv,
            messages: [...conv.messages, newMessage],
            lastMessage: message.content,
            lastMessageTime: 'now'
          }
        }
        return conv
      })
    )
  }

  const markConversationAsRead = (conversationId: string): void => {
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
  }

  return (
    <MessagesContext.Provider value={{
      showMessagesModal,
      openMessages,
      closeMessages,
      unreadCount,
      conversations,
      createNewConversation,
      addMessageToConversation,
      markConversationAsRead
    }}>
      {children}
    </MessagesContext.Provider>
  )
}
