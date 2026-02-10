import React from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Headphones, Clock, FileText, Mic, Database, Zap } from 'lucide-react'
import { useVoiceAnalytics } from '../hooks/useVoiceAnalytics'
import { useTheme } from '@/contexts/ThemeContext'

const VoiceAnalytics: React.FC = () => {
  const { analytics, loading, error } = useVoiceAnalytics();
  const { themeColors } = useTheme();

  if (loading) {
    return (
      <Card className="shadow-lg border-2" style={{
        backgroundColor: themeColors.background,
        borderColor: themeColors.primary
      }}>
        <CardHeader className="pb-4">
          <CardTitle className="flex items-center gap-2" style={{ color: themeColors.primary }}>
            <Headphones className="h-5 w-5" style={{ color: themeColors.accent }} />
            Voice Analytics
          </CardTitle>
          <CardDescription style={{ color: themeColors.secondary }}>
            Loading your voice command analytics...
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-center p-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 mr-3" style={{ borderColor: themeColors.primary }}></div>
            <span style={{ color: themeColors.secondary }}>Loading analytics...</span>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (error) {
    return (
      <Card className="shadow-lg border-2" style={{
        backgroundColor: themeColors.background,
        borderColor: themeColors.accent
      }}>
        <CardHeader className="pb-4">
          <CardTitle className="flex items-center gap-2" style={{ color: themeColors.primary }}>
            <Headphones className="h-5 w-5" style={{ color: themeColors.accent }} />
            Voice Analytics
          </CardTitle>
          <CardDescription style={{ color: themeColors.accent }}>
            Failed to load analytics data
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="text-center p-4">
            <p style={{ color: themeColors.accent }}>Error: {error}</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  const analyticsItems = [
    {
      icon: Clock,
      label: "This Week",
      value: analytics.commandsThisWeek
    },
    {
      icon: Database,
      label: "Total Commands",
      value: analytics.totalCommands
    },
    {
      icon: Mic,
      label: "Audio Files",
      value: analytics.webmFiles
    },
    {
      icon: FileText,
      label: "Text Files",
      value: analytics.txtFiles
    },
    {
      icon: Zap,
      label: "Avg Processing",
      value: analytics.avgProcessingTime
    }
  ];

  return (
    <Card className="shadow-lg border-2" style={{
      backgroundColor: themeColors.background,
      borderColor: themeColors.primary
    }}>
      <CardHeader className="pb-4">
        <CardTitle className="flex items-center gap-2" style={{ color: themeColors.primary }}>
          <Headphones className="h-5 w-5" style={{ color: themeColors.accent }} />
          Voice Analytics
        </CardTitle>
        <CardDescription style={{ color: themeColors.secondary }}>
          Your voice command usage metrics from S3
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 sm:gap-4">
          {analyticsItems.map((item, index) => {
            const IconComponent = item.icon;
            return (
              <div key={index} className="rounded-xl p-3 sm:p-4 border-2 hover:shadow-md transition-shadow duration-200" style={{
                backgroundColor: `${themeColors.primary}08`,
                borderColor: `${themeColors.primary}30`
              }}>
                <div className="flex items-center gap-2 sm:gap-3">
                  <div className="p-1.5 sm:p-2 rounded-lg shadow-sm" style={{ backgroundColor: themeColors.background }}>
                    <IconComponent className="h-4 w-4 sm:h-5 sm:w-5" style={{ color: themeColors.accent }} />
                  </div>
                  <div>
                    <div className="text-lg sm:text-xl md:text-2xl font-bold mb-0.5 sm:mb-1" style={{ color: themeColors.primary }}>
                      {item.value}
                    </div>
                    <div className="text-[10px] sm:text-xs font-medium" style={{ color: themeColors.secondary }}>
                      {item.label}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-6 pt-4 border-t" style={{ borderColor: `${themeColors.secondary}30` }}>
          <div className="text-center text-sm" style={{ color: themeColors.secondary }}>
            Analytics updated in real-time from S3 storage
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

export default VoiceAnalytics 