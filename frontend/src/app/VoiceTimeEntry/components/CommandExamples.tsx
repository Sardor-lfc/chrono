import React from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { MessageSquare } from 'lucide-react'
import { COMMAND_EXAMPLES } from '../constants'
import { useTheme } from '@/contexts/ThemeContext'

const CommandExamples: React.FC = () => {
  const { themeColors } = useTheme()

  return (
    <Card className="shadow-lg border-2" style={{
      backgroundColor: themeColors.background,
      borderColor: themeColors.primary
    }}>
      <CardHeader className="pb-4">
        <CardTitle className="flex items-center gap-2" style={{ color: themeColors.primary }}>
          <MessageSquare className="h-5 w-5" style={{ color: themeColors.accent }} />
          Command Examples
        </CardTitle>
        <CardDescription style={{ color: themeColors.secondary }}>
          Here are example voice commands you can use
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {COMMAND_EXAMPLES.map((example, index) => {
            const IconComponent = example.icon;
            return (
              <div
                key={index}
                className="rounded-lg p-3 sm:p-4 border-2 transition-all duration-200 hover:shadow-md"
                style={{
                  backgroundColor: `${themeColors.primary}08`,
                  borderColor: `${themeColors.primary}30`
                }}
              >
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-lg shadow-sm" style={{ backgroundColor: themeColors.background }}>
                    <IconComponent className="h-4 w-4" style={{ color: themeColors.accent }} />
                  </div>
                  <div className="flex-1">
                    <div className="font-medium text-xs sm:text-sm mb-1" style={{ color: themeColors.primary }}>
                      "{example.command}"
                    </div>
                    <div className="text-[10px] sm:text-xs" style={{ color: themeColors.secondary }}>
                      {example.description}
                    </div>
                  </div>
                  <Badge variant="secondary" className="text-xs" style={{
                    backgroundColor: `${themeColors.accent}20`,
                    color: themeColors.accent
                  }}>
                    Example
                  </Badge>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-6 pt-4 border-t text-center" style={{ borderColor: `${themeColors.secondary}30` }}>
          <p className="text-sm" style={{ color: themeColors.secondary }}>
            💡 Speak naturally - the AI will understand your intent
          </p>
        </div>
      </CardContent>
    </Card>
  )
}

export default CommandExamples 