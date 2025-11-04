// Types for messaging system

// Single message in a conversation
export interface Message {
  id: string
  senderId: string
  senderName: string
  senderAvatar?: string
  content: string
  timestamp: string
  isRead: boolean
}

// Conversation with user and messages
export interface Conversation {
  id: string
  name: string
  avatar?: string
  lastMessage: string
  lastMessageTime: string
  unreadCount: number
  isOnline: boolean
  messages: Message[]
}

// User available for starting conversations
export interface AvailableUser {
  id: string
  name: string
  avatar?: string
  email: string
  role: string
  isOnline: boolean
  department?: string
}
