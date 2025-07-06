import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { FolderKanban, CheckCircle, Clock } from 'lucide-react'
import { Project } from '../types'
import { getStatusColor } from '../utils/statusUtils'

interface MilestonesTabProps {
  projects: Project[]
}

interface Milestone {
  name: string
  date: string
  status: 'completed' | 'pending' | 'upcoming'
}

const MilestonesTab: React.FC<MilestonesTabProps> = ({ projects }) => {
  const getMilestones = (): Milestone[] => [
    { name: 'Project Kickoff', date: '2024-01-01', status: 'completed' },
    { name: 'Requirements Analysis', date: '2024-01-08', status: 'completed' },
    { name: 'Design Phase', date: '2024-01-15', status: 'completed' },
    { name: 'Development Start', date: '2024-01-22', status: 'completed' },
    { name: 'Design Review & Approval', date: '2024-02-05', status: 'pending' },
    { name: 'Beta Testing', date: '2024-02-15', status: 'upcoming' },
    { name: 'Final Delivery', date: '2024-03-01', status: 'upcoming' }
  ]

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Project Milestones</h2>
      
      {projects.map((project) => (
        <Card key={project.id} className="shadow-lg border-0">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FolderKanban className="h-5 w-5" />
              {project.name}
            </CardTitle>
          </CardHeader>
          
          <CardContent>
            <div className="space-y-4">
              {/* Timeline */}
              <div className="relative">
                <div className="absolute left-4 top-6 bottom-0 w-0.5 bg-gray-200"></div>
                
                {getMilestones().map((milestone, index) => (
                  <div key={index} className="relative flex items-center gap-4 pb-6">
                    <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center z-10 bg-white ${
                      milestone.status === 'completed' ? 'border-green-500 bg-green-50' :
                      milestone.status === 'pending' ? 'border-blue-500 bg-blue-50' :
                      'border-gray-300'
                    }`}>
                      {milestone.status === 'completed' ? (
                        <CheckCircle className="h-4 w-4 text-green-500" />
                      ) : milestone.status === 'pending' ? (
                        <Clock className="h-4 w-4 text-blue-500" />
                      ) : (
                        <div className="w-2 h-2 bg-gray-300 rounded-full" />
                      )}
                    </div>
                    
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <h4 className="font-medium text-gray-900">{milestone.name}</h4>
                        <Badge className={`${getStatusColor(milestone.status)} border`}>
                          {milestone.status}
                        </Badge>
                      </div>
                      <p className="text-sm text-gray-600">{milestone.date}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}

export default MilestonesTab 