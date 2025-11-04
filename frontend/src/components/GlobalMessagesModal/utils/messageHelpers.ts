import { Message, Conversation } from '../types'

/**
 * Generates unique message ID
 */
export const generateMessageId = (): string => {
  return Date.now().toString()
}

/**
 * Checks if message is from current user
 */
export const isOwnMessage = (senderId: string): boolean => {
  return senderId === 'me'
}

/**
 * Calculates total unread messages across all conversations
 */
export const calculateTotalUnread = (conversations: Conversation[]): number => {
  return conversations.reduce((total, conv) => total + conv.unreadCount, 0)
}

/**
 * Marks all messages in a conversation as read
 */
export const markMessagesAsRead = (messages: Message[]): Message[] => {
  return messages.map(msg => ({ ...msg, isRead: true }))
}

/**
 * Gets last message preview from conversation
 */
export const getLastMessagePreview = (conversation: Conversation): string => {
  if (!conversation.lastMessage) {
    return 'No messages yet'
  }
  return conversation.lastMessage
}
