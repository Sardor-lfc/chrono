import React from 'react'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Filter } from 'lucide-react'
import { TaskFilters as TaskFiltersType } from '../types'
import { TASK_STATUS, TASK_SOURCE } from '../constants'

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

// dropdown for status filter
const StatusFilter: React.FC<{
  value: string
  onChange: (value: string) => void
  themeColors: ThemeColors
}> = ({ value, onChange, themeColors }) => (
  <div className="space-y-1">
    <Label className="text-xs transition-colors" style={{ color: themeColors.secondary }}>
      Status
    </Label>
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger className="w-40 transition-colors" style={{ borderColor: themeColors.accent }}>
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
          All Status
        </SelectItem>
        <SelectItem
          value={TASK_STATUS.IN_PROGRESS}
          className="transition-colors"
          style={{ color: themeColors.primary }}
        >
          In Progress
        </SelectItem>
        <SelectItem
          value={TASK_STATUS.COMPLETED}
          className="transition-colors"
          style={{ color: themeColors.primary }}
        >
          Completed
        </SelectItem>
      </SelectContent>
    </Select>
  </div>
)

// dropdown for project filter
const ProjectFilter: React.FC<{
  value: string
  onChange: (value: string) => void
  availableProjects: string[]
  themeColors: ThemeColors
}> = ({ value, onChange, availableProjects, themeColors }) => (
  <div className="space-y-1">
    <Label className="text-xs transition-colors" style={{ color: themeColors.secondary }}>
      Project
    </Label>
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger className="w-40 transition-colors" style={{ borderColor: themeColors.accent }}>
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
          All Projects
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

// dropdown for source filter
const SourceFilter: React.FC<{
  value: string
  onChange: (value: string) => void
  themeColors: ThemeColors
}> = ({ value, onChange, themeColors }) => (
  <div className="space-y-1">
    <Label className="text-xs transition-colors" style={{ color: themeColors.secondary }}>
      Source
    </Label>
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger className="w-40 transition-colors" style={{ borderColor: themeColors.accent }}>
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
          All Sources
        </SelectItem>
        <SelectItem
          value={TASK_SOURCE.MANUAL}
          className="transition-colors"
          style={{ color: themeColors.primary }}
        >
          Manual Entry
        </SelectItem>
        <SelectItem
          value={TASK_SOURCE.VOICE}
          className="transition-colors"
          style={{ color: themeColors.primary }}
        >
          Voice Entry
        </SelectItem>
      </SelectContent>
    </Select>
  </div>
)

// filter bar with all filter options
export const TaskFilters: React.FC<TaskFiltersProps> = ({
  filters,
  onFiltersChange,
  availableProjects,
  totalTasks,
  filteredCount,
  themeColors,
}) => {
  return (
    <div
      className="flex flex-col md:flex-row gap-4 mb-6 p-4 rounded-lg transition-colors"
      style={{ backgroundColor: `${themeColors.secondary}10`, borderColor: themeColors.accent }}
    >
      <div className="flex items-center gap-2">
        <Filter className="w-4 h-4" style={{ color: themeColors.secondary }} />
        <span className="text-sm font-medium transition-colors" style={{ color: themeColors.primary }}>
          Filters:
        </span>
      </div>

      <div className="flex flex-col md:flex-row gap-4">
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

      <div className="ml-auto text-sm transition-colors" style={{ color: themeColors.secondary }}>
        {filteredCount} of {totalTasks} tasks
      </div>
    </div>
  )
}
