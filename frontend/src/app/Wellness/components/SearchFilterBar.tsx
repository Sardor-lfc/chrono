"use client"

import React from 'react'
import { Search, Filter, SortAsc } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { useTheme } from '@/contexts/ThemeContext'
import { getTextColor, getSubtextColor } from '@/app/Settings/utils/themeUtils'

export type SortOption = 'score-asc' | 'score-desc' | 'name' | 'risk'
export type FilterOption = 'all' | 'critical' | 'high' | 'moderate' | 'low'

interface SearchFilterBarProps {
  searchQuery: string
  onSearchChange: (value: string) => void
  filterBy: FilterOption
  onFilterChange: (value: FilterOption) => void
  sortBy: SortOption
  onSortChange: (value: SortOption) => void
}

export default function SearchFilterBar({
  searchQuery, onSearchChange,
  filterBy, onFilterChange,
  sortBy, onSortChange,
}: SearchFilterBarProps) {
  const { themeColors } = useTheme()
  const subtext = getSubtextColor(themeColors.background)
  const text = getTextColor(themeColors.background)
  const border = `${themeColors.secondary}30`

  const selectStyle = {
    backgroundColor: 'transparent',
    borderColor: border,
    borderWidth: 1,
    color: text,
  }

  return (
    <div
      className="flex flex-col sm:flex-row gap-3 mb-4 sm:mb-6 p-3 sm:p-4 rounded-xl"
      style={{ backgroundColor: themeColors.background, border: `1px solid ${border}` }}
    >
      <div className="relative flex-1">
        <Search
          className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4"
          style={{ color: subtext }}
        />
        <Input
          placeholder="Search by name, email, or department..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          className="pl-9"
          style={{ backgroundColor: 'transparent', borderColor: border, color: text }}
        />
      </div>

      <div className="flex gap-2">
        <div className="relative flex-1 sm:flex-none">
          <Filter
            className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4"
            style={{ color: subtext }}
          />
          <select
            value={filterBy}
            onChange={(e) => onFilterChange(e.target.value as FilterOption)}
            className="w-full pl-9 pr-4 py-2 rounded-md text-sm appearance-none cursor-pointer"
            style={selectStyle}
          >
            <option value="all">All Risk Levels</option>
            <option value="critical">Critical</option>
            <option value="high">High Risk</option>
            <option value="moderate">Moderate</option>
            <option value="low">Healthy</option>
          </select>
        </div>

        <div className="relative flex-1 sm:flex-none">
          <SortAsc
            className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4"
            style={{ color: subtext }}
          />
          <select
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value as SortOption)}
            className="w-full pl-9 pr-4 py-2 rounded-md text-sm appearance-none cursor-pointer"
            style={selectStyle}
          >
            <option value="score-asc">Score: Low to High</option>
            <option value="score-desc">Score: High to Low</option>
            <option value="risk">Risk Level</option>
            <option value="name">Name</option>
          </select>
        </div>
      </div>
    </div>
  )
}
