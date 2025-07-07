import React from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Brain, CheckCircle } from 'lucide-react'

const VoiceTips: React.FC = () => {
  const commandExamples = [
    {
      text: "Log 3 hours on Project Alpha for development",
      bgColor: "bg-green-50",
      borderColor: "border-green-200",
      textColor: "text-green-800"
    },
    {
      text: "Add 45 minutes to client meeting today",
      bgColor: "bg-blue-50",
      borderColor: "border-blue-200",
      textColor: "text-blue-800"
    },
    {
      text: "Track 2.5 hours for code review yesterday",
      bgColor: "bg-purple-50",
      borderColor: "border-purple-200",
      textColor: "text-purple-800"
    }
  ]

  const tips = [
    "Speak clearly and at a normal pace",
    "Use specific project names and time durations",
    "Include context like \"for development\" or \"client meeting\"",
    "Minimize background noise for better accuracy"
  ]

  return (
    <Card className="shadow-xl border-0 bg-white/80 backdrop-blur-sm">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Brain className="h-5 w-5 text-green-600" />
          Voice Command Tips
        </CardTitle>
        <CardDescription>
          Best practices for accurate voice time entry
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <h4 className="font-semibold text-gray-900">Command Examples:</h4>
            <div className="space-y-2 text-sm">
              {commandExamples.map((example, index) => (
                <div key={index} className={`p-3 rounded-lg border ${example.bgColor} ${example.borderColor}`}>
                  <p className={`font-medium ${example.textColor}`}>"{example.text}"</p>
                </div>
              ))}
            </div>
          </div>
          
          <div className="space-y-4">
            <h4 className="font-semibold text-gray-900">Tips for Better Recognition:</h4>
            <div className="space-y-3 text-sm text-gray-600">
              {tips.map((tip, index) => (
                <div key={index} className="flex items-start gap-2">
                  <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>{tip}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

export default VoiceTips 