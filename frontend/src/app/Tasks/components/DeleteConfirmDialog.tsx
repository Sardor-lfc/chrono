import React from 'react'
import ConfirmDialog from '@/components/ui/confirm-dialog'
import { Task } from '../types'
import { useTranslation } from '@/app/Personalization/i18n/TranslationContext'

interface ThemeColors {
  primary: string
  secondary: string
  background: string
  accent: string
  cardBg: string
  border: string
}

interface DeleteConfirmDialogProps {
  isOpen: boolean
  task: Task | null
  onClose: () => void
  onConfirm: (taskId: number | string) => void
  isLoading: boolean
  themeColors: ThemeColors
}

export const DeleteConfirmDialog: React.FC<DeleteConfirmDialogProps> = ({
  isOpen,
  task,
  onClose,
  onConfirm,
  isLoading,
  themeColors,
}) => {
  const { t } = useTranslation()

  const handleConfirm = () => {
    if (task) {
      onConfirm(task.id)
    }
  }

  const getDeleteConfirmMessage = (taskName: string) => {
    return t.tasks.dialogs.deleteConfirm.replace('{taskName}', taskName)
  }

  return (
    <ConfirmDialog
      open={isOpen}
      onOpenChange={onClose}
      onConfirm={handleConfirm}
      title={t.tasks.dialogs.deleteTitle}
      description={task ? getDeleteConfirmMessage(task.taskName) : ''}
      confirmText={t.tasks.buttons.deleteTask}
      variant="danger"
      isLoading={isLoading}
      themeColors={themeColors}
    />
  )
}
