import { Comment, ProjectCommentApi, TeamMember } from './comment-types'

export const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL

export const FALLBACK_AVATAR = '/api/placeholder/32/32'

export const TEAM_MEMBERS: TeamMember[] = [
  { id: 'sarah', name: 'Sarah Chen', avatar: FALLBACK_AVATAR },
  { id: 'marcus', name: 'Marcus Rodriguez', avatar: FALLBACK_AVATAR },
  { id: 'emily', name: 'Emily Watson', avatar: FALLBACK_AVATAR },
  { id: 'david', name: 'David Kim', avatar: FALLBACK_AVATAR }
]

export const createMockComments = (): Comment[] => [
  {
    id: '1',
    author: {
      name: 'Sarah Chen',
      avatar: FALLBACK_AVATAR,
      role: 'Designer'
    },
    content: "Hey @marcus, I've uploaded the latest mockups. Can you review the navigation flow?",
    timestamp: new Date('2024-01-15T10:30:00'),
    mentions: ['marcus'],
    attachments: [
      {
        id: '1',
        name: 'navigation-mockup.figma',
        type: 'file',
        size: '2.4 MB',
        url: '#'
      },
      {
        id: '2',
        name: 'hero-section.png',
        type: 'image',
        size: '1.2 MB',
        url: '/api/placeholder/300/200'
      }
    ],
    likes: 3,
    isLiked: true,
    replies: [
      {
        id: '2',
        author: {
          name: 'Marcus Rodriguez',
          avatar: FALLBACK_AVATAR,
          role: 'Developer'
        },
        content: "Looks great! The navigation is much cleaner now. I'll start implementing this today.",
        timestamp: new Date('2024-01-15T11:15:00'),
        mentions: [],
        likes: 1,
        isLiked: false,
        replies: []
      }
    ]
  },
  {
    id: '3',
    author: {
      name: 'Emily Watson',
      avatar: FALLBACK_AVATAR,
      role: 'Project Manager'
    },
    content: "Great progress team! We're on track for the milestone. @sarah @marcus keep up the excellent work!",
    timestamp: new Date('2024-01-15T14:20:00'),
    mentions: ['sarah', 'marcus'],
    likes: 5,
    isLiked: true,
    replies: []
  }
]

export const countComments = (comments: Comment[]): number =>
  comments.reduce((total, comment) => {
    const replies = comment.replies ? countComments(comment.replies) : 0
    return total + 1 + replies
  }, 0)

export const extractMentions = (value: string): string[] => {
  const matches = value.match(/@([a-zA-Z0-9_-]+)/g) || []
  return Array.from(new Set(matches.map((mention) => mention.replace('@', '').toLowerCase())))
}

export const mapApiCommentToComment = (apiComment: ProjectCommentApi): Comment => ({
  id: apiComment.id.toString(),
  author: {
    name: apiComment.authorName,
    avatar: apiComment.authorAvatar || FALLBACK_AVATAR,
    role: apiComment.authorRole || 'Team Member'
  },
  content: apiComment.content,
  timestamp: apiComment.createdAt ? new Date(apiComment.createdAt) : new Date(),
  mentions: apiComment.mentions ? [...apiComment.mentions] : [],
  likes: apiComment.likes ?? 0,
  isLiked: apiComment.liked ?? false,
  attachments: undefined,
  replies: apiComment.replies ? apiComment.replies.map(mapApiCommentToComment) : []
})

export const addReplyToComments = (
  comments: Comment[],
  parentId: string,
  reply: Comment
): Comment[] =>
  comments.map((comment) => {
    if (comment.id === parentId) {
      const replies = comment.replies ? [...comment.replies, reply] : [reply]
      return { ...comment, replies }
    }

    if (comment.replies && comment.replies.length > 0) {
      return {
        ...comment,
        replies: addReplyToComments(comment.replies, parentId, reply)
      }
    }

    return comment
  })

export const removeCommentById = (
  comments: Comment[],
  targetId: string
): Comment[] => {
  let changed = false

  const updated = comments.reduce<Comment[]>((acc, comment) => {
    if (comment.id === targetId) {
      changed = true
      return acc
    }

    let nextComment = comment

    if (comment.replies && comment.replies.length > 0) {
      const nextReplies = removeCommentById(comment.replies, targetId)
      if (nextReplies !== comment.replies) {
        nextComment = { ...comment, replies: nextReplies }
        changed = true
      }
    }

    acc.push(nextComment)
    return acc
  }, [])

  return changed ? updated : comments
}

