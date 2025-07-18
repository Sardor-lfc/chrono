import React from 'react'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Filter } from 'lucide-react'
import { TaskFilters as TaskFiltersType } from '../types'

interface TaskFiltersProps {
  filters: TaskFiltersType
  onFiltersChange: (filters: Partial<TaskFiltersType>) => void
  availableProjects: string[]
  totalTasks: number
  filteredCount: number
}

export const TaskFilters: React.FC<TaskFiltersProps> = ({
  filters,
  onFiltersChange,
  availableProjects,
  totalTasks,
  filteredCount
}) => {
  return (
    <div className="flex flex-col md:flex-row gap-4 mb-6 p-4 bg-gray-50 rounded-lg">
      <div className="flex items-center gap-2">
        <Filter className="w-4 h-4 text-gray-500" />
        <span className="text-sm font-medium text-gray-700">Filters:</span>
      </div>
      
      <div className="flex flex-col md:flex-row gap-4">
        {/* Status Filter */}
        <div className="space-y-1">
          <Label className="text-xs text-gray-600">Status</Label>
          <Select 
            value={filters.status} 
            onValueChange={(value) => onFiltersChange({ status: value })}
          >
            <SelectTrigger className="w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="All">All Status</SelectItem>
              <SelectItem value="In Progress">In Progress</SelectItem>
              <SelectItem value="Completed">Completed</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Project Filter */}
        <div className="space-y-1">
          <Label className="text-xs text-gray-600">Project</Label>
          <Select 
            value={filters.project} 
            onValueChange={(value) => onFiltersChange({ project: value })}
          >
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

        {/* Source Filter */}
        <div className="space-y-1">
          <Label className="text-xs text-gray-600">Source</Label>
          <Select 
            value={filters.source} 
            onValueChange={(value) => onFiltersChange({ source: value })}
          >
            <SelectTrigger className="w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="All">All Sources</SelectItem>
              <SelectItem value="manual">Manual Entry</SelectItem>
              <SelectItem value="voice">Voice Entry</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Results Count */}
      <div className="ml-auto text-sm text-gray-600">
        {filteredCount} of {totalTasks} tasks
      </div>
    </div>
  )
} 