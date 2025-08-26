import { useState, useEffect } from 'react'
import { Conversation, Message, AvailableUser } from './types'

const CONVERSATIONS_STORAGE_KEY = 'chrono_conversations'

export const useConversations = () => {
  const [conversations, setConversations] = useState<Conversation[]>([])
  const [loading, setLoading] = useState(true)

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
    } finally {
      setLoading(false)
    }
  }, [])

  // Save conversations to localStorage whenever they change
  useEffect(() => {
    if (!loading) {
      try {
        localStorage.setItem(CONVERSATIONS_STORAGE_KEY, JSON.stringify(conversations))
      } catch (error) {
        console.error('Error saving conversations to localStorage:', error)
      }
    }
  }, [conversations, loading])

  const getConversationById = (id: string): Conversation | undefined => {
    return conversations.find(conv => conv.id === id)
  }

  const getTotalUnreadCount = (): number => {
    return conversations.reduce((total, conv) => total + conv.unreadCount, 0)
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

  const deleteConversation = (conversationId: string): void => {
    setConversations(prev => prev.filter(conv => conv.id !== conversationId))
  }

  return {
    conversations,
    loading,
    getConversationById,
    getTotalUnreadCount,
    markConversationAsRead,
    createNewConversation,
    addMessageToConversation,
    deleteConversation
  }
}
