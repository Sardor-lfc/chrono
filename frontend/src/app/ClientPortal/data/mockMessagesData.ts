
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

// Sample conversations for the Messages Modal
export const mockConversations: Conversation[] = [
  {
    id: '1',
    name: 'Sarah Johnsons',
    avatar: '/api/placeholder/40/40',
    lastMessage: 'Thanks for the project update!',
    lastMessageTime: '2 min ago',
    unreadCount: 2,
    isOnline: true,
    messages: [
      {
        id: '1',
        senderId: '1',
        senderName: 'Sarah Johnsons',
        content: 'Hi! How is the project coming along?',
        timestamp: '10:30 AM',
        isRead: true
      },
      {
        id: '2',
        senderId: 'me',
        senderName: 'You',
        content: 'Great progress! We\'re on track to deliver by Friday.',
        timestamp: '10:32 AM',
        isRead: true
      },
      {
        id: '3',
        senderId: '1',
        senderName: 'Sarah Johnson',
        content: 'Thanks for the project update!',
        timestamp: '10:35 AM',
        isRead: false
      },
      {
        id: '4',
        senderId: '1',
        senderName: 'Sarah Johnson',
        content: 'Could you also send me the latest design files?',
        timestamp: '10:36 AM',
        isRead: false
      }
    ]
  },
  {
    id: '2',
    name: 'Mike Chen',
    avatar: '/api/placeholder/40/40',
    lastMessage: 'Can we schedule a meeting?',
    lastMessageTime: '1 hour ago',
    unreadCount: 0,
    isOnline: false,
    messages: [
      {
        id: '1',
        senderId: '2',
        senderName: 'Mike Chen',
        content: 'Hey! Hope you\'re doing well.',
        timestamp: '9:10 AM',
        isRead: true
      },
      {
        id: '2',
        senderId: 'me',
        senderName: 'You',
        content: 'Hi Mike! Yes, all good here. How about you?',
        timestamp: '9:12 AM',
        isRead: true
      },
      {
        id: '3',
        senderId: '2',
        senderName: 'Mike Chen',
        content: 'Can we schedule a meeting to discuss the timeline?',
        timestamp: '9:15 AM',
        isRead: true
      },
      {
        id: '4',
        senderId: 'me',
        senderName: 'You',
        content: 'Sure! How about tomorrow at 2 PM?',
        timestamp: '9:20 AM',
        isRead: true
      }
    ]
  },
  {
    id: '3',
    name: 'Team Alpha',
    avatar: '/api/placeholder/40/40',
    lastMessage: 'Project deadline moved to next week',
    lastMessageTime: '3 hours ago',
    unreadCount: 1,
    isOnline: true,
    messages: [
      {
        id: '1',
        senderId: '3',
        senderName: 'Team Alpha',
        content: 'Good morning team! Quick update on Project Phoenix.',
        timestamp: '7:30 AM',
        isRead: true
      },
      {
        id: '2',
        senderId: 'me',
        senderName: 'You',
        content: 'Morning! What\'s the update?',
        timestamp: '7:32 AM',
        isRead: true
      },
      {
        id: '3',
        senderId: '3',
        senderName: 'Team Alpha',
        content: 'Project deadline moved to next week due to client feedback.',
        timestamp: '7:45 AM',
        isRead: false
      }
    ]
  },
  {
    id: '4',
    name: 'Emma Wilson',
    avatar: '/api/placeholder/40/40',
    lastMessage: 'The wireframes look great!',
    lastMessageTime: '5 hours ago',
    unreadCount: 0,
    isOnline: true,
    messages: [
      {
        id: '1',
        senderId: '4',
        senderName: 'Emma Wilson',
        content: 'Hi! I reviewed the wireframes you sent.',
        timestamp: '5:30 AM',
        isRead: true
      },
      {
        id: '2',
        senderId: '4',
        senderName: 'Emma Wilson',
        content: 'The wireframes look great! Just a few minor suggestions.',
        timestamp: '5:32 AM',
        isRead: true
      },
      {
        id: '3',
        senderId: 'me',
        senderName: 'You',
        content: 'Thanks! I\'d love to hear your suggestions.',
        timestamp: '5:45 AM',
        isRead: true
      }
    ]
  },
  {
    id: '5',
    name: 'David Rodriguez',
    avatar: '/api/placeholder/40/40',
    lastMessage: 'API documentation is ready',
    lastMessageTime: '1 day ago',
    unreadCount: 0,
    isOnline: false,
    messages: [
      {
        id: '1',
        senderId: '5',
        senderName: 'David Rodriguez',
        content: 'Hey! I\'ve finished the API documentation.',
        timestamp: 'Yesterday 4:20 PM',
        isRead: true
      },
      {
        id: '2',
        senderId: '5',
        senderName: 'David Rodriguez',
        content: 'API documentation is ready for review.',
        timestamp: 'Yesterday 4:22 PM',
        isRead: true
      },
      {
        id: '3',
        senderId: 'me',
        senderName: 'You',
        content: 'Excellent! I\'ll review it today.',
        timestamp: 'Yesterday 4:30 PM',
        isRead: true
      }
    ]
  }
]

// Helper function to get a conversation by ID
export const getConversationById = (id: string): Conversation | undefined => {
  return mockConversations.find(conv => conv.id === id)
}

// Helper function to get total unread count
export const getTotalUnreadCount = (): number => {
  return mockConversations.reduce((total, conv) => total + conv.unreadCount, 0)
}

// Helper function to mark all messages in a conversation as read
export const markConversationAsRead = (conversationId: string): void => {
  const conversation = mockConversations.find(conv => conv.id === conversationId)
  if (conversation) {
    conversation.unreadCount = 0
    conversation.messages.forEach(message => {
      message.isRead = true
    })
  }
}

// Interface for available users
export interface AvailableUser {
  id: string
  name: string
  avatar?: string
  email: string
  role: string
  isOnline: boolean
  department?: string
}

// Mock data for available users in the system
export const mockAvailableUsers: AvailableUser[] = [
  {
    id: 'user-6',
    name: 'Alex Thompson',
    avatar: '/api/placeholder/40/40',
    email: 'alex.thompson@company.com',
    role: 'Frontend Developer',
    isOnline: true,
    department: 'Engineering'
  },
  {
    id: 'user-7',
    name: 'Lisa Chen',
    avatar: '/api/placeholder/40/40',
    email: 'lisa.chen@company.com',
    role: 'UX Designer',
    isOnline: false,
    department: 'Design'
  },
  {
    id: 'user-8',
    name: 'Robert Johnson',
    avatar: '/api/placeholder/40/40',
    email: 'robert.johnson@company.com',
    role: 'Project Manager',
    isOnline: true,
    department: 'Management'
  },
  {
    id: 'user-9',
    name: 'Maria Garcia',
    avatar: '/api/placeholder/40/40',
    email: 'maria.garcia@company.com',
    role: 'Backend Developer',
    isOnline: true,
    department: 'Engineering'
  },
  {
    id: 'user-10',
    name: 'James Wilson',
    avatar: '/api/placeholder/40/40',
    email: 'james.wilson@company.com',
    role: 'DevOps Engineer',
    isOnline: false,
    department: 'Engineering'
  },
  {
    id: 'user-11',
    name: 'Sophie Martin',
    avatar: '/api/placeholder/40/40',
    email: 'sophie.martin@company.com',
    role: 'Marketing Specialist',
    isOnline: true,
    department: 'Marketing'
  },
  {
    id: 'user-12',
    name: 'Daniel Lee',
    avatar: '/api/placeholder/40/40',
    email: 'daniel.lee@company.com',
    role: 'Quality Assurance',
    isOnline: false,
    department: 'Engineering'
  },
  {
    id: 'user-13',
    name: 'Rachel Brown',
    avatar: '/api/placeholder/40/40',
    email: 'rachel.brown@company.com',
    role: 'Business Analyst',
    isOnline: true,
    department: 'Business'
  }
]

// Helper function to get users not in current conversations
export const getAvailableUsersForNewConversation = (): AvailableUser[] => {
  const existingConversationIds = mockConversations.map(conv => conv.id)
  return mockAvailableUsers.filter(user => !existingConversationIds.includes(user.id))
}

// Helper function to create a new conversation with a user
export const createNewConversation = (user: AvailableUser): Conversation => {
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
  
  // Add to mock conversations array
  mockConversations.unshift(newConversation)
  return newConversation
}

// Helper function to add a new message to a conversation
export const addMessageToConversation = (conversationId: string, message: Omit<Message, 'id'>): void => {
  const conversation = mockConversations.find(conv => conv.id === conversationId)
  if (conversation) {
    const newMessage: Message = {
      ...message,
      id: Date.now().toString()
    }
    conversation.messages.push(newMessage)
    conversation.lastMessage = message.content
    conversation.lastMessageTime = 'now'
  }
}
