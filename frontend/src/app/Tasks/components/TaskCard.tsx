"use client"

import React, { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Clock, Users, Building, CheckCircle, Circle, Edit, Trash2, Mic, Keyboard } from 'lucide-react'
import { Task } from '../types'
import { formatTimestamp, canEditTask } from '../utils'
import { VALIDATION, TASK_STATUS } from '../constants'
import { useTranslation } from '@/app/Personalization/i18n/TranslationContext'

interface ThemeColors {
  primary: string
  secondary: string
  background: string
  accent: string
}

interface TaskCardProps {
  task: Task
  onStatusChange: (taskId: number | string, newStatus: 'In Progress' | 'Completed') => void
  onEdit: (task: Task) => void
  onDelete: (task: Task) => void
  themeColors: ThemeColors
}

interface TruncatedTextProps {
  text: string
  className?: string
  maxLength?: number
  style?: React.CSSProperties
}

// shows text with tooltip when its too long
const TruncatedText = React.memo<TruncatedTextProps>(({
  text,
  className,
  maxLength = VALIDATION.MAX_TEXT_LENGTH,
  style,
}) => {
  const [showTooltip, setShowTooltip] = useState(false)
  const isTruncated = text.length > maxLength
  const displayText = isTruncated ? `${text.slice(0, maxLength)}...` : text

  if (!isTruncated) {
    return (
      <div className={className} style={style}>
        {text}
      </div>
    )
  }

  return (
    <div className="relative inline-block">
      <div
        className={`${className} cursor-help transition-colors duration-200`}
        style={style}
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

const TaskSourceIcon: React.FC<{ source: 'voice' | 'manual'; themeColors: ThemeColors }> = ({
  source,
  themeColors,
}) => {
  const { t } = useTranslation()

  if (source === 'voice') {
    return (
      <span title={t.tasks.sourceTooltips.voice}>
        <Mic className="w-4 h-4" style={{ color: themeColors.primary }} />
      </span>
    )
  }

  return (
    <span title={t.tasks.sourceTooltips.manual}>
      <Keyboard className="w-4 h-4" style={{ color: themeColors.secondary }} />
    </span>
  )
}

// main info about the task - name, description, date
const TaskInfo: React.FC<{
  task: Task
  maxDescriptionLength?: number
  themeColors: ThemeColors
}> = ({ task, maxDescriptionLength = VALIDATION.MAX_TEXT_LENGTH, themeColors }) => (
  <div className="flex-1">
    <div className="flex items-start gap-2 mb-1">
      <div className="flex-1">
        <div className="font-semibold transition-colors" style={{ color: themeColors.primary }}>
          {task.taskName}
        </div>
      </div>
      <div className="flex-shrink-0">
        <TaskSourceIcon source={task.source} themeColors={themeColors} />
      </div>
    </div>
    {task.description && (
      <TruncatedText
        text={task.description}
        className="text-sm mt-1 transition-colors"
        maxLength={maxDescriptionLength}
        style={{ color: themeColors.secondary }}
      />
    )}
    {task.timestamp && (
      <div className="text-xs mt-1 transition-colors" style={{ color: themeColors.secondary }}>
        {formatTimestamp(task.timestamp)}
      </div>
    )}
  </div>
)

// project, team, hours info
const TaskMetadata: React.FC<{ task: Task; themeColors: ThemeColors }> = ({ task, themeColors }) => (
  <>
    <div className="flex items-center gap-2 text-sm">
      <Building className="w-4 h-4" style={{ color: themeColors.secondary }} />
      <span className="transition-colors" style={{ color: themeColors.primary }}>
        {task.project}
      </span>
    </div>
    <div className="flex items-center gap-2 text-sm">
      <Users className="w-4 h-4" style={{ color: themeColors.secondary }} />
      <span className="transition-colors" style={{ color: themeColors.primary }}>
        {task.team}
      </span>
    </div>
    <div className="flex items-center gap-2 text-sm">
      <Clock className="w-4 h-4" style={{ color: themeColors.secondary }} />
      <span className="transition-colors" style={{ color: themeColors.primary }}>
        {task.hoursToSpend}h / {task.budgetHours}h
      </span>
    </div>
  </>
)

const TaskStatusBadge: React.FC<{ status: Task['status']; themeColors: ThemeColors }> = ({
  status,
  themeColors,
}) => {
  const { t } = useTranslation()
  const isCompleted = status === TASK_STATUS.COMPLETED
  const statusText = isCompleted ? t.tasks.status.completed : t.tasks.status.inProgress

  return (
    <Badge
      variant={isCompleted ? 'default' : 'secondary'}
      className="transition-colors"
      style={{
        backgroundColor: isCompleted ? themeColors.accent : `${themeColors.secondary}20`,
        color: isCompleted ? '#fff' : themeColors.primary,
      }}
    >
      {statusText}
    </Badge>
  )
}

const TaskActions: React.FC<{
  task: Task
  onStatusChange: (taskId: number | string, newStatus: 'In Progress' | 'Completed') => void
  onEdit: (task: Task) => void
  onDelete: (task: Task) => void
  showLabels?: boolean
  themeColors: ThemeColors
}> = ({ task, onStatusChange, onEdit, onDelete, showLabels = false, themeColors }) => {
  const { t } = useTranslation()
  const isCompleted = task.status === TASK_STATUS.COMPLETED
  const isEditable = canEditTask(task)
  const newStatus = isCompleted ? TASK_STATUS.IN_PROGRESS : TASK_STATUS.COMPLETED

  return (
    <div className="flex items-center gap-2">
      <Button
        variant="outline"
        size="sm"
        onClick={() => onStatusChange(task.id, newStatus)}
        className={`flex items-center gap-1 transition-colors ${showLabels ? 'flex-1' : 'px-3'}`}
        style={{ borderColor: themeColors.accent, color: themeColors.primary }}
      >
        {isCompleted ? (
          <>
            <Circle className="w-3 h-3" />
            <span className={showLabels ? '' : 'hidden sm:inline'}>
              {showLabels ? t.tasks.actions.markInProgress : t.tasks.actions.inProgress}
            </span>
          </>
        ) : (
          <>
            <CheckCircle className="w-3 h-3" />
            <span className={showLabels ? '' : 'hidden sm:inline'}>
              {showLabels ? t.tasks.actions.markComplete : t.tasks.actions.complete}
            </span>
          </>
        )}
      </Button>

      <Button
        variant="ghost"
        size="sm"
        onClick={() => onEdit(task)}
        className="h-8 w-8 p-0 transition-colors"
        style={{
          backgroundColor: isEditable ? `${themeColors.primary}10` : 'transparent',
        }}
        title={isEditable ? t.tasks.actions.editTask : t.tasks.actions.cannotEditVoice}
        disabled={!isEditable}
      >
        <Edit
          className="w-4 h-4"
          style={{ color: isEditable ? themeColors.primary : themeColors.secondary }}
        />
      </Button>

      <Button
        variant="ghost"
        size="sm"
        onClick={() => onDelete(task)}
        className="h-8 w-8 p-0 hover:bg-red-50 transition-colors"
        title={t.tasks.actions.deleteTask}
      >
        <Trash2 className="w-4 h-4 text-red-600" />
      </Button>
    </div>
  )
}

// desktop view - shows everything in a row
const DesktopTaskCard: React.FC<TaskCardProps> = ({
  task,
  onStatusChange,
  onEdit,
  onDelete,
  themeColors,
}) => (
  <div className="hidden md:grid md:grid-cols-12 gap-4 items-center">
    <div className="col-span-3">
      <TaskInfo task={task} maxDescriptionLength={40} themeColors={themeColors} />
    </div>

    <div className="col-span-2">
      <div className="flex items-center gap-2 text-sm">
        <Building className="w-4 h-4" style={{ color: themeColors.secondary }} />
        <span className="transition-colors" style={{ color: themeColors.primary }}>
          {task.project}
        </span>
      </div>
    </div>

    <div className="col-span-1">
      <div className="flex items-center gap-2 text-sm">
        <Users className="w-4 h-4" style={{ color: themeColors.secondary }} />
        <span className="transition-colors" style={{ color: themeColors.primary }}>
          {task.team}
        </span>
      </div>
    </div>

    <div className="col-span-2">
      <div className="flex items-center gap-2 text-sm">
        <Clock className="w-4 h-4" style={{ color: themeColors.secondary }} />
        <span className="transition-colors" style={{ color: themeColors.primary }}>
          {task.hoursToSpend}h / {task.budgetHours}h
        </span>
      </div>
    </div>

    <div className="col-span-1">
      <TaskStatusBadge status={task.status} themeColors={themeColors} />
    </div>

    <div className="col-span-3">
      <TaskActions
        task={task}
        onStatusChange={onStatusChange}
        onEdit={onEdit}
        onDelete={onDelete}
        themeColors={themeColors}
      />
    </div>
  </div>
)

// mobile view - stacks everything vertically
const MobileTaskCard: React.FC<TaskCardProps> = ({
  task,
  onStatusChange,
  onEdit,
  onDelete,
  themeColors,
}) => (
  <div className="md:hidden space-y-3">
    {/* task name and status */}
    <div className="flex justify-between items-start">
      <TaskInfo
        task={task}
        maxDescriptionLength={VALIDATION.MOBILE_TEXT_LENGTH}
        themeColors={themeColors}
      />
      <TaskStatusBadge status={task.status} themeColors={themeColors} />
    </div>

    {/* Task metadata */}
    <div className="grid grid-cols-2 gap-4 text-sm">
      <TaskMetadata task={task} themeColors={themeColors} />
    </div>

    {/* Actions */}
    <div
      className="flex items-center gap-2 pt-2 border-t transition-colors"
      style={{ borderColor: themeColors.accent }}
    >
      <TaskActions
        task={task}
        onStatusChange={onStatusChange}
        onEdit={onEdit}
        onDelete={onDelete}
        showLabels
        themeColors={themeColors}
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
  onDelete,
  themeColors,
}) => {
  return (
    <div
      className="rounded-lg p-3 sm:p-4 border hover:shadow-md transition-all duration-200"
      style={{
        backgroundColor: themeColors.background,
        borderColor: themeColors.accent,
      }}
    >
      <DesktopTaskCard
        task={task}
        onStatusChange={onStatusChange}
        onEdit={onEdit}
        onDelete={onDelete}
        themeColors={themeColors}
      />
      <MobileTaskCard
        task={task}
        onStatusChange={onStatusChange}
        onEdit={onEdit}
        onDelete={onDelete}
        themeColors={themeColors}
      />
    </div>
  )
})

TaskCard.displayName = 'TaskCard'
