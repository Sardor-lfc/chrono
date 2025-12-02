import React from 'react'
import { Button } from '@/components/ui/button'
import { Plus, Clock } from 'lucide-react'
import { Task } from '../types'
import { TaskCard } from './TaskCard'
import { MESSAGES } from '../constants'

interface ThemeColors {
  primary: string
  secondary: string
  background: string
  accent: string
}

interface TaskListProps {
  tasks: Task[]
  onStatusChange: (taskId: number | string, newStatus: 'In Progress' | 'Completed') => void
  onEdit: (task: Task) => void
  onDelete: (task: Task) => void
  onAddTask: () => void
  isEmpty: boolean
  isFiltered: boolean
  themeColors: ThemeColors
}

// shows when there are no tasks
const EmptyState: React.FC<{
  isFiltered: boolean
  onAddTask: () => void
  themeColors: ThemeColors
}> = ({ isFiltered, onAddTask, themeColors }) => (
  <div className="text-center py-12">
    <div
      className="mx-auto w-24 h-24 rounded-full flex items-center justify-center mb-4 transition-colors"
      style={{ backgroundColor: `${themeColors.secondary}20` }}
    >
      <Clock className="w-8 h-8" style={{ color: themeColors.secondary }} />
    </div>
    <h3 className="text-lg font-medium mb-2 transition-colors" style={{ color: themeColors.primary }}>
      {MESSAGES.NO_TASKS}
    </h3>
    <p className="mb-4 transition-colors" style={{ color: themeColors.secondary }}>
      {isFiltered ? MESSAGES.NO_TASKS_FILTERED : MESSAGES.NO_TASKS_EMPTY}
    </p>
    <Button
      onClick={onAddTask}
      className="text-white transition-colors"
      style={{ backgroundColor: themeColors.primary }}
    >
      <Plus className="w-4 h-4 mr-2" />
      Add Your First Task
    </Button>
  </div>
)

// table headers for desktop
const TaskListHeader: React.FC<{ themeColors: ThemeColors }> = ({ themeColors }) => (
  <div
    className="hidden md:block rounded-lg p-4 border transition-colors"
    style={{ backgroundColor: `${themeColors.secondary}10`, borderColor: themeColors.accent }}
  >
    <div
      className="grid grid-cols-12 gap-4 items-center text-sm font-medium transition-colors"
      style={{ color: themeColors.primary }}
    >
      <div className="col-span-3">Task Name</div>
      <div className="col-span-2">Project</div>
      <div className="col-span-1">Team</div>
      <div className="col-span-2">Hours (Plan/Budget)</div>
      <div className="col-span-1">Status</div>
      <div className="col-span-3">Actions</div>
    </div>
  </div>
)

// list of all tasks or empty state
export const TaskList: React.FC<TaskListProps> = ({
  tasks,
  onStatusChange,
  onEdit,
  onDelete,
  onAddTask,
  isEmpty,
  isFiltered,
  themeColors,
}) => {
  if (isEmpty) {
    return <EmptyState isFiltered={isFiltered} onAddTask={onAddTask} themeColors={themeColors} />
  }

  return (
    <div className="space-y-2">
      <TaskListHeader themeColors={themeColors} />

      {tasks.map((task) => (
        <TaskCard
          key={task.id}
          task={task}
          onStatusChange={onStatusChange}
          onEdit={onEdit}
          onDelete={onDelete}
          themeColors={themeColors}
        />
      ))}
    </div>
  )
}
