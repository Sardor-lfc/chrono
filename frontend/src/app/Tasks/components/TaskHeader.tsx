import React from 'react'
import { Button } from '@/components/ui/button'
import { Plus } from 'lucide-react'

interface TaskHeaderProps {
  onAddTask: () => void
}

// header for task page with add button
export const TaskHeader: React.FC<TaskHeaderProps> = ({ onAddTask }) => {
  return (
    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Task Management</h1>
        <p className="text-gray-600 mt-2">Manage and track your project tasks</p>
      </div>

      <Button onClick={onAddTask} className="bg-blue-600 hover:bg-blue-700">
        <Plus className="w-4 h-4 mr-2" />
        Add New Task
      </Button>
    </div>
  )
}
