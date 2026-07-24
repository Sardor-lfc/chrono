import React from 'react'
import { useTheme } from '@/contexts/ThemeContext'
import { getTextColor, getBorderColor } from '@/app/Settings/utils/themeUtils'
import { SkeletonGrid } from '@/components/ui/skeleton'

interface TabStateProps {
  loading: boolean
  error: string | null
  loadingText: string
  errorTitle: string
  children: React.ReactNode
}

// shared loading / error box wrapper for the data-backed portal tabs
export default function TabState({ loading, error, errorTitle, children }: TabStateProps) {
  const { themeColors } = useTheme()

  if (loading) {
    return <SkeletonGrid count={6} columns={3} />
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
