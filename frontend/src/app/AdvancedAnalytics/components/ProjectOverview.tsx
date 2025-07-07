import React from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Target } from 'lucide-react'

interface ProjectOverviewProps {
  completedProjects: number
  inProgressProjects: number
  totalProjects: number
}

const ProjectOverview: React.FC<ProjectOverviewProps> = ({
  completedProjects,
  inProgressProjects,
  totalProjects
}) => {
  const completionRate = totalProjects > 0 ? (completedProjects / totalProjects) * 100 : 0

  return (
    <Card className="shadow-lg border-0">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Target className="h-5 w-5" />
          Project Status Summary
        </CardTitle>
        <CardDescription>
          Quick overview of all project statuses
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-3">
          <div className="flex items-center justify-between p-3 rounded-lg bg-green-50">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              <span className="text-sm font-medium text-gray-900">Completed Projects</span>
            </div>
            <span className="text-lg font-bold text-green-600">{completedProjects}</span>
          </div>
          
          <div className="flex items-center justify-between p-3 rounded-lg bg-blue-50">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
              <span className="text-sm font-medium text-gray-900">Active Projects</span>
            </div>
            <span className="text-lg font-bold text-blue-600">{inProgressProjects}</span>
          </div>
          
          <div className="flex items-center justify-between p-3 rounded-lg bg-gray-50">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-gray-500 rounded-full"></div>
              <span className="text-sm font-medium text-gray-900">Total Projects</span>
            </div>
            <span className="text-lg font-bold text-gray-600">{totalProjects}</span>
          </div>
        </div>
        
        {totalProjects > 0 && (
          <div className="mt-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-700">Completion Rate</span>
              <span className="text-sm font-bold text-gray-900">{completionRate.toFixed(1)}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="h-2 bg-green-500 rounded-full transition-all duration-500"
                style={{ width: `${completionRate}%` }}
              ></div>
            </div>
            <p className="text-xs text-gray-600 mt-1">
              {completedProjects} out of {totalProjects} projects finished
            </p>
          </div>
        )}

        <div className="mt-4 p-3 bg-blue-50 rounded-lg">
          <h5 className="text-sm font-semibold text-blue-800 mb-1">Quick Insight</h5>
          {totalProjects === 0 ? (
            <p className="text-sm text-blue-700">No projects created yet. Start by adding your first project!</p>
          ) : completionRate >= 80 ? (
            <p className="text-sm text-blue-700">Great job! Most projects are completed. Team is performing well.</p>
          ) : completionRate >= 50 ? (
            <p className="text-sm text-blue-700">Good progress. About half of projects are done. Keep up the momentum!</p>
          ) : inProgressProjects > completedProjects ? (
            <p className="text-sm text-blue-700">Many active projects. Consider focusing on completing current ones before starting new ones.</p>
          ) : (
            <p className="text-sm text-blue-700">Getting started with projects. Focus on steady completion rates.</p>
          )}
        </div>
      </CardContent>
    </Card>
  )
}

export default ProjectOverview 