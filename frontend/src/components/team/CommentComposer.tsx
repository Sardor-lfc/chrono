import React, { ChangeEvent } from 'react'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  AtSign,
  Loader2,
  Paperclip,
  Send,
  Smile,
  File,
  X
} from 'lucide-react'
import { TeamMember } from './comment-types'

interface CommentComposerProps {
  newComment: string
  onCommentChange: (value: string) => void
  onSubmit: () => Promise<void> | void
  attachments: File[]
  onAttachmentsAdd: (files: File[]) => void
  onAttachmentRemove: (index: number) => void
  replyingTo: boolean
  onCancelReply: () => void
  isSubmitting: boolean
  canSubmit: boolean
  showMentionSuggestions: boolean
  mentionOptions: TeamMember[]
  onMentionSelect: (memberId: string) => void
}

const CommentComposer: React.FC<CommentComposerProps> = ({
  newComment,
  onCommentChange,
  onSubmit,
  attachments,
  onAttachmentsAdd,
  onAttachmentRemove,
  replyingTo,
  onCancelReply,
  isSubmitting,
  canSubmit,
  showMentionSuggestions,
  mentionOptions,
  onMentionSelect
}) => {
  const handleUpload = (event: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || [])
    if (files.length > 0) {
      onAttachmentsAdd(files)
    }
    event.target.value = ''
  }

  return (
    <div className="space-y-3">
      {replyingTo && (
        <div className="flex items-center gap-2 text-sm text-blue-600 bg-blue-50 p-2 rounded">
          Replying to comment
          <Button
            variant="ghost"
            size="sm"
            onClick={onCancelReply}
            className="p-0 h-auto text-blue-600"
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
      )}

      <div className="flex gap-3">
        <Avatar className="h-8 w-8 flex-shrink-0">
          <AvatarImage src="/api/placeholder/32/32" alt="You" />
          <AvatarFallback>You</AvatarFallback>
        </Avatar>

        <div className="flex-1 space-y-3">
          <div className="relative">
            <Input
              placeholder="Add a comment... Use @ to mention team members"
              value={newComment}
              onChange={(event) => onCommentChange(event.target.value)}
              className="pr-24"
            />

            {showMentionSuggestions && (
              <div className="absolute top-full left-0 right-0 bg-white border rounded-md shadow-lg z-10 mt-1">
                {mentionOptions.map((member) => (
                  <button
                    key={member.id}
                    className="w-full flex items-center gap-2 p-2 hover:bg-gray-50 text-left"
                    onClick={() => onMentionSelect(member.id)}
                    type="button"
                  >
                    <Avatar className="h-6 w-6">
                      <AvatarImage src={member.avatar} alt={member.name} />
                      <AvatarFallback>
                        {member.name
                          .split(' ')
                          .map((n) => n[0])
                          .join('')}
                      </AvatarFallback>
                    </Avatar>
                    <span className="text-sm">{member.name}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {attachments.length > 0 && (
            <div className="space-y-2">
              {attachments.map((file, index) => (
                <div
                  key={`${file.name}-${index}`}
                  className="flex items-center gap-2 p-2 bg-gray-50 rounded text-sm"
                >
                  <File className="h-4 w-4 text-gray-500" />
                  <span className="flex-1">{file.name}</span>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => onAttachmentRemove(index)}
                    className="p-0 h-auto text-gray-500"
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </div>
          )}

          <div className="flex items-center gap-2">
            <label htmlFor="file-upload">
              <Button variant="ghost" size="sm" className="gap-1" asChild>
                <span>
                  <Paperclip className="h-4 w-4" />
                  Attach
                </span>
              </Button>
            </label>
            <input
              id="file-upload"
              type="file"
              multiple
              className="hidden"
              onChange={handleUpload}
            />

            <Button variant="ghost" size="sm" className="gap-1">
              <Smile className="h-4 w-4" />
              Emoji
            </Button>

            <Button variant="ghost" size="sm" className="gap-1">
              <AtSign className="h-4 w-4" />
              Mention
            </Button>

            <Button
              onClick={() => {
                void onSubmit()
              }}
              disabled={!canSubmit || isSubmitting}
              className="gap-1 ml-auto"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Posting...
                </>
              ) : (
                <>
                  <Send className="h-4 w-4" />
                  Comment
                </>
              )}
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CommentComposer




