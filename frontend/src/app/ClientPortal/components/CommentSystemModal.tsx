import React from 'react'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import CommentSystem from '@/components/team/CommentSystem'
import { CommentContext } from '../types'
import { useTheme } from '@/contexts/ThemeContext'
import { getTextColor, getBorderColor } from '@/app/Settings/utils/themeUtils'
import { useTranslation } from '@/app/Personalization/i18n/TranslationContext'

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
  const { themeColors } = useTheme()
  const { t } = useTranslation()

  const textColor = getTextColor(themeColors.background)

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent
        className="sm:max-w-4xl max-h-[85vh] overflow-y-auto"
        style={{
          backgroundColor: themeColors.background,
          borderColor: getBorderColor(themeColors.accent, '30')
        }}
      >
        <DialogHeader>
          <DialogTitle style={{ color: textColor }}>
            {commentContext?.type === 'timesheet' && `${t.clientPortal.commentModal.timesheetDiscussion} - ${commentContext.id}`}
            {commentContext?.type === 'invoice' && `${t.clientPortal.commentModal.invoiceDiscussion} - ${commentContext.id}`}
            {commentContext?.type === 'project' && `${t.clientPortal.commentModal.projectTeamChat} - ${commentContext.id}`}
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