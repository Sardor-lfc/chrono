"use client"

import React from 'react'
import { TaskCardProps } from './taskCard/parts'
import { DesktopTaskCard } from './taskCard/DesktopTaskCard'
import { MobileTaskCard } from './taskCard/MobileTaskCard'

export const TaskCard = React.memo<TaskCardProps>(({ task, onStatusChange, onEdit, onDelete, themeColors }) => {
  return (
    <div
      className="rounded-lg p-3 sm:p-4 border hover:shadow-md transition-all duration-200"
      style={{ backgroundColor: themeColors.background, borderColor: themeColors.accent }}
    >
      <DesktopTaskCard task={task} onStatusChange={onStatusChange} onEdit={onEdit} onDelete={onDelete} themeColors={themeColors} />
      <MobileTaskCard task={task} onStatusChange={onStatusChange} onEdit={onEdit} onDelete={onDelete} themeColors={themeColors} />
    </div>
  )
})

TaskCard.displayName = 'TaskCard'
