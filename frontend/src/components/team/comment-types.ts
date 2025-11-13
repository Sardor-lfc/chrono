export interface CommentAttachment {
  id: string
  name: string
  type: 'image' | 'file'
  size: string
  url: string
}

export interface CommentAuthor {
  name: string
  avatar: string
  role: string
}

export interface Comment {
  id: string
  author: CommentAuthor
  content: string
  timestamp: Date
  mentions: string[]
  attachments?: CommentAttachment[]
  replies?: Comment[]
  likes: number
  isLiked: boolean
}

export interface CommentSystemProps {
  projectId: string
  taskId?: string
}

export interface ProjectCommentApi {
  id: number
  projectId: number
  parentId?: number | null
  content: string
  authorName: string
  authorRole?: string | null
  authorAvatar?: string | null
  mentions?: string[] | null
  likes?: number
  liked?: boolean
  createdAt?: string
  updatedAt?: string
  replies?: ProjectCommentApi[]
}

export interface TeamMember {
  id: string
  name: string
  avatar: string
}




