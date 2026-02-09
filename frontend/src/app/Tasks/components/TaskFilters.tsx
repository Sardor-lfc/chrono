import React from 'react'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Filter } from 'lucide-react'
import { TaskFilters as TaskFiltersType } from '../types'
import { TASK_STATUS, TASK_SOURCE } from '../constants'
import { useTranslation } from '@/app/Personalization/i18n/TranslationContext'

interface ThemeColors {
  primary: string
  secondary: string
  background: string
  accent: string
}

interface TaskFiltersProps {
  filters: TaskFiltersType
  onFiltersChange: (filters: Partial<TaskFiltersType>) => void
  availableProjects: string[]
  totalTasks: number
  filteredCount: number
  themeColors: ThemeColors
}

const StatusFilter: React.FC<{
  value: string
  onChange: (value: string) => void
  themeColors: ThemeColors
}> = ({ value, onChange, themeColors }) => {
  const { t } = useTranslation()

  return (
    <div className="space-y-1">
      <Label className="text-xs transition-colors" style={{ color: themeColors.secondary }}>
        {t.tasks.labels.status}
      </Label>
      <Select value={value} onValueChange={onChange}>
        <SelectTrigger className="w-full sm:w-40 transition-colors" style={{ borderColor: themeColors.accent }}>
          <SelectValue />
        </SelectTrigger>
        <SelectContent
          className="transition-colors"
          style={{ backgroundColor: themeColors.background, borderColor: themeColors.accent }}
        >
          <SelectItem
            value={TASK_STATUS.ALL}
            className="transition-colors"
            style={{ color: themeColors.primary }}
          >
            {t.tasks.status.all}
          </SelectItem>
          <SelectItem
            value={TASK_STATUS.IN_PROGRESS}
            className="transition-colors"
            style={{ color: themeColors.primary }}
          >
            {t.tasks.status.inProgress}
          </SelectItem>
          <SelectItem
            value={TASK_STATUS.COMPLETED}
            className="transition-colors"
            style={{ color: themeColors.primary }}
          >
            {t.tasks.status.completed}
          </SelectItem>
        </SelectContent>
      </Select>
    </div>
  )
}

const ProjectFilter: React.FC<{
  value: string
  onChange: (value: string) => void
  availableProjects: string[]
  themeColors: ThemeColors
}> = ({ value, onChange, availableProjects, themeColors }) => {
  const { t } = useTranslation()

  return (
    <div className="space-y-1">
      <Label className="text-xs transition-colors" style={{ color: themeColors.secondary }}>
        {t.tasks.labels.project}
      </Label>
      <Select value={value} onValueChange={onChange}>
        <SelectTrigger className="w-full sm:w-40 transition-colors" style={{ borderColor: themeColors.accent }}>
          <SelectValue />
        </SelectTrigger>
        <SelectContent
          className="transition-colors"
          style={{ backgroundColor: themeColors.background, borderColor: themeColors.accent }}
        >
          <SelectItem
            value="All"
            className="transition-colors"
            style={{ color: themeColors.primary }}
          >
            {t.tasks.project.all}
          </SelectItem>
          {availableProjects.map((project) => (
            <SelectItem
              key={project}
              value={project}
              className="transition-colors"
              style={{ color: themeColors.primary }}
            >
              {project}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  )
}

const SourceFilter: React.FC<{
  value: string
  onChange: (value: string) => void
  themeColors: ThemeColors
}> = ({ value, onChange, themeColors }) => {
  const { t } = useTranslation()

  return (
    <div className="space-y-1">
      <Label className="text-xs transition-colors" style={{ color: themeColors.secondary }}>
        {t.tasks.labels.source}
      </Label>
      <Select value={value} onValueChange={onChange}>
        <SelectTrigger className="w-full sm:w-40 transition-colors" style={{ borderColor: themeColors.accent }}>
          <SelectValue />
        </SelectTrigger>
        <SelectContent
          className="transition-colors"
          style={{ backgroundColor: themeColors.background, borderColor: themeColors.accent }}
        >
          <SelectItem
            value={TASK_SOURCE.ALL}
            className="transition-colors"
            style={{ color: themeColors.primary }}
          >
            {t.tasks.source.all}
          </SelectItem>
          <SelectItem
            value={TASK_SOURCE.MANUAL}
            className="transition-colors"
            style={{ color: themeColors.primary }}
          >
            {t.tasks.source.manual}
          </SelectItem>
          <SelectItem
            value={TASK_SOURCE.VOICE}
            className="transition-colors"
            style={{ color: themeColors.primary }}
          >
            {t.tasks.source.voice}
          </SelectItem>
        </SelectContent>
      </Select>
    </div>
  )
}

export const TaskFilters: React.FC<TaskFiltersProps> = ({
  filters,
  onFiltersChange,
  availableProjects,
  totalTasks,
  filteredCount,
  themeColors,
}) => {
  const { t } = useTranslation()

  return (
    <div
      className="flex flex-col md:flex-row gap-3 sm:gap-4 mb-4 sm:mb-6 p-3 sm:p-4 rounded-lg transition-colors"
      style={{ backgroundColor: `${themeColors.secondary}10`, borderColor: themeColors.accent }}
    >
      <div className="flex items-center gap-2">
        <Filter className="w-4 h-4" style={{ color: themeColors.secondary }} />
        <span className="text-sm font-medium transition-colors" style={{ color: themeColors.primary }}>
          {t.tasks.labels.filters}
        </span>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
        <StatusFilter
          value={filters.status}
          onChange={(value) => onFiltersChange({ status: value })}
          themeColors={themeColors}
        />

        <ProjectFilter
          value={filters.project}
          onChange={(value) => onFiltersChange({ project: value })}
          availableProjects={availableProjects}
          themeColors={themeColors}
        />

        <SourceFilter
          value={filters.source}
          onChange={(value) => onFiltersChange({ source: value })}
          themeColors={themeColors}
        />
      </div>

      <div className="text-sm transition-colors sm:ml-auto" style={{ color: themeColors.secondary }}>
        {filteredCount} / {totalTasks}
      </div>
    </div>
  )
}
