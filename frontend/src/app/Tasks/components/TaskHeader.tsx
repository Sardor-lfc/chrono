import React from 'react'
import { Button } from '@/components/ui/button'
import { Plus } from 'lucide-react'

interface ThemeColors {
  primary: string
  secondary: string
  background: string
  accent: string
}

interface TaskHeaderProps {
  onAddTask: () => void
  themeColors: ThemeColors
}

// header for task page with add button
export const TaskHeader: React.FC<TaskHeaderProps> = ({ onAddTask, themeColors }) => {
  return (
    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
      <div>
        <h1 className="text-3xl font-bold transition-colors" style={{ color: themeColors.primary }}>
          Task Management
        </h1>
        <p className="mt-2 transition-colors" style={{ color: themeColors.secondary }}>
          Manage and track your project tasks
        </p>
      </div>

      <Button
        onClick={onAddTask}
        className="text-white transition-colors"
        style={{ backgroundColor: themeColors.primary }}
      >
        <Plus className="w-4 h-4 mr-2" />
        Add New Task
      </Button>
    </div>
  )
}
