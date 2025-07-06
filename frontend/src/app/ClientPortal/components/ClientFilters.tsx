"use client"

import React from 'react'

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
  return (
    <div className="flex items-center justify-end bg-white p-4 rounded-lg shadow-sm">
      {/* Results Count */}
      <div className="text-sm text-gray-500">
        Showing {filteredCount} of {totalClients} {currentTab} clients
      </div>
    </div>
  )
} 