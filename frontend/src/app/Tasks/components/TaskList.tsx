import React from 'react'
import { Button } from '@/components/ui/button'
import { Plus, Clock } from 'lucide-react'
import { Task } from '../types'
import { TaskCard } from './TaskCard'

interface TaskListProps {
  tasks: Task[]
  onStatusChange: (taskId: number | string, newStatus: 'In Progress' | 'Completed') => void
  onEdit: (task: Task) => void
  onDelete: (task: Task) => void
  onAddTask: () => void
  isEmpty: boolean
  isFiltered: boolean
}

export const TaskList: React.FC<TaskListProps> = ({
  tasks,
  onStatusChange,
  onEdit,
  onDelete,
  onAddTask,
  isEmpty,
  isFiltered
}) => {
  // Empty state
  if (isEmpty) {
    return (
      <div className="text-center py-12">
        <div className="mx-auto w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-4">
          <Clock className="w-8 h-8 text-gray-400" />
        </div>
        <h3 className="text-lg font-medium text-gray-900 mb-2">No tasks found</h3>
        <p className="text-gray-500 mb-4">
          {isFiltered 
            ? "Try adjusting your filters or create a new task"
            : "Get started by creating your first task"
          }
        </p>
        <Button onClick={onAddTask}>
          <Plus className="w-4 h-4 mr-2" />
          Add Your First Task
        </Button>
      </div>
    )
  }

  return (
    <div className="space-y-2">
      {/* Header - Hidden on mobile */}
      <div className="hidden md:block bg-gray-50 rounded-lg p-4 border border-gray-200">
        <div className="grid grid-cols-12 gap-4 items-center text-sm font-medium text-gray-700">
          <div className="col-span-3">Task Name</div>
          <div className="col-span-2">Project</div>
          <div className="col-span-1">Team</div>
          <div className="col-span-2">Hours (Plan/Budget)</div>
          <div className="col-span-1">Status</div>
          <div className="col-span-3">Actions</div>
        </div>
      </div>

      {/* Task Rows */}
      {tasks.map((task) => (
        <TaskCard
          key={task.id}
          task={task}
          onStatusChange={onStatusChange}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  )
} 