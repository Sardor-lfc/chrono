"use client"

import React from 'react'
import { useTheme } from '@/contexts/ThemeContext'
import { getSubtextColor, getBorderColor } from '@/app/Settings/utils/themeUtils'

interface ClientFiltersProps {
  totalClients: number
  filteredCount: number
  currentTab: 'active' | 'archived'
}

export default function ClientFilters({
  totalClients,
  filteredCount,
  currentTab
}: ClientFiltersProps) {
  const { themeColors } = useTheme()

  return (
    <div
      className="flex items-center justify-end p-3 sm:p-4 rounded-lg shadow-sm"
      style={{
        backgroundColor: themeColors.background,
        border: `1px solid ${getBorderColor(themeColors.accent, '30')}`
      }}
    >
      <div className="text-xs sm:text-sm" style={{ color: getSubtextColor(themeColors.background) }}>
        Showing {filteredCount} of {totalClients} {currentTab} clients
      </div>
    </div>
  )
} 