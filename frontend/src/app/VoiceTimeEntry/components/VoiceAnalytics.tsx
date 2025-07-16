import React from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Headphones } from 'lucide-react'

interface VoiceAnalyticsType {
  commandsThisWeek: number
  averageAccuracy: number
  avgProcessingTime: string
  timeSaved: string
}

interface VoiceAnalyticsProps {
  analytics: VoiceAnalyticsType
}

const VoiceAnalytics: React.FC<VoiceAnalyticsProps> = ({ analytics }) => {
  return (
    <Card className="shadow-xl border-0 bg-gradient-to-r from-indigo-500 to-purple-600 text-white">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-white">
          <Headphones className="h-5 w-5" />
          Voice Analytics
        </CardTitle>
        <CardDescription className="text-indigo-100">
          Your voice command usage and accuracy metrics
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="text-center">
            <div className="text-3xl font-bold mb-1">{analytics.commandsThisWeek}</div>
            <div className="text-sm text-indigo-200">Commands This Week</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold mb-1">{analytics.averageAccuracy}%</div>
            <div className="text-sm text-indigo-200">Average Accuracy</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold mb-1">{analytics.avgProcessingTime}</div>
            <div className="text-sm text-indigo-200">Avg Processing Time</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold mb-1">{analytics.timeSaved}</div>
            <div className="text-sm text-indigo-200">Time Saved</div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

export default VoiceAnalytics 