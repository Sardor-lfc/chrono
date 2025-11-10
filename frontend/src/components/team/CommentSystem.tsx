"use client"

import React, { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { MessageCircle, Loader2 } from 'lucide-react'
import CommentComposer from './CommentComposer'
import CommentThread from './CommentThread'
import useCommentSystem from './useCommentSystem'
import { CommentSystemProps } from './comment-types'
import { TEAM_MEMBERS } from './comment-helpers'

const mentionPattern = /@\w*$/

const CommentSystem: React.FC<CommentSystemProps> = ({ projectId, taskId }) => {
  const {
    comments,
    loading,
    error,
    isSubmitting,
    totalComments,
    replyingTo,
    setReplyingTo,
    clearError,
    submitComment,
    deleteComment
  } = useCommentSystem({ projectId, taskId })

  const [newComment, setNewComment] = useState('')
  const [attachments, setAttachments] = useState<File[]>([])
  const [showMentionSuggestions, setShowMentionSuggestions] = useState(false)

  const handleCommentChange = (value: string) => {
    setNewComment(value)
    setShowMentionSuggestions(mentionPattern.test(value))
    if (error) {
      clearError()
    }
  }

  const handleMentionSelect = (memberId: string) => {
    setNewComment((prev) => prev.replace(/@\w*$/, `@${memberId} `))
    setShowMentionSuggestions(false)
  }

  const handleAttachmentsAdd = (files: File[]) => {
    if (files.length === 0) return
    setAttachments((prev) => [...prev, ...files])
  }

  const handleAttachmentRemove = (index: number) => {
    setAttachments((prev) => prev.filter((_, i) => i !== index))
  }

  const handleSubmit = async () => {
    const success = await submitComment(newComment)
    if (success) {
      setNewComment('')
      setAttachments([])
      setShowMentionSuggestions(false)
    }
  }

  const handleCancelReply = () => setReplyingTo(null)

  const canSubmit = Boolean(newComment.trim())
  const showEmptyState = !loading && comments.length === 0 && !error

  return (
    <Card className="shadow-lg border-0">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <MessageCircle className="h-5 w-5" />
          Comments ({totalComments})
        </CardTitle>
      </CardHeader>

      <CardContent className="space-y-6">
        <CommentComposer
          newComment={newComment}
          onCommentChange={handleCommentChange}
          onSubmit={handleSubmit}
          attachments={attachments}
          onAttachmentsAdd={handleAttachmentsAdd}
          onAttachmentRemove={handleAttachmentRemove}
          replyingTo={Boolean(replyingTo)}
          onCancelReply={handleCancelReply}
          isSubmitting={isSubmitting}
          canSubmit={canSubmit}
          showMentionSuggestions={showMentionSuggestions}
          mentionOptions={TEAM_MEMBERS}
          onMentionSelect={handleMentionSelect}
        />

        {error && (
          <div className="rounded-md border border-red-200 bg-red-50 p-3 text-sm text-red-700">
            {error}
          </div>
        )}

        {loading ? (
          <div className="flex items-center justify-center py-6 text-gray-500">
            <Loader2 className="h-5 w-5 animate-spin mr-2" />
            Loading comments...
          </div>
        ) : (
          <div className="space-y-6">
            {comments.map((comment) => (
              <CommentThread
                key={comment.id}
                comment={comment}
                onReply={(commentId) => setReplyingTo(commentId)}
                onDelete={deleteComment}
              />
            ))}
          </div>
        )}

        {showEmptyState && (
          <div className="text-center py-12 text-gray-500">
            <MessageCircle className="h-12 w-12 mx-auto mb-4 text-gray-300" />
            <p className="text-lg font-medium mb-2">No comments yet</p>
            <p className="text-sm">Start the conversation by adding the first comment.</p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}

export default CommentSystem


