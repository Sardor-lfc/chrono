import React from 'react'
import ConfirmDialog from '@/components/ui/confirm-dialog'
import { Task } from '../types'

interface DeleteConfirmDialogProps {
  isOpen: boolean
  task: Task | null
  onClose: () => void
  onConfirm: (taskId: number | string) => void
  isLoading: boolean
}

export const DeleteConfirmDialog: React.FC<DeleteConfirmDialogProps> = ({
  isOpen,
  task,
  onClose,
  onConfirm,
  isLoading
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
      title="Delete Task"
      description={`Are you sure you want to delete "${task?.taskName}"? This action cannot be undone.`}
      confirmText="Delete Task"
      variant="danger"
      isLoading={isLoading}
    />
  )
} 