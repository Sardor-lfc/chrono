"use client"

import React, { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Clock, Users, Building, CheckCircle, Circle, Edit, Trash2, Mic, Keyboard } from 'lucide-react'
import { Task } from '../types'
import { formatTimestamp, canEditTask } from '../utils'
import { VALIDATION, TASK_STATUS } from '../constants'

interface TaskCardProps {
  task: Task
  onStatusChange: (taskId: number | string, newStatus: 'In Progress' | 'Completed') => void
  onEdit: (task: Task) => void
  onDelete: (task: Task) => void
}

interface TruncatedTextProps {
  text: string
  className?: string
  maxLength?: number
}

// shows text with tooltip when its too long
const TruncatedText = React.memo<TruncatedTextProps>(({
  text,
  className,
  maxLength = VALIDATION.MAX_TEXT_LENGTH
}) => {
  const [showTooltip, setShowTooltip] = useState(false)
  const isTruncated = text.length > maxLength
  const displayText = isTruncated ? `${text.slice(0, maxLength)}...` : text

  if (!isTruncated) {
    return <div className={className}>{text}</div>
  }

  return (
    <div className="relative inline-block">
      <div
        className={`${className} cursor-help hover:text-gray-700 transition-colors duration-200`}
        onMouseEnter={() => setShowTooltip(true)}
        onMouseLeave={() => setShowTooltip(false)}
      >
        {displayText}
      </div>

      {showTooltip && (
        <div className="absolute bottom-full left-0 mb-2 px-3 py-2 bg-gray-900 text-white text-sm rounded-md shadow-lg z-50 max-w-xs whitespace-pre-wrap break-words leading-relaxed">
          {text}
          <div className="absolute top-full left-4 w-0 h-0 border-l-4 border-r-4 border-t-4 border-l-transparent border-r-transparent border-t-gray-900"></div>
        </div>
      )}
    </div>
  )
})

TruncatedText.displayName = 'TruncatedText'

// icon to show where task came from
const TaskSourceIcon: React.FC<{ source: 'voice' | 'manual' }> = ({ source }) => {
  if (source === 'voice') {
    return (
      <span title="Voice Entry">
        <Mic className="w-4 h-4 text-blue-500" />
      </span>
    )
  }

  return (
    <span title="Manual Entry">
      <Keyboard className="w-4 h-4 text-gray-500" />
    </span>
  )
}

// main info about the task - name, description, date
const TaskInfo: React.FC<{
  task: Task
  maxDescriptionLength?: number
}> = ({ task, maxDescriptionLength = VALIDATION.MAX_TEXT_LENGTH }) => (
  <div className="flex-1">
    <div className="flex items-start gap-2 mb-1">
      <div className="flex-1">
        <div className="font-semibold text-gray-900">{task.taskName}</div>
      </div>
      <div className="flex-shrink-0">
        <TaskSourceIcon source={task.source} />
      </div>
    </div>
    {task.description && (
      <TruncatedText
        text={task.description}
        className="text-sm text-gray-500 mt-1"
        maxLength={maxDescriptionLength}
      />
    )}
    {task.timestamp && (
      <div className="text-xs text-gray-400 mt-1">
        {formatTimestamp(task.timestamp)}
      </div>
    )}
  </div>
)

// project, team, hours info
const TaskMetadata: React.FC<{ task: Task }> = ({ task }) => (
  <>
    <div className="flex items-center gap-2 text-sm">
      <Building className="w-4 h-4 text-gray-500" />
      <span className="text-gray-700">{task.project}</span>
    </div>
    <div className="flex items-center gap-2 text-sm">
      <Users className="w-4 h-4 text-gray-500" />
      <span className="text-gray-700">{task.team}</span>
    </div>
    <div className="flex items-center gap-2 text-sm">
      <Clock className="w-4 h-4 text-gray-500" />
      <span className="text-gray-700">
        {task.hoursToSpend}h / {task.budgetHours}h
      </span>
    </div>
  </>
)

// badge showing task status
const TaskStatusBadge: React.FC<{ status: Task['status'] }> = ({ status }) => {
  const isCompleted = status === TASK_STATUS.COMPLETED

  return (
    <Badge
      variant={isCompleted ? 'default' : 'secondary'}
      className={isCompleted ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}
    >
      {status}
    </Badge>
  )
}

// buttons for task actions
const TaskActions: React.FC<{
  task: Task
  onStatusChange: (taskId: number | string, newStatus: 'In Progress' | 'Completed') => void
  onEdit: (task: Task) => void
  onDelete: (task: Task) => void
  showLabels?: boolean
}> = ({ task, onStatusChange, onEdit, onDelete, showLabels = false }) => {
  const isCompleted = task.status === TASK_STATUS.COMPLETED
  const isEditable = canEditTask(task)
  const newStatus = isCompleted ? TASK_STATUS.IN_PROGRESS : TASK_STATUS.COMPLETED

  return (
    <div className="flex items-center gap-2">
      {/* toggle status button */}
      <Button
        variant="outline"
        size="sm"
        onClick={() => onStatusChange(task.id, newStatus)}
        className={`flex items-center gap-1 ${showLabels ? 'flex-1' : 'px-3'}`}
      >
        {isCompleted ? (
          <>
            <Circle className="w-3 h-3" />
            <span className={showLabels ? '' : 'hidden sm:inline'}>
              {showLabels ? 'Mark In Progress' : 'In Progress'}
            </span>
          </>
        ) : (
          <>
            <CheckCircle className="w-3 h-3" />
            <span className={showLabels ? '' : 'hidden sm:inline'}>
              {showLabels ? 'Mark Complete' : 'Complete'}
            </span>
          </>
        )}
      </Button>

      {/* edit button */}
      <Button
        variant="ghost"
        size="sm"
        onClick={() => onEdit(task)}
        className="h-8 w-8 p-0 hover:bg-blue-50"
        title={isEditable ? 'Edit Task' : 'Cannot edit voice transcription'}
        disabled={!isEditable}
      >
        <Edit className={`w-4 h-4 ${isEditable ? 'text-blue-600' : 'text-gray-400'}`} />
      </Button>

      {/* delete button */}
      <Button
        variant="ghost"
        size="sm"
        onClick={() => onDelete(task)}
        className="h-8 w-8 p-0 hover:bg-red-50"
        title="Delete Task"
      >
        <Trash2 className="w-4 h-4 text-red-600" />
      </Button>
    </div>
  )
}

// desktop view - shows everything in a row
const DesktopTaskCard: React.FC<TaskCardProps> = ({ task, onStatusChange, onEdit, onDelete }) => (
  <div className="hidden md:grid md:grid-cols-12 gap-4 items-center">
    <div className="col-span-3">
      <TaskInfo task={task} maxDescriptionLength={40} />
    </div>

    <div className="col-span-2">
      <div className="flex items-center gap-2 text-sm">
        <Building className="w-4 h-4 text-gray-500" />
        <span className="text-gray-700">{task.project}</span>
      </div>
    </div>

    <div className="col-span-1">
      <div className="flex items-center gap-2 text-sm">
        <Users className="w-4 h-4 text-gray-500" />
        <span className="text-gray-700">{task.team}</span>
      </div>
    </div>

    <div className="col-span-2">
      <div className="flex items-center gap-2 text-sm">
        <Clock className="w-4 h-4 text-gray-500" />
        <span className="text-gray-700">
          {task.hoursToSpend}h / {task.budgetHours}h
        </span>
      </div>
    </div>

    <div className="col-span-1">
      <TaskStatusBadge status={task.status} />
    </div>

    <div className="col-span-3">
      <TaskActions
        task={task}
        onStatusChange={onStatusChange}
        onEdit={onEdit}
        onDelete={onDelete}
      />
    </div>
  </div>
)

// mobile view - stacks everything vertically
const MobileTaskCard: React.FC<TaskCardProps> = ({ task, onStatusChange, onEdit, onDelete }) => (
  <div className="md:hidden space-y-3">
    {/* task name and status */}
    <div className="flex justify-between items-start">
      <TaskInfo task={task} maxDescriptionLength={VALIDATION.MOBILE_TEXT_LENGTH} />
      <TaskStatusBadge status={task.status} />
    </div>

    {/* Task metadata */}
    <div className="grid grid-cols-2 gap-4 text-sm">
      <TaskMetadata task={task} />
    </div>

    {/* Actions */}
    <div className="flex items-center gap-2 pt-2 border-t border-gray-100">
      <TaskActions
        task={task}
        onStatusChange={onStatusChange}
        onEdit={onEdit}
        onDelete={onDelete}
        showLabels
      />
    </div>
  </div>
)

// main task card component
// works on both desktop and mobile
export const TaskCard = React.memo<TaskCardProps>(({
  task,
  onStatusChange,
  onEdit,
  onDelete
}) => {
  return (
    <div className="bg-white rounded-lg p-4 border border-gray-200 hover:shadow-md hover:border-gray-300 transition-all duration-200">
      <DesktopTaskCard
        task={task}
        onStatusChange={onStatusChange}
        onEdit={onEdit}
        onDelete={onDelete}
      />
      <MobileTaskCard
        task={task}
        onStatusChange={onStatusChange}
        onEdit={onEdit}
        onDelete={onDelete}
      />
    </div>
  )
})

TaskCard.displayName = 'TaskCard'
