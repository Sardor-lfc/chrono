"use client"

import React, { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Clock, Users, Building, CheckCircle, Circle, Edit, Trash2, Mic, Keyboard } from 'lucide-react'
import { Task } from '../types'

interface TaskCardProps {
  task: Task
  onStatusChange: (taskId: number | string, newStatus: 'In Progress' | 'Completed') => void
  onEdit: (task: Task) => void
  onDelete: (task: Task) => void
}

// Simple custom tooltip component that definitely works
const TruncatedText = React.memo<{
  text: string
  className?: string
  maxLength?: number
}>(({ text, className, maxLength = 50 }) => {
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
          {/* Arrow pointing down */}
          <div className="absolute top-full left-4 w-0 h-0 border-l-4 border-r-4 border-t-4 border-l-transparent border-r-transparent border-t-gray-900"></div>
        </div>
      )}
    </div>
  )
})

export const TaskCard = React.memo<TaskCardProps>(({
  task,
  onStatusChange,
  onEdit,
  onDelete
}) => {
  const formatTimestamp = (timestamp: string) => {
    const date = new Date(timestamp)
    return date.toLocaleString()
  }

  const canEdit = task.source === 'manual'

  return (
    <div className="bg-white rounded-lg p-4 border border-gray-200 hover:shadow-md hover:border-gray-300 transition-all duration-200">
      {/* Desktop Layout */}
      <div className="hidden md:grid md:grid-cols-12 gap-4 items-center">
        {/* Task Name */}
        <div className="col-span-3">
          <div className="flex items-start gap-2 mb-1">
            <div className="flex-1">
              <div className="font-semibold text-gray-900">{task.taskName}</div>
            </div>
            <div className="flex-shrink-0">
              {task.source === 'voice' ? (
                <span title="Voice Entry">
                  <Mic className="w-4 h-4 text-blue-500" />
                </span>
              ) : (
                <span title="Manual Entry">
                  <Keyboard className="w-4 h-4 text-gray-500" />
                </span>
              )}
            </div>
          </div>
          {task.description && (
            <TruncatedText
              text={task.description}
              className="text-sm text-gray-500 mt-1"
              maxLength={40}
            />
          )}
          {task.timestamp && (
            <div className="text-xs text-gray-400 mt-1">
              {formatTimestamp(task.timestamp)}
            </div>
          )}
        </div>

        {/* Project */}
        <div className="col-span-2">
          <div className="flex items-center gap-2 text-sm">
            <Building className="w-4 h-4 text-gray-500" />
            <span className="text-gray-700">{task.project}</span>
          </div>
        </div>

        {/* Team */}
        <div className="col-span-1">
          <div className="flex items-center gap-2 text-sm">
            <Users className="w-4 h-4 text-gray-500" />
            <span className="text-gray-700">{task.team}</span>
          </div>
        </div>

        {/* Hours */}
        <div className="col-span-2">
          <div className="flex items-center gap-2 text-sm">
            <Clock className="w-4 h-4 text-gray-500" />
            <span className="text-gray-700">
              {task.hoursToSpend}h / {task.budgetHours}h
            </span>
          </div>
        </div>

        {/* Status */}
        <div className="col-span-1">
          <Badge 
            variant={task.status === 'Completed' ? 'default' : 'secondary'}
            className={task.status === 'Completed' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}
          >
            {task.status}
          </Badge>
        </div>

        {/* Actions */}
        <div className="col-span-3 flex items-center gap-2">
          {/* Status Toggle */}
          <Button
            variant="outline"
            size="sm"
            onClick={() => onStatusChange(task.id, task.status === 'Completed' ? 'In Progress' : 'Completed')}
            className="flex items-center gap-1 px-3"
          >
            {task.status === 'Completed' ? (
              <>
                <Circle className="w-3 h-3" />
                <span className="hidden sm:inline">In Progress</span>
              </>
            ) : (
              <>
                <CheckCircle className="w-3 h-3" />
                <span className="hidden sm:inline">Complete</span>
              </>
            )}
          </Button>

          {/* Edit Button */}
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onEdit(task)}
            className="h-8 w-8 p-0 hover:bg-blue-50"
            title={canEdit ? "Edit Task" : "Cannot edit voice transcription"}
            disabled={!canEdit}
          >
            <Edit className={`w-4 h-4 ${canEdit ? 'text-blue-600' : 'text-gray-400'}`} />
          </Button>

          {/* Delete Button */}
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
      </div>

      {/* Mobile Layout */}
      <div className="md:hidden space-y-3">
        {/* Task Name and Status */}
        <div className="flex justify-between items-start">
          <div className="flex-1">
            <div className="flex items-start gap-2 mb-1">
              <div className="flex-1">
                <div className="font-semibold text-gray-900">{task.taskName}</div>
              </div>
              <div className="flex-shrink-0">
                {task.source === 'voice' ? (
                  <span title="Voice Entry">
                    <Mic className="w-4 h-4 text-blue-500" />
                  </span>
                ) : (
                  <span title="Manual Entry">
                    <Keyboard className="w-4 h-4 text-gray-500" />
                  </span>
                )}
              </div>
            </div>
            {task.description && (
              <TruncatedText
                text={task.description}
                className="text-sm text-gray-500 mt-1"
                maxLength={100}
              />
            )}
            {task.timestamp && (
              <div className="text-xs text-gray-400 mt-1">
                {formatTimestamp(task.timestamp)}
              </div>
            )}
          </div>
          <Badge 
            variant={task.status === 'Completed' ? 'default' : 'secondary'}
            className={task.status === 'Completed' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}
          >
            {task.status}
          </Badge>
        </div>

        {/* Task Details */}
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div className="flex items-center gap-2">
            <Building className="w-4 h-4 text-gray-500" />
            <span className="text-gray-700">{task.project}</span>
          </div>
          <div className="flex items-center gap-2">
            <Users className="w-4 h-4 text-gray-500" />
            <span className="text-gray-700">{task.team}</span>
          </div>
          <div className="flex items-center gap-2 col-span-2">
            <Clock className="w-4 h-4 text-gray-500" />
            <span className="text-gray-700">
              {task.hoursToSpend}h planned / {task.budgetHours}h budget
            </span>
          </div>
        </div>

        {/* Mobile Actions */}
        <div className="flex items-center gap-2 pt-2 border-t border-gray-100">
          <Button
            variant="outline"
            size="sm"
            onClick={() => onStatusChange(task.id, task.status === 'Completed' ? 'In Progress' : 'Completed')}
            className="flex items-center gap-1 flex-1"
          >
            {task.status === 'Completed' ? (
              <>
                <Circle className="w-3 h-3" />
                Mark In Progress
              </>
            ) : (
              <>
                <CheckCircle className="w-3 h-3" />
                Mark Complete
              </>
            )}
          </Button>

          <Button
            variant="ghost"
            size="sm"
            onClick={() => onEdit(task)}
            className="h-8 w-8 p-0 hover:bg-blue-50"
            title={canEdit ? "Edit Task" : "Cannot edit voice transcription"}
            disabled={!canEdit}
          >
            <Edit className={`w-4 h-4 ${canEdit ? 'text-blue-600' : 'text-gray-400'}`} />
          </Button>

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
      </div>
    </div>
  )
}) 