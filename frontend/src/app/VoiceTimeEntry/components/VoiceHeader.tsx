import React from 'react'
import { Mic } from 'lucide-react'

const VoiceHeader: React.FC = () => {
  return (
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
  )
}

export default VoiceHeader 