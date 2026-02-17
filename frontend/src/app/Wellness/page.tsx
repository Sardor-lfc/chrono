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
import SearchFilterBar, { SortOption, FilterOption } from './components/SearchFilterBar'
import { mockTeamWellness, mockTeamStats } from './mockData'
import { TeamMemberWellness } from './types'
import { RISK_ORDER } from './constants'
import { getSubtextColor } from '@/app/Settings/utils/themeUtils'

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
        case 'score-asc': return a.wellnessScore - b.wellnessScore
        case 'score-desc': return b.wellnessScore - a.wellnessScore
        case 'name': return a.name.localeCompare(b.name)
        case 'risk': return RISK_ORDER[a.riskLevel] - RISK_ORDER[b.riskLevel]
        default: return 0
      }
    })

    return result
  }, [searchQuery, sortBy, filterBy])

  const handleRefresh = () => {
    // TODO: hook up to backend
    console.log('Refreshing wellness data...')
  }

  return (
    <div className="p-3 sm:p-4 md:p-6 min-h-screen" style={{ backgroundColor: themeColors.background }}>
      <div className="max-w-7xl mx-auto">
        <WellnessHeader lastUpdated={lastUpdated} onRefresh={handleRefresh} />
        <WellnessOverviewCards stats={mockTeamStats} />

        <SearchFilterBar
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          filterBy={filterBy}
          onFilterChange={setFilterBy}
          sortBy={sortBy}
          onSortChange={setSortBy}
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
          <div className="lg:col-span-2">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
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
