import React from 'react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Mic, Languages, Settings } from 'lucide-react'

interface VoiceSettings {
  language: string
  sensitivity: number
  autoSubmit: boolean
  confidenceThreshold: number
}

interface VoiceHeaderProps {
  voiceSettings: VoiceSettings
}

const VoiceHeader: React.FC<VoiceHeaderProps> = ({ voiceSettings }) => {
  return (
    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
      <div className="flex items-center gap-3">
        <div className="p-3 bg-gradient-to-r from-purple-500 to-pink-600 rounded-xl shadow-lg">
          <Mic className="h-8 w-8 text-white" />
        </div>
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent">
            Voice Time Entry
          </h1>
          <p className="text-gray-600 mt-1">Speak naturally to log your time</p>
        </div>
      </div>
      
      <div className="flex items-center gap-3">
        <Badge variant="outline" className="flex items-center gap-1">
          <Languages className="h-3 w-3" />
          {voiceSettings.language}
        </Badge>
        <Badge variant="outline" className="flex items-center gap-1">
          Sensitivity: {voiceSettings.sensitivity}%
        </Badge>
        <Button variant="outline" size="sm">
          <Settings className="h-4 w-4 mr-2" />
          Settings
        </Button>
      </div>
    </div>
  )
}

export default VoiceHeader 