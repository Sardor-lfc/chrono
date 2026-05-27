import React from 'react'
import { Building, Users, Clock } from 'lucide-react'
import { TaskCardProps, TaskInfo, TaskStatusBadge, TaskActions } from './parts'

export const DesktopTaskCard: React.FC<TaskCardProps> = ({ task, onStatusChange, onEdit, onDelete, themeColors }) => (
  <div className="hidden md:grid md:grid-cols-12 gap-4 items-center">
    <div className="col-span-3">
      <TaskInfo task={task} maxDescriptionLength={40} themeColors={themeColors} />
    </div>

    <div className="col-span-2">
      <div className="flex items-center gap-2 text-sm">
        <Building className="w-4 h-4" style={{ color: themeColors.secondary }} />
        <span className="transition-colors" style={{ color: themeColors.primary }}>{task.project}</span>
      </div>
    </div>

    <div className="col-span-1">
      <div className="flex items-center gap-2 text-sm">
        <Users className="w-4 h-4" style={{ color: themeColors.secondary }} />
        <span className="transition-colors" style={{ color: themeColors.primary }}>{task.team}</span>
      </div>
    </div>

    <div className="col-span-2">
      <div className="flex items-center gap-2 text-sm">
        <Clock className="w-4 h-4" style={{ color: themeColors.secondary }} />
        <span className="transition-colors" style={{ color: themeColors.primary }}>{task.hoursToSpend}h / {task.budgetHours}h</span>
      </div>
    </div>

    <div className="col-span-1">
      <TaskStatusBadge status={task.status} themeColors={themeColors} />
    </div>

    <div className="col-span-3">
      <TaskActions task={task} onStatusChange={onStatusChange} onEdit={onEdit} onDelete={onDelete} themeColors={themeColors} />
    </div>
  </div>
)
