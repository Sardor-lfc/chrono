import React from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { LineChart, AlertTriangle, PieChart } from 'lucide-react'
import { OverallMetrics } from '../types'
import ProjectCard from './ProjectCard'

interface ProfitabilityAnalysisProps {
  overallMetrics: OverallMetrics
  projectsLoading: boolean
  projectsError: string | null
  totalProjects: number
}

// Shows loading spinner while data is being fetched
const LoadingState = () => (
  <div className="flex items-center justify-center py-8">
    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600" />
    <span className="ml-2 text-gray-600">Loading project financial data...</span>
  </div>
)

// Shows error message when data fetch fails
const ErrorState: React.FC<{ error: string }> = ({ error }) => (
  <div className="text-center py-8 text-red-500">
    <AlertTriangle className="h-8 w-8 mx-auto mb-2" />
    <p>Unable to load project data: {error}</p>
  </div>
)

// Shows message when no projects exist yet
const EmptyState = () => (
  <div className="text-center py-8 text-gray-500">
    <PieChart className="h-12 w-12 mx-auto mb-4 text-gray-400" />
    <p>No project data available yet</p>
    <p className="text-sm">Create some projects to see financial analysis</p>
  </div>
)

const ProfitabilityAnalysis: React.FC<ProfitabilityAnalysisProps> = ({
  overallMetrics,
  projectsLoading,
  projectsError
}) => {
  // Figure out what to show based on data state
  const renderContent = () => {
    if (projectsLoading) return <LoadingState />
    if (projectsError) return <ErrorState error={projectsError} />
    if (overallMetrics.projects.length === 0) return <EmptyState />

    return (
      <div className="space-y-3">
        {overallMetrics.projects.map((project, index) => (
          <ProjectCard key={index} project={project} />
        ))}
      </div>
    )
  }

  return (
    <Card className="shadow-lg border-0">
      <CardContent>
        <div className="space-y-6">
          <div className="space-y-3">
            <h4 className="font-semibold text-gray-900 flex items-center gap-2">
              <LineChart className="h-4 w-4" />
              Individual Project Performance
            </h4>
            <p className="text-sm text-gray-600 mb-4">
              Each project shows how much money we planned to make vs. how much we actually spent.
              Look for green margins (good profit) and red margins (need attention).
            </p>

            {renderContent()}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

export default ProfitabilityAnalysis
