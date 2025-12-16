import React from 'react'
import { Badge } from '@/components/ui/badge'
import { formatters } from '@/app/Projects/utils/projectUtils'
import { ProjectProfitability } from '../types'
import { getMarginBadgeColor, getProgressBarColor, getBudgetStatusText } from '../utils'

interface ProjectCardProps {
  project: ProjectProfitability
}

// Shows financial data for a single project
const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  const statusBadgeColor = project.status === 'completed'
    ? 'bg-green-100 text-green-800 border-green-200'
    : 'bg-blue-100 text-blue-800 border-blue-200'

  const statusLabel = project.status === 'completed' ? 'Finished' : 'Active'
  const profitColor = project.profit >= 0 ? 'text-green-600' : 'text-red-600'

  return (
    <div className="p-4 bg-white border rounded-lg hover:shadow-md transition-shadow">
      {/* Header with name and badges */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-3">
          <div className="flex flex-col">
            <span className="font-medium text-gray-900">{project.name}</span>
            <span className="text-sm text-gray-500">Client: {project.client}</span>
          </div>
          <Badge variant="outline" className={statusBadgeColor}>
            {statusLabel}
          </Badge>
        </div>
        <Badge variant="outline" className={`${getMarginBadgeColor(project.margin)} border`}>
          {project.margin.toFixed(1)}% profit
        </Badge>
      </div>

      {/* Financial stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-3">
        <div className="text-sm">
          <span className="text-gray-500">Planned Income:</span>
          <span className="font-medium text-green-600 ml-1">
            {formatters.currency(project.revenue)}
          </span>
        </div>
        <div className="text-sm">
          <span className="text-gray-500">Actual Cost:</span>
          <span className="font-medium text-blue-600 ml-1">
            {formatters.currency(project.cost)}
          </span>
        </div>
        <div className="text-sm">
          <span className="text-gray-500">Profit/Loss:</span>
          <span className={`font-medium ml-1 ${profitColor}`}>
            {formatters.currency(project.profit)}
          </span>
        </div>
        <div className="text-sm">
          <span className="text-gray-500">Time Used:</span>
          <span className="font-medium text-gray-700 ml-1">
            {project.timeSpent}h of {project.budgetHours}h
          </span>
        </div>
      </div>

      {/* Progress bar */}
      <div className="w-full bg-gray-200 rounded-full h-2">
        <div
          className={`h-2 rounded-full transition-all duration-500 ${getProgressBarColor(project.margin)}`}
          style={{ width: `${Math.min(Math.max(project.margin, 0), 100)}%` }}
        />
      </div>

      {/* Footer with hourly rate and budget status */}
      <div className="flex items-center justify-between text-xs text-gray-500 mt-2">
        <span>Hourly rate: {formatters.currency(project.hourlyRate)}</span>
        <span>{getBudgetStatusText(project.timeSpent, project.budgetHours)}</span>
      </div>
    </div>
  )
}

export default ProjectCard
