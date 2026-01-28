"use client"

import React, { useState, useMemo } from 'react'
import { useSession } from 'next-auth/react'
import ProtectedRoute from '@/components/auth/ProtectedRoute'
import { useTheme } from '@/contexts/ThemeContext'
import { TranslationProvider } from '@/app/Personalization/i18n/TranslationContext'
import {
  WellnessHeader,
  WellnessOverviewCards,
  WellnessCard,
  WellnessDetailModal,
  RiskFactorsSidebar
} from './components'
import { mockTeamWellness, mockTeamStats } from './mockData'
import { TeamMemberWellness, RiskLevel } from './types'
import { Search, Filter, SortAsc } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { getTextColor, getSubtextColor } from '@/app/Settings/utils/themeUtils'

type SortOption = 'score-asc' | 'score-desc' | 'name' | 'risk'
type FilterOption = 'all' | RiskLevel

function WellnessContent() {
  const { themeColors } = useTheme()
  const [searchQuery, setSearchQuery] = useState('')
  const [sortBy, setSortBy] = useState<SortOption>('score-asc')
  const [filterBy, setFilterBy] = useState<FilterOption>('all')
  const [selectedMember, setSelectedMember] = useState<TeamMemberWellness | null>(null)
  const [lastUpdated] = useState(new Date().toISOString())

  const filteredAndSortedMembers = useMemo(() => {
    let result = [...mockTeamWellness]

    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      result = result.filter(m =>
        m.name.toLowerCase().includes(query) ||
        m.email.toLowerCase().includes(query) ||
        m.department.toLowerCase().includes(query)
      )
    }

    if (filterBy !== 'all') {
      result = result.filter(m => m.riskLevel === filterBy)
    }

    result.sort((a, b) => {
      switch (sortBy) {
        case 'score-asc':
          return a.wellnessScore - b.wellnessScore
        case 'score-desc':
          return b.wellnessScore - a.wellnessScore
        case 'name':
          return a.name.localeCompare(b.name)
        case 'risk':
          // critical first, then high, moderate, low
          const riskOrder = { critical: 0, high: 1, moderate: 2, low: 3 }
          return riskOrder[a.riskLevel] - riskOrder[b.riskLevel]
        default:
          return 0
      }
    })

    return result
  }, [searchQuery, sortBy, filterBy])

  const handleRefresh = () => {
    // TODO: hook up to backend
    console.log('Refreshing wellness data...')
  }

  return (
    <div
      className="p-6 min-h-screen"
      style={{ backgroundColor: themeColors.background }}
    >
      <div className="max-w-7xl mx-auto">
        <WellnessHeader lastUpdated={lastUpdated} onRefresh={handleRefresh} />

        <WellnessOverviewCards stats={mockTeamStats} />

        <div
          className="flex flex-col sm:flex-row gap-3 mb-6 p-4 rounded-xl"
          style={{
            backgroundColor: themeColors.background,
            border: `1px solid ${themeColors.secondary}30`
          }}
        >
          <div className="relative flex-1">
            <Search
              className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4"
              style={{ color: getSubtextColor(themeColors.background) }}
            />
            <Input
              placeholder="Search by name, email, or department..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9"
              style={{
                backgroundColor: 'transparent',
                borderColor: `${themeColors.secondary}30`,
                color: getTextColor(themeColors.background)
              }}
            />
          </div>

          <div className="flex gap-2">
            <div className="relative">
              <Filter
                className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4"
                style={{ color: getSubtextColor(themeColors.background) }}
              />
              <select
                value={filterBy}
                onChange={(e) => setFilterBy(e.target.value as FilterOption)}
                className="pl-9 pr-4 py-2 rounded-md text-sm appearance-none cursor-pointer"
                style={{
                  backgroundColor: 'transparent',
                  borderColor: `${themeColors.secondary}30`,
                  borderWidth: 1,
                  color: getTextColor(themeColors.background)
                }}
              >
                <option value="all">All Risk Levels</option>
                <option value="critical">Critical</option>
                <option value="high">High Risk</option>
                <option value="moderate">Moderate</option>
                <option value="low">Healthy</option>
              </select>
            </div>

            <div className="relative">
              <SortAsc
                className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4"
                style={{ color: getSubtextColor(themeColors.background) }}
              />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="pl-9 pr-4 py-2 rounded-md text-sm appearance-none cursor-pointer"
                style={{
                  backgroundColor: 'transparent',
                  borderColor: `${themeColors.secondary}30`,
                  borderWidth: 1,
                  color: getTextColor(themeColors.background)
                }}
              >
                <option value="score-asc">Score: Low to High</option>
                <option value="score-desc">Score: High to Low</option>
                <option value="risk">Risk Level</option>
                <option value="name">Name</option>
              </select>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredAndSortedMembers.map(member => (
                <WellnessCard
                  key={member.id}
                  member={member}
                  onClick={() => setSelectedMember(member)}
                />
              ))}
            </div>

            {filteredAndSortedMembers.length === 0 && (
              <div
                className="text-center py-12 rounded-xl"
                style={{
                  backgroundColor: themeColors.background,
                  border: `1px solid ${themeColors.secondary}30`
                }}
              >
                <p style={{ color: getSubtextColor(themeColors.background) }}>
                  No team members match your search criteria
                </p>
              </div>
            )}
          </div>

          <div>
            <RiskFactorsSidebar stats={mockTeamStats} />
          </div>
        </div>

        <WellnessDetailModal
          member={selectedMember}
          open={!!selectedMember}
          onClose={() => setSelectedMember(null)}
        />
      </div>
    </div>
  )
}

export default function WellnessPage() {
  const { data: session } = useSession()

  return (
    <ProtectedRoute>
      <TranslationProvider userEmail={session?.user?.email || undefined}>
        <WellnessContent />
      </TranslationProvider>
    </ProtectedRoute>
  )
}
