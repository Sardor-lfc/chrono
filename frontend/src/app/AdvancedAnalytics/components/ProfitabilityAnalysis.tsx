import React from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { formatters } from '@/app/Projects/utils/projectUtils'
import { 
  DollarSign, 
  TrendingUp,
  BarChart3,
  Target,
  LineChart,
  AlertTriangle,
  PieChart
} from 'lucide-react'

interface ProjectProfitability {
  name: string
  client: string
  revenue: number
  cost: number
  profit: number
  margin: number
  status: 'in-progress' | 'completed'
  budgetHours: number
  timeSpent: number
  hourlyRate: number
}

interface OverallMetrics {
  totalRevenue: number
  totalCost: number
  totalProfit: number
  overallMargin: number
  projects: ProjectProfitability[]
}

interface ProfitabilityAnalysisProps {
  overallMetrics: OverallMetrics
  projectsLoading: boolean
  projectsError: string | null
  totalProjects: number
}

const ProfitabilityAnalysis: React.FC<ProfitabilityAnalysisProps> = ({
  overallMetrics,
  projectsLoading,
  projectsError,
  totalProjects
}) => {
  const getMarginBadgeColor = (margin: number) => {
    if (margin > 25) return 'bg-green-100 text-green-800 border-green-200'
    if (margin > 15) return 'bg-yellow-100 text-yellow-800 border-yellow-200'
    if (margin > 5) return 'bg-orange-100 text-orange-800 border-orange-200'
    return 'bg-red-100 text-red-800 border-red-200'
  }

  return (
    <Card className="shadow-lg border-0">
      
      <CardContent>
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-4 rounded-xl border">
              <div className="flex items-center gap-2 mb-2">
                <TrendingUp className="h-5 w-5 text-green-600" />
                <span className="font-semibold text-green-800">Total Revenue</span>
              </div>
              <p className="text-2xl font-bold text-green-600">
                {formatters.currency(overallMetrics.totalRevenue)}
              </p>
              <p className="text-sm text-green-600">
                Planned income from {totalProjects} projects
              </p>
            </div>
            
            <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-4 rounded-xl border">
              <div className="flex items-center gap-2 mb-2">
                <BarChart3 className="h-5 w-5 text-blue-600" />
                <span className="font-semibold text-blue-800">Total Costs</span>
              </div>
              <p className="text-2xl font-bold text-blue-600">
                {formatters.currency(overallMetrics.totalCost)}
              </p>
              <p className="text-sm text-blue-600">
                Money spent on work hours
              </p>
            </div>
            
            <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-4 rounded-xl border">
              <div className="flex items-center gap-2 mb-2">
                <Target className="h-5 w-5 text-purple-600" />
                <span className="font-semibold text-purple-800">Net Profit</span>
              </div>
              <p className="text-2xl font-bold text-purple-600">
                {formatters.currency(overallMetrics.totalProfit)}
              </p>
              <p className="text-sm text-purple-600">
                {overallMetrics.overallMargin.toFixed(1)}% profit margin
              </p>
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="font-semibold text-gray-900 flex items-center gap-2">
              <LineChart className="h-4 w-4" />
              Individual Project Performance
            </h4>
            <p className="text-sm text-gray-600 mb-4">
              Each project shows how much money we planned to make vs. how much we actually spent.
              Look for green margins (good profit) and red margins (need attention).
            </p>
            
            {projectsLoading ? (
              <div className="flex items-center justify-center py-8">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600"></div>
                <span className="ml-2 text-gray-600">Loading project financial data...</span>
              </div>
            ) : projectsError ? (
              <div className="text-center py-8 text-red-500">
                <AlertTriangle className="h-8 w-8 mx-auto mb-2" />
                <p>Unable to load project data: {projectsError}</p>
              </div>
            ) : overallMetrics.projects.length > 0 ? (
              <div className="space-y-3">
                {overallMetrics.projects.map((project, index) => (
                  <div key={index} className="p-4 bg-white border rounded-lg hover:shadow-md transition-shadow">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className="flex flex-col">
                          <span className="font-medium text-gray-900">{project.name}</span>
                          <span className="text-sm text-gray-500">Client: {project.client}</span>
                        </div>
                        <Badge 
                          variant="outline" 
                          className={`${project.status === 'completed' ? 'bg-green-100 text-green-800 border-green-200' : 'bg-blue-100 text-blue-800 border-blue-200'}`}
                        >
                          {project.status === 'completed' ? 'Finished' : 'Active'}
                        </Badge>
                      </div>
                      <Badge 
                        variant="outline" 
                        className={`${getMarginBadgeColor(project.margin)} border`}
                      >
                        {project.margin.toFixed(1)}% profit
                      </Badge>
                    </div>
                    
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
                        <span className={`font-medium ml-1 ${project.profit >= 0 ? 'text-green-600' : 'text-red-600'}`}>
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
                    
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className={`h-2 rounded-full transition-all duration-500 ${
                          project.margin > 25 ? 'bg-green-500' :
                          project.margin > 15 ? 'bg-yellow-500' :
                          project.margin > 5 ? 'bg-orange-500' : 'bg-red-500'
                        }`}
                        style={{ width: `${Math.min(Math.max(project.margin, 0), 100)}%` }}
                      ></div>
                    </div>
                    
                    <div className="flex items-center justify-between text-xs text-gray-500 mt-2">
                      <span>Hourly rate: {formatters.currency(project.hourlyRate)}</span>
                      <span>
                        {project.timeSpent > project.budgetHours ? 
                          `${((project.timeSpent / project.budgetHours - 1) * 100).toFixed(1)}% over time budget` :
                          `${((1 - project.timeSpent / project.budgetHours) * 100).toFixed(1)}% under time budget`
                        }
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-gray-500">
                <PieChart className="h-12 w-12 mx-auto mb-4 text-gray-400" />
                <p>No project data available yet</p>
                <p className="text-sm">Create some projects to see financial analysis</p>
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

export default ProfitabilityAnalysis 