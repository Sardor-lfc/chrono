import React, { useState } from 'react'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { Download, File, Heart, Image, MoreHorizontal, Reply } from 'lucide-react'
import { format } from 'date-fns'
import { Comment } from './comment-types'
import ConfirmDialog from '@/components/ui/confirm-dialog'

interface CommentThreadProps {
  comment: Comment
  onReply: (commentId: string) => void
  onDelete: (commentId: string) => Promise<boolean>
  depth?: number
}

const CommentThread: React.FC<CommentThreadProps> = ({ comment, onReply, onDelete, depth = 0 }) => {
  const isReply = depth > 0
  const [showDeleteDialog, setShowDeleteDialog] = useState(false)
  const [isDeleting, setIsDeleting] = useState(false)

  const handleDelete = async () => {
    if (isDeleting) {
      return false
    }

    setIsDeleting(true)
    try {
      const success = await onDelete(comment.id)
      return success
    } finally {
      setIsDeleting(false)
    }
  }

  return (
    <div className={isReply ? 'ml-12 mt-3' : 'mb-6'}>
      <div className="flex gap-3">
        <Avatar className="h-8 w-8 flex-shrink-0">
          <AvatarImage src={comment.author.avatar} alt={comment.author.name} />
          <AvatarFallback>
            {comment.author.name
              .split(' ')
              .map((n) => n[0])
              .join('')}
          </AvatarFallback>
        </Avatar>

        <div className="flex-1 min-w-0">
          <div className="bg-white rounded-lg border p-4 shadow-sm">
            <div className="flex items-center gap-2 mb-2">
              <span className="font-semibold text-gray-900">{comment.author.name}</span>
              <Badge variant="secondary" className="text-xs">
                {comment.author.role}
              </Badge>
              <span className="text-xs text-gray-500">
                {format(comment.timestamp, 'MMM d, h:mm a')}
              </span>
              {comment.mentions.length > 0 && (
                <Badge variant="outline" className="text-xs gap-1">
                  @{comment.mentions.length}
                </Badge>
              )}
            </div>

            <div className="text-gray-700 mb-3">
              {comment.content.split(' ').map((word, index) =>
                word.startsWith('@') ? (
                  <span key={index} className="bg-blue-100 text-blue-800 px-1 rounded font-medium">
                    {word}
                  </span>
                ) : (
                  <span key={index}>{word} </span>
                )
              )}
            </div>

            {comment.attachments && comment.attachments.length > 0 && (
              <div className="space-y-2 mb-3">
                {comment.attachments.map((attachment) => (
                  <div key={attachment.id} className="flex items-center gap-3 p-2 bg-gray-50 rounded-lg">
                    {attachment.type === 'image' ? (
                      <div className="flex items-center gap-3">
                        <Image className="h-8 w-8 text-blue-500" />
                        <img
                          src={attachment.url}
                          alt={attachment.name}
                          className="h-16 w-24 object-cover rounded"
                        />
                      </div>
                    ) : (
                      <File className="h-8 w-8 text-gray-500" />
                    )}
                    <div className="flex-1">
                      <p className="font-medium text-sm">{attachment.name}</p>
                      <p className="text-xs text-gray-500">{attachment.size}</p>
                    </div>
                    <Button variant="ghost" size="sm" className="gap-1">
                      <Download className="h-4 w-4" />
                      Download
                    </Button>
                  </div>
                ))}
              </div>
            )}

            <div className="flex items-center gap-4 text-sm">
              <Button
                variant="ghost"
                size="sm"
                className={`gap-1 ${comment.isLiked ? 'text-red-500' : 'text-gray-500'}`}
              >
                <Heart className={`h-4 w-4 ${comment.isLiked ? 'fill-current' : ''}`} />
                {comment.likes}
              </Button>

              <Button
                variant="ghost"
                size="sm"
                className="gap-1 text-gray-500"
                onClick={() => onReply(comment.id)}
              >
                <Reply className="h-4 w-4" />
                Reply
              </Button>

              <Button
                variant="ghost"
                size="sm"
                className="text-gray-500"
                onClick={() => setShowDeleteDialog(true)}
              >
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {comment.replies && comment.replies.length > 0 && (
            <div className="mt-3 space-y-3">
              {comment.replies.map((reply) => (
                <CommentThread
                  key={reply.id}
                  comment={reply}
                  onReply={onReply}
                  onDelete={onDelete}
                  depth={depth + 1}
                />
              ))}
            </div>
          )}
        </div>
      </div>
      <ConfirmDialog
        open={showDeleteDialog}
        onOpenChange={setShowDeleteDialog}
        onConfirm={handleDelete}
        title="Delete Comment"
        description="Are you sure you want to delete this comment and all of its replies?"
        confirmText="Delete"
        variant="danger"
        isLoading={isDeleting}
        itemType="comment"
      />
    </div>
  )
}

export default CommentThread


