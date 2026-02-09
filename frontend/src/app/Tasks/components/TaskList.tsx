import React from 'react'
import { Button } from '@/components/ui/button'
import { Plus, Clock } from 'lucide-react'
import { Task } from '../types'
import { TaskCard } from './TaskCard'
import { useTranslation } from '@/app/Personalization/i18n/TranslationContext'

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

const EmptyState: React.FC<{
  isFiltered: boolean
  onAddTask: () => void
  themeColors: ThemeColors
}> = ({ isFiltered, onAddTask, themeColors }) => {
  const { t } = useTranslation()

  return (
    <div className="text-center py-8 sm:py-12 px-4">
      <div
        className="mx-auto w-16 h-16 sm:w-24 sm:h-24 rounded-full flex items-center justify-center mb-3 sm:mb-4 transition-colors"
        style={{ backgroundColor: `${themeColors.secondary}20` }}
      >
        <Clock className="w-6 h-6 sm:w-8 sm:h-8" style={{ color: themeColors.secondary }} />
      </div>
      <h3 className="text-base sm:text-lg font-medium mb-2 transition-colors" style={{ color: themeColors.primary }}>
        {t.tasks.messages.noTasks}
      </h3>
      <p className="mb-4 transition-colors" style={{ color: themeColors.secondary }}>
        {isFiltered ? t.tasks.messages.noTasksFiltered : t.tasks.messages.noTasksEmpty}
      </p>
      <Button
        onClick={onAddTask}
        className="text-white transition-colors"
        style={{ backgroundColor: themeColors.primary }}
      >
        <Plus className="w-4 h-4 mr-2" />
        {t.tasks.buttons.addFirstTask}
      </Button>
    </div>
  )
}

const TaskListHeader: React.FC<{ themeColors: ThemeColors }> = ({ themeColors }) => {
  const { t } = useTranslation()

  return (
    <div
      className="hidden md:block rounded-lg p-4 border transition-colors"
      style={{ backgroundColor: `${themeColors.secondary}10`, borderColor: themeColors.accent }}
    >
      <div
        className="grid grid-cols-12 gap-4 items-center text-sm font-medium transition-colors"
        style={{ color: themeColors.primary }}
      >
        <div className="col-span-3">{t.tasks.tableHeaders.taskName}</div>
        <div className="col-span-2">{t.tasks.tableHeaders.project}</div>
        <div className="col-span-1">{t.tasks.tableHeaders.team}</div>
        <div className="col-span-2">{t.tasks.tableHeaders.hours}</div>
        <div className="col-span-1">{t.tasks.tableHeaders.status}</div>
        <div className="col-span-3">{t.tasks.tableHeaders.actions}</div>
      </div>
    </div>
  )
}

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
