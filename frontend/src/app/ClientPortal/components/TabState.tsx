import React from 'react'
import { useTheme } from '@/contexts/ThemeContext'
import { getTextColor, getSubtextColor, getBorderColor } from '@/app/Settings/utils/themeUtils'

interface TabStateProps {
  loading: boolean
  error: string | null
  loadingText: string
  errorTitle: string
  children: React.ReactNode
}

// shared loading spinner / error box wrapper for the data-backed portal tabs
export default function TabState({ loading, error, loadingText, errorTitle, children }: TabStateProps) {
  const { themeColors } = useTheme()

  if (loading) {
    return (
      <div className="flex items-center justify-center py-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2" style={{ borderColor: themeColors.primary }}></div>
        <span className="ml-2" style={{ color: getSubtextColor(themeColors.background) }}>{loadingText}</span>
      </div>
    )
  }

  if (error) {
    return (
      <div
        className="rounded-lg p-4"
        style={{
          backgroundColor: getBorderColor(themeColors.accent, '10'),
          border: `1px solid ${getBorderColor(themeColors.accent, '30')}`
        }}
      >
        <h3 className="text-lg font-medium mb-2" style={{ color: themeColors.accent }}>{errorTitle}</h3>
        <p style={{ color: getTextColor(themeColors.background) }}>{error}</p>
      </div>
    )
  }

  return <>{children}</>
}
