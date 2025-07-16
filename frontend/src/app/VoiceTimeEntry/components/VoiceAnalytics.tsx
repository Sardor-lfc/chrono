import React, { useEffect, useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Headphones } from 'lucide-react'

interface VoiceAnalyticsType {
  commandsThisWeek: number
  totalCommands: number
  webmFiles: number
  txtFiles: number
  averageAccuracy: number
  avgProcessingTime: string
  timeSaved: string
  totalSize: number
}

interface VoiceAnalyticsProps {
  onAnalyticsUpdate?: (analytics: VoiceAnalyticsType) => void
}

const VoiceAnalytics: React.FC<VoiceAnalyticsProps> = ({ onAnalyticsUpdate }) => {
  const [analytics, setAnalytics] = useState<VoiceAnalyticsType>({
    commandsThisWeek: 0,
    totalCommands: 0,
    webmFiles: 0,
    txtFiles: 0,
    averageAccuracy: 0,
    avgProcessingTime: '0s',
    timeSaved: '0h',
    totalSize: 0
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        setLoading(true);
        const response = await fetch("http://localhost:8000/analytics");
        
        if (!response.ok) {
          throw new Error(`Server error: ${response.status}`);
        }
        
        const data = await response.json();
        if (data.error) {
          throw new Error(data.error);
        }
        
        setAnalytics(data.analytics);
        setError(null);
        
        // Call the callback if provided
        if (onAnalyticsUpdate) {
          onAnalyticsUpdate(data.analytics);
        }
        
      } catch (err) {
        console.error('Failed to fetch analytics:', err);
        setError(err instanceof Error ? err.message : 'Failed to fetch analytics');
      } finally {
        setLoading(false);
      }
    };

    fetchAnalytics();
  }, [onAnalyticsUpdate]);

  if (loading) {
    return (
      <Card className="shadow-xl border-0 bg-gradient-to-r from-indigo-500 to-purple-600 text-white">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-white">
            <Headphones className="h-5 w-5" />
            Voice Analytics
          </CardTitle>
          <CardDescription className="text-indigo-100">
            Loading your voice command analytics...
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-center p-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-white mr-3"></div>
            <span className="text-white">Loading analytics...</span>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (error) {
    return (
      <Card className="shadow-xl border-0 bg-gradient-to-r from-red-500 to-pink-600 text-white">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-white">
            <Headphones className="h-5 w-5" />
            Voice Analytics
          </CardTitle>
          <CardDescription className="text-red-100">
            Failed to load analytics data
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="text-center p-4">
            <p className="text-red-100">Error: {error}</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="shadow-xl border-0 bg-gradient-to-r from-indigo-500 to-purple-600 text-white">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-white">
          <Headphones className="h-5 w-5" />
          Voice Analytics
        </CardTitle>
        <CardDescription className="text-indigo-100">
          Your voice command usage and accuracy metrics from S3
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="text-center">
            <div className="text-3xl font-bold mb-1">{analytics.commandsThisWeek}</div>
            <div className="text-sm text-indigo-200">Commands This Week</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold mb-1">{analytics.totalCommands}</div>
            <div className="text-sm text-indigo-200">Total Commands</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold mb-1">{analytics.averageAccuracy}%</div>
            <div className="text-sm text-indigo-200">Average Accuracy</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold mb-1">{analytics.timeSaved}</div>
            <div className="text-sm text-indigo-200">Time Saved</div>
          </div>
        </div>
        
        <div className="mt-6 pt-6 border-t border-indigo-400">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            <div className="text-center">
              <div className="text-lg font-semibold mb-1">{analytics.webmFiles}</div>
              <div className="text-indigo-200">Audio Files</div>
            </div>
            <div className="text-center">
              <div className="text-lg font-semibold mb-1">{analytics.txtFiles}</div>
              <div className="text-indigo-200">Text Files</div>
            </div>
            <div className="text-center">
              <div className="text-lg font-semibold mb-1">{analytics.avgProcessingTime}</div>
              <div className="text-indigo-200">Avg Processing Time</div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

export default VoiceAnalytics 