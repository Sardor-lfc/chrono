import React from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Clock } from 'lucide-react'
import { VoiceCommand } from '../types'

interface VoiceCommandHistoryProps {
  recentCommands: VoiceCommand[]
}

const VoiceCommandHistory: React.FC<VoiceCommandHistoryProps> = ({ recentCommands }) => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'error': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <Card className="shadow-xl border-0 bg-white/80 backdrop-blur-sm">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Clock className="h-5 w-5 text-blue-600" />
          Recent Commands
        </CardTitle>
        <CardDescription>
          Your latest voice time entries
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {recentCommands.map((command) => (
          <div key={command.id} className="p-4 bg-gradient-to-r from-gray-50 to-blue-50 rounded-lg border border-gray-100">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-2">
                <Badge className={getStatusColor(command.status)}>
                  {command.status}
                </Badge>
                <span className="text-xs text-gray-500">{command.timestamp}</span>
              </div>
              <Badge variant="outline" className="text-xs">
                {command.confidence}% confidence
              </Badge>
            </div>
            
            <div className="space-y-2">
              <p className="text-sm text-gray-700 italic">"{command.command}"</p>
              
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div>
                  <span className="text-gray-500">Duration:</span>
                  <span className="ml-1 font-medium">{command.parsed.duration}</span>
                </div>
                <div>
                  <span className="text-gray-500">Project:</span>
                  <span className="ml-1 font-medium">{command.parsed.project}</span>
                </div>
                <div>
                  <span className="text-gray-500">Category:</span>
                  <span className="ml-1 font-medium">{command.parsed.category}</span>
                </div>
                <div>
                  <span className="text-gray-500">Billable:</span>
                  <span className={`ml-1 font-medium ${command.parsed.billable ? 'text-green-600' : 'text-orange-600'}`}>
                    {command.parsed.billable ? 'Yes' : 'No'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}

export default VoiceCommandHistory 