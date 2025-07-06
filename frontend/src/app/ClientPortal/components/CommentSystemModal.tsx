import React from 'react'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import CommentSystem from '@/components/team/CommentSystem'
import { CommentContext } from '../types'

interface CommentSystemModalProps {
  isOpen: boolean
  onClose: () => void
  commentContext: CommentContext | null
}

const CommentSystemModal: React.FC<CommentSystemModalProps> = ({ 
  isOpen, 
  onClose, 
  commentContext 
}) => {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>
            {commentContext?.type === 'timesheet' && `Timesheet Discussion - ${commentContext.id}`}
            {commentContext?.type === 'invoice' && `Invoice Discussion - ${commentContext.id}`}
            {commentContext?.type === 'project' && `Project Team Chat - ${commentContext.id}`}
          </DialogTitle>
        </DialogHeader>
        {commentContext && (
          <CommentSystem 
            projectId={commentContext.id} 
            taskId={commentContext.type}
          />
        )}
      </DialogContent>
    </Dialog>
  )
}

export default CommentSystemModal 