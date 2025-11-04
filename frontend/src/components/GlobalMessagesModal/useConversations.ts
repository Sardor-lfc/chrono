import { useState, useEffect } from 'react'
import { Conversation, Message, AvailableUser } from './types'
import {
  loadConversationsFromStorage,
  saveConversationsToStorage,
  generateMessageId,
  calculateTotalUnread,
  markMessagesAsRead
} from './utils'
import { UI_TEXT } from './constants'

/**
 * Manages conversations state and localStorage persistence
 */
export const useConversations = () => {
  const [conversations, setConversations] = useState<Conversation[]>([])
  const [loading, setLoading] = useState(true)

  // Load conversations on mount
  useEffect(() => {
    const loaded = loadConversationsFromStorage()
    setConversations(loaded)
    setLoading(false)
  }, [])

  // Save conversations when they change
  useEffect(() => {
    if (!loading) {
      saveConversationsToStorage(conversations)
    }
  }, [conversations, loading])

  /**
   * Gets conversation by ID
   */
  const getConversationById = (id: string): Conversation | undefined => {
    return conversations.find(conv => conv.id === id)
  }

  /**
   * Calculates total unread messages
   */
  const getTotalUnreadCount = (): number => {
    return calculateTotalUnread(conversations)
  }

  /**
   * Marks all messages in conversation as read
   */
  const markConversationAsRead = (conversationId: string): void => {
    setConversations(prev =>
      prev.map(conv => {
        if (conv.id === conversationId) {
          return {
            ...conv,
            unreadCount: 0,
            messages: markMessagesAsRead(conv.messages)
          }
        }
        return conv
      })
    )
  }

  /**
   * Creates new conversation from user
   */
  const createNewConversation = (user: AvailableUser): Conversation => {
    const newConversation: Conversation = {
      id: user.id,
      name: user.name,
      avatar: user.avatar,
      lastMessage: '',
      lastMessageTime: UI_TEXT.NOW,
      unreadCount: 0,
      isOnline: user.isOnline,
      messages: []
    }

    setConversations(prev => [newConversation, ...prev])
    return newConversation
  }

  /**
   * Adds message to conversation
   */
  const addMessageToConversation = (conversationId: string, message: Omit<Message, 'id'>): void => {
    const newMessage: Message = {
      ...message,
      id: generateMessageId()
    }

    setConversations(prev =>
      prev.map(conv => {
        if (conv.id === conversationId) {
          return {
            ...conv,
            messages: [...conv.messages, newMessage],
            lastMessage: message.content,
            lastMessageTime: UI_TEXT.NOW
          }
        }
        return conv
      })
    )
  }

  /**
   * Deletes conversation by ID
   */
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
