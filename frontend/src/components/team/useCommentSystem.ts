import { useCallback, useEffect, useMemo, useState } from 'react'
import { Comment, CommentSystemProps, ProjectCommentApi } from './comment-types'
import {
  API_BASE_URL,
  addReplyToComments,
  countComments,
  createMockComments,
  extractMentions,
  mapApiCommentToComment
} from './comment-helpers'

interface UseCommentSystemResult {
  comments: Comment[]
  loading: boolean
  error: string | null
  isSubmitting: boolean
  totalComments: number
  replyingTo: string | null
  setReplyingTo: (commentId: string | null) => void
  clearError: () => void
  submitComment: (content: string) => Promise<boolean>
  refreshComments: () => Promise<void>
  isProjectContext: boolean
}

const useCommentSystem = ({
  projectId,
  taskId
}: CommentSystemProps): UseCommentSystemResult => {
  const isProjectContext = taskId === 'project'
  const [comments, setComments] = useState<Comment[]>(() =>
    isProjectContext ? [] : createMockComments()
  )
  const [loading, setLoading] = useState<boolean>(isProjectContext)
  const [error, setError] = useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [replyingTo, setReplyingTo] = useState<string | null>(null)

  const fetchComments = useCallback(async () => {
    if (!isProjectContext) {
      return
    }

    if (!projectId) {
      setComments([])
      setLoading(false)
      setError('Project not specified')
      return
    }

    if (!API_BASE_URL) {
      setComments([])
      setLoading(false)
      setError('API URL not configured')
      return
    }

    try {
      setLoading(true)
      setError(null)

      const response = await fetch(
        `${API_BASE_URL}/api/projects/${encodeURIComponent(projectId)}/comments`
      )

      if (!response.ok) {
        throw new Error(`Failed to load comments (${response.status})`)
      }

      const data: unknown = await response.json()

      if (!Array.isArray(data)) {
        throw new Error('Unexpected response format when loading comments')
      }

      const mapped = (data as ProjectCommentApi[]).map(mapApiCommentToComment)
      setComments(mapped)
    } catch (err) {
      setComments([])
      setError(err instanceof Error ? err.message : 'Unable to fetch comments')
    } finally {
      setLoading(false)
    }
  }, [isProjectContext, projectId])

  useEffect(() => {
    if (isProjectContext) {
      fetchComments()
    } else {
      setComments(createMockComments())
      setLoading(false)
      setError(null)
    }

    setReplyingTo(null)
  }, [isProjectContext, projectId, fetchComments])

  const submitComment = useCallback(
    async (content: string) => {
      if (!content.trim() || isSubmitting) {
        return false
      }

      const mentions = extractMentions(content)

      if (isProjectContext) {
        if (!API_BASE_URL) {
          setError('API URL not configured')
          return false
        }

        setIsSubmitting(true)
        setError(null)

        const parentIdNumber = replyingTo ? Number(replyingTo) : null
        const parentIdPayload =
          parentIdNumber !== null && !Number.isNaN(parentIdNumber)
            ? parentIdNumber
            : null

        try {
          const response = await fetch(
            `${API_BASE_URL}/api/projects/${encodeURIComponent(projectId)}/comments`,
            {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json'
              },
              body: JSON.stringify({
                content: content.trim(),
                authorName: 'You',
                authorRole: 'Team Member',
                authorAvatar: '/api/placeholder/32/32',
                mentions,
                parentId: parentIdPayload
              })
            }
          )

          if (!response.ok) {
            throw new Error(`Failed to submit comment (${response.status})`)
          }

          await fetchComments()
          setReplyingTo(null)
          return true
        } catch (err) {
          setError(err instanceof Error ? err.message : 'Unable to submit comment')
          return false
        } finally {
          setIsSubmitting(false)
        }
      }

      const newComment: Comment = {
        id: Date.now().toString(),
        author: {
          name: 'You',
          avatar: '/api/placeholder/32/32',
          role: 'Team Member'
        },
        content: content.trim(),
        timestamp: new Date(),
        mentions,
        likes: 0,
        isLiked: false,
        replies: []
      }

      setComments((prev) =>
        replyingTo
          ? addReplyToComments(prev, replyingTo, newComment)
          : [newComment, ...prev]
      )
      setReplyingTo(null)
      return true
    },
    [fetchComments, isProjectContext, isSubmitting, projectId, replyingTo]
  )

  const clearError = () => setError(null)

  const totalComments = useMemo(() => countComments(comments), [comments])

  return {
    comments,
    loading,
    error,
    isSubmitting,
    totalComments,
    replyingTo,
    setReplyingTo,
    clearError,
    submitComment,
    refreshComments: fetchComments,
    isProjectContext
  }
}

export default useCommentSystem

