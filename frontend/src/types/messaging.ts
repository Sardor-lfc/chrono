// Messaging and conversation types

// Single message in a conversation
export interface Message {
  id: string;
  senderId: string;
  senderName: string;
  senderAvatar?: string;
  content: string;
  timestamp: string;
  isRead: boolean;
}

// Conversation with messages
export interface Conversation {
  id: string;
  participantId: string;
  name: string;
  avatar?: string;
  lastMessage: string;
  lastMessageTime: string;
  unreadCount: number;
  isOnline: boolean;
  messages: Message[];
}

// Comment attachment
export interface CommentAttachment {
  id: string;
  name: string;
  type: 'image' | 'file';
  size: string;
  url: string;
}

// Comment author info
export interface CommentAuthor {
  name: string;
  avatar: string;
  role: string;
}

// Comment in project/task discussions
export interface Comment {
  id: string;
  author: CommentAuthor;
  content: string;
  timestamp: Date;
  mentions: string[];
  attachments?: CommentAttachment[];
  replies?: Comment[];
  likes: number;
  isLiked: boolean;
}

// Comment from API response
export interface ProjectCommentApi {
  id: number;
  projectId: number;
  parentId?: number | null;
  content: string;
  authorName: string;
  authorRole?: string | null;
  authorAvatar?: string | null;
  mentions?: string[] | null;
  likes?: number;
  liked?: boolean;
  createdAt?: string;
  updatedAt?: string;
  replies?: ProjectCommentApi[];
}

// Context for comments (what entity they belong to)
export interface CommentContext {
  type: 'timesheet' | 'invoice' | 'project';
  id: string;
}

// Props for comment system component
export interface CommentSystemProps {
  projectId: string;
  taskId?: string;
}
