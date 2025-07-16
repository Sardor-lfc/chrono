import React from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { MessageSquare, Clock, User, FileText, Coffee, Car, Phone, Laptop, BookOpen, Settings } from 'lucide-react'

const CommandExamples: React.FC = () => {
  const commandExamples = [
    {
      icon: Clock,
      command: "Log 2 hours for frontend development",
      description: "Track development time",
      color: "bg-blue-50 text-blue-700 border-blue-200"
    },
    {
      icon: User,
      command: "Start timer for client meeting with John",
      description: "Begin meeting timer",
      color: "bg-green-50 text-green-700 border-green-200"
    },
    {
      icon: FileText,
      command: "Add 45 minutes to documentation task",
      description: "Add documentation time",
      color: "bg-purple-50 text-purple-700 border-purple-200"
    },
    {
      icon: Coffee,
      command: "Track break time for 15 minutes",
      description: "Log break duration",
      color: "bg-orange-50 text-orange-700 border-orange-200"
    },
    {
      icon: Laptop,
      command: "Log 3 hours for code review and testing",
      description: "Track review activities",
      color: "bg-indigo-50 text-indigo-700 border-indigo-200"
    },
    {
      icon: Car,
      command: "Add travel time 30 minutes to project",
      description: "Log travel expenses",
      color: "bg-red-50 text-red-700 border-red-200"
    },
    {
      icon: Phone,
      command: "Start timer for phone call with support",
      description: "Track call duration",
      color: "bg-pink-50 text-pink-700 border-pink-200"
    },
    {
      icon: Settings,
      command: "Log 1.5 hours for system configuration",
      description: "Track setup time",
      color: "bg-gray-50 text-gray-700 border-gray-200"
    },
    {
      icon: BookOpen,
      command: "Add 1 hour for research and planning",
      description: "Log research activities",
      color: "bg-teal-50 text-teal-700 border-teal-200"
    },
    {
      icon: FileText,
      command: "Track 2.5 hours for report writing",
      description: "Log writing time",
      color: "bg-yellow-50 text-yellow-700 border-yellow-200"
    }
  ];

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
          {commandExamples.map((example, index) => {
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