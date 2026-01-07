import React from 'react'
import ConfirmDialog from '@/components/ui/confirm-dialog'
import { Task } from '../types'
import { MESSAGES } from '../constants'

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

// confirmation dialog before deleting task
export const DeleteConfirmDialog: React.FC<DeleteConfirmDialogProps> = ({
  isOpen,
  task,
  onClose,
  onConfirm,
  isLoading,
  themeColors,
}) => {
  const handleConfirm = () => {
    if (task) {
      onConfirm(task.id)
    }
  }

  return (
    <ConfirmDialog
      open={isOpen}
      onOpenChange={onClose}
      onConfirm={handleConfirm}
      title={MESSAGES.DELETE_TITLE}
      description={task ? MESSAGES.DELETE_CONFIRM(task.taskName) : ''}
      confirmText="Delete Task"
      variant="danger"
      isLoading={isLoading}
      themeColors={themeColors}
    />
  )
}
