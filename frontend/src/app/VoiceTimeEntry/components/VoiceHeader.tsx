import React from 'react'
import { Mic } from 'lucide-react'
import { useTheme } from '@/contexts/ThemeContext'

const VoiceHeader: React.FC = () => {
  const { themeColors } = useTheme()

  return (
    <div className="flex items-center gap-3">
      <div className="p-2 sm:p-3 rounded-xl shadow-lg" style={{
        background: `linear-gradient(to right, ${themeColors.primary}, ${themeColors.accent})`
      }}>
        <Mic className="h-6 w-6 sm:h-8 sm:w-8 text-white" />
      </div>
      <div>
        <h1 className="text-xl sm:text-2xl md:text-3xl font-bold" style={{ color: themeColors.primary }}>
          Voice Time Entry
        </h1>
        <p className="text-sm sm:text-base mt-0.5 sm:mt-1" style={{ color: themeColors.secondary }}>Speak naturally to log your time</p>
      </div>
    </div>
  )
}

export default VoiceHeader 