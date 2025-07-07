import React from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Zap, Mic } from 'lucide-react'

interface QuickCommandsProps {
  quickCommands: string[]
  onCommandClick: (command: string) => void
}

const QuickCommands: React.FC<QuickCommandsProps> = ({ quickCommands, onCommandClick }) => {
  return (
    <Card className="shadow-xl border-0 bg-white/80 backdrop-blur-sm">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Zap className="h-5 w-5 text-yellow-600" />
          Quick Commands
        </CardTitle>
        <CardDescription>
          Tap to use these common voice commands
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        {quickCommands.map((command, index) => (
          <Button
            key={index}
            variant="outline"
            className="w-full justify-start text-left h-auto p-4 hover:bg-purple-50 hover:border-purple-300"
            onClick={() => onCommandClick(command)}
          >
            <div className="flex items-center gap-3">
              <div className="p-1 bg-purple-100 rounded">
                <Mic className="h-3 w-3 text-purple-600" />
              </div>
              <span className="text-sm">{command}</span>
            </div>
          </Button>
        ))}
      </CardContent>
    </Card>
  )
}

export default QuickCommands 