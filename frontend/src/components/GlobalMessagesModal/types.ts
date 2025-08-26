// Message types for the messaging system
export interface Message {
  id: string
  senderId: string
  senderName: string
  senderAvatar?: string
  content: string
  timestamp: string
  isRead: boolean
}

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

export interface AvailableUser {
  id: string
  name: string
  avatar?: string
  email: string
  role: string
  isOnline: boolean
  department?: string
}
