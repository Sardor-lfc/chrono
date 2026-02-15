import React from 'react'
import { Button } from '@/components/ui/button'
import { Settings, Download, Upload, Save } from 'lucide-react'
import type { ThemeColors } from '@/contexts/ThemeContext'

interface PersonalizationHeaderProps {
  themeColors?: ThemeColors
}

const PersonalizationHeader: React.FC<PersonalizationHeaderProps> = ({ themeColors }) => {
  return (
    <div
      className="border-b"
      style={{
        backgroundColor: themeColors?.cardBg,
        borderColor: themeColors?.border,
      }}
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div
              className="h-10 w-10 rounded-lg flex items-center justify-center"
              style={{ backgroundColor: themeColors?.primary || '#3b82f6' }}
            >
              <Settings className="h-5 w-5 text-white" />
            </div>
            <div>
              <h1
                className="text-lg font-semibold"
                style={{ color: themeColors?.primary }}
              >
                Personalization
              </h1>
              <p className="text-xs text-gray-500">Customize your workspace</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" className="h-9 text-sm gap-1.5 hidden sm:flex">
              <Download className="h-3.5 w-3.5" />
              Export
            </Button>
            <Button variant="outline" size="sm" className="h-9 text-sm gap-1.5 hidden sm:flex">
              <Upload className="h-3.5 w-3.5" />
              Import
            </Button>
            <Button
              size="sm"
              className="h-9 text-sm gap-1.5"
              style={{ backgroundColor: themeColors?.primary, color: 'white' }}
            >
              <Save className="h-3.5 w-3.5" />
              Save
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default PersonalizationHeader
