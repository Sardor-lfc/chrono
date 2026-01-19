import React from 'react'
import { Button } from '@/components/ui/button'
import { Plus } from 'lucide-react'
import { useTranslation } from '@/app/Personalization/i18n/TranslationContext'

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

export const TaskHeader: React.FC<TaskHeaderProps> = ({ onAddTask, themeColors }) => {
  const { t } = useTranslation()

  return (
    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
      <div>
        <h1 className="text-3xl font-bold transition-colors" style={{ color: themeColors.primary }}>
          {t.tasks.header.title}
        </h1>
        <p className="mt-2 transition-colors" style={{ color: themeColors.secondary }}>
          {t.tasks.header.subtitle}
        </p>
      </div>

      <Button
        onClick={onAddTask}
        className="text-white transition-colors"
        style={{ backgroundColor: themeColors.primary }}
      >
        <Plus className="w-4 h-4 mr-2" />
        {t.tasks.buttons.addNewTask}
      </Button>
    </div>
  )
}
