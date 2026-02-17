'use client'

import React from 'react'
import { Archive } from 'lucide-react'
import { useTheme } from '@/contexts/ThemeContext'

export type ViewMode = 'unread' | 'archive'

interface FilterTabsProps {
  viewMode: ViewMode
  unreadCount: number
  archiveCount: number
  onViewModeChange: (mode: ViewMode) => void
}

// tab buttons to switch between unread and archived notifications
const FilterTabs: React.FC<FilterTabsProps> = ({
  viewMode,
  unreadCount,
  archiveCount,
  onViewModeChange
}) => {
  const { themeColors } = useTheme()

  // styles for active vs inactive tab
  const getTabStyles = (isActive: boolean): React.CSSProperties => {
    if (isActive) {
      return {
        backgroundColor: themeColors.primary,
        color: '#FFFFFF'
      }
    }
    return {
      backgroundColor: themeColors.background,
      color: themeColors.secondary
    }
  }

  return (
    <div
      className="border-b px-3 sm:px-4 py-2"
      style={{ backgroundColor: `${themeColors.secondary}10` }}
    >
      <div className="flex gap-2">
        <button
          onClick={() => onViewModeChange('unread')}
          className="px-3 py-1 text-xs rounded-full transition-all hover:opacity-80"
          style={getTabStyles(viewMode === 'unread')}
        >
          Unread ({unreadCount})
        </button>
        <button
          onClick={() => onViewModeChange('archive')}
          className="px-3 py-1 text-xs rounded-full transition-all flex items-center gap-1 hover:opacity-80"
          style={getTabStyles(viewMode === 'archive')}
        >
          <Archive className="h-3 w-3" />
          Archive ({archiveCount})
        </button>
      </div>
    </div>
  )
}

export default FilterTabs
