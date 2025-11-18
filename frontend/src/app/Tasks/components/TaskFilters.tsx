import React from 'react'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Filter } from 'lucide-react'
import { TaskFilters as TaskFiltersType } from '../types'
import { TASK_STATUS, TASK_SOURCE } from '../constants'

interface TaskFiltersProps {
  filters: TaskFiltersType
  onFiltersChange: (filters: Partial<TaskFiltersType>) => void
  availableProjects: string[]
  totalTasks: number
  filteredCount: number
}

// dropdown for status filter
const StatusFilter: React.FC<{
  value: string
  onChange: (value: string) => void
}> = ({ value, onChange }) => (
  <div className="space-y-1">
    <Label className="text-xs text-gray-600">Status</Label>
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger className="w-40">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value={TASK_STATUS.ALL}>All Status</SelectItem>
        <SelectItem value={TASK_STATUS.IN_PROGRESS}>In Progress</SelectItem>
        <SelectItem value={TASK_STATUS.COMPLETED}>Completed</SelectItem>
      </SelectContent>
    </Select>
  </div>
)

// dropdown for project filter
const ProjectFilter: React.FC<{
  value: string
  onChange: (value: string) => void
  availableProjects: string[]
}> = ({ value, onChange, availableProjects }) => (
  <div className="space-y-1">
    <Label className="text-xs text-gray-600">Project</Label>
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger className="w-40">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="All">All Projects</SelectItem>
        {availableProjects.map((project) => (
          <SelectItem key={project} value={project}>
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
}> = ({ value, onChange }) => (
  <div className="space-y-1">
    <Label className="text-xs text-gray-600">Source</Label>
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger className="w-40">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value={TASK_SOURCE.ALL}>All Sources</SelectItem>
        <SelectItem value={TASK_SOURCE.MANUAL}>Manual Entry</SelectItem>
        <SelectItem value={TASK_SOURCE.VOICE}>Voice Entry</SelectItem>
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
}) => {
  return (
    <div className="flex flex-col md:flex-row gap-4 mb-6 p-4 bg-gray-50 rounded-lg">
      <div className="flex items-center gap-2">
        <Filter className="w-4 h-4 text-gray-500" />
        <span className="text-sm font-medium text-gray-700">Filters:</span>
      </div>

      <div className="flex flex-col md:flex-row gap-4">
        <StatusFilter
          value={filters.status}
          onChange={(value) => onFiltersChange({ status: value })}
        />

        <ProjectFilter
          value={filters.project}
          onChange={(value) => onFiltersChange({ project: value })}
          availableProjects={availableProjects}
        />

        <SourceFilter
          value={filters.source}
          onChange={(value) => onFiltersChange({ source: value })}
        />
      </div>

      <div className="ml-auto text-sm text-gray-600">
        {filteredCount} of {totalTasks} tasks
      </div>
    </div>
  )
}
