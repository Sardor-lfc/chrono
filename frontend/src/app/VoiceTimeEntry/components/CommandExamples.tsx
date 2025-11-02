import React from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { MessageSquare } from 'lucide-react'
import { COMMAND_EXAMPLES } from '../constants'

const CommandExamples: React.FC = () => {

  return (
    <Card className="shadow-lg border-0 bg-white/90 backdrop-blur-sm">
      <CardHeader className="pb-4">
        <CardTitle className="flex items-center gap-2 text-gray-800">
          <MessageSquare className="h-5 w-5 text-blue-600" />
          Command Examples
        </CardTitle>
        <CardDescription className="text-gray-600">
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
                className={`${example.color} rounded-lg p-4 border transition-all duration-200 hover:shadow-md`}
              >
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-white rounded-lg shadow-sm">
                    <IconComponent className="h-4 w-4" />
                  </div>
                  <div className="flex-1">
                    <div className="font-medium text-sm mb-1">
                      "{example.command}"
                    </div>
                    <div className="text-xs opacity-75">
                      {example.description}
                    </div>
                  </div>
                  <Badge variant="secondary" className="text-xs">
                    Example
                  </Badge>
                </div>
              </div>
            );
          })}
        </div>
        
        <div className="mt-6 pt-4 border-t border-gray-200 text-center">
          <p className="text-sm text-gray-500">
            💡 Speak naturally - the AI will understand your intent
          </p>
        </div>
      </CardContent>
    </Card>
  )
}

export default CommandExamples 