import React from 'react'
import { VALIDATION } from '../../constants'
import { TaskCardProps, TaskInfo, TaskMetadata, TaskStatusBadge, TaskActions } from './parts'

export const MobileTaskCard: React.FC<TaskCardProps> = ({ task, onStatusChange, onEdit, onDelete, themeColors }) => (
  <div className="md:hidden space-y-3">
    <div className="flex justify-between items-start">
      <TaskInfo task={task} maxDescriptionLength={VALIDATION.MOBILE_TEXT_LENGTH} themeColors={themeColors} />
      <TaskStatusBadge status={task.status} themeColors={themeColors} />
    </div>

    <div className="grid grid-cols-2 gap-4 text-sm">
      <TaskMetadata task={task} themeColors={themeColors} />
    </div>

    <div className="flex items-center gap-2 pt-2 border-t transition-colors" style={{ borderColor: themeColors.accent }}>
      <TaskActions task={task} onStatusChange={onStatusChange} onEdit={onEdit} onDelete={onDelete} showLabels themeColors={themeColors} />
    </div>
  </div>
)
