import React, { useEffect, useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Headphones, Clock, FileText, Mic, Database, Zap } from 'lucide-react'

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
      <Card className="shadow-lg border-0 bg-white/90 backdrop-blur-sm">
        <CardHeader className="pb-4">
          <CardTitle className="flex items-center gap-2 text-gray-800">
            <Headphones className="h-5 w-5 text-blue-600" />
            Voice Analytics
          </CardTitle>
          <CardDescription className="text-gray-600">
            Loading your voice command analytics...
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-center p-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mr-3"></div>
            <span className="text-gray-600">Loading analytics...</span>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (error) {
    return (
      <Card className="shadow-lg border-0 bg-white/90 backdrop-blur-sm">
        <CardHeader className="pb-4">
          <CardTitle className="flex items-center gap-2 text-gray-800">
            <Headphones className="h-5 w-5 text-red-600" />
            Voice Analytics
          </CardTitle>
          <CardDescription className="text-red-600">
            Failed to load analytics data
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="text-center p-4">
            <p className="text-red-600">Error: {error}</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  const analyticsItems = [
    {
      icon: Clock,
      label: "This Week",
      value: analytics.commandsThisWeek,
      color: "text-blue-600",
      bgColor: "bg-blue-50"
    },
    {
      icon: Database,
      label: "Total Commands",
      value: analytics.totalCommands,
      color: "text-green-600",
      bgColor: "bg-green-50"
    },
    {
      icon: Mic,
      label: "Audio Files",
      value: analytics.webmFiles,
      color: "text-purple-600",
      bgColor: "bg-purple-50"
    },
    {
      icon: FileText,
      label: "Text Files",
      value: analytics.txtFiles,
      color: "text-orange-600",
      bgColor: "bg-orange-50"
    },
    {
      icon: Zap,
      label: "Avg Processing",
      value: analytics.avgProcessingTime,
      color: "text-pink-600",
      bgColor: "bg-pink-50"
    }
  ];

  return (
    <Card className="shadow-lg border-0 bg-white/90 backdrop-blur-sm">
      <CardHeader className="pb-4">
        <CardTitle className="flex items-center gap-2 text-gray-800">
          <Headphones className="h-5 w-5 text-blue-600" />
          Voice Analytics
        </CardTitle>
        <CardDescription className="text-gray-600">
          Your voice command usage metrics from S3
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {analyticsItems.map((item, index) => {
            const IconComponent = item.icon;
            return (
              <div key={index} className={`${item.bgColor} rounded-xl p-4 border border-gray-100 hover:shadow-md transition-shadow duration-200`}>
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-lg bg-white shadow-sm`}>
                    <IconComponent className={`h-5 w-5 ${item.color}`} />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-gray-800 mb-1">
                      {item.value}
                    </div>
                    <div className="text-xs text-gray-600 font-medium">
                      {item.label}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        
        <div className="mt-6 pt-4 border-t border-gray-200">
          <div className="text-center text-sm text-gray-500">
            Analytics updated in real-time from S3 storage
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

export default VoiceAnalytics 