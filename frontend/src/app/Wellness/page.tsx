"use client"

import React, { useMemo, useState } from 'react'
import { useSession } from 'next-auth/react'
import { Users } from 'lucide-react'
import ProtectedRoute from '@/components/auth/ProtectedRoute'
import { useTheme } from '@/contexts/ThemeContext'
import { TranslationProvider } from '@/app/Personalization/i18n/TranslationContext'
import {
  WellnessHeader,
  WellnessOverviewCards,
  WellnessCard,
  WellnessDetailModal,
  RiskFactorsSidebar,
  LogHoursDialog
} from './components'
import SearchFilterBar, { SortOption, FilterOption } from './components/SearchFilterBar'
import { MemberWellness } from './types'
import { RISK_ORDER } from './constants'
import { getSubtextColor } from '@/app/Settings/utils/themeUtils'
import { PageLayout, PageLoading, PageError, PageEmpty } from '@/components/layout'
import { useWellnessBoard } from './hooks/useWellnessBoard'

function WellnessContent() {
  const { themeColors } = useTheme()
  const { board, isLoading, isRefreshing, error, refresh } = useWellnessBoard()

  const [searchQuery, setSearchQuery] = useState('')
  const [sortBy, setSortBy] = useState<SortOption>('score-asc')
  const [filterBy, setFilterBy] = useState<FilterOption>('all')
  const [selectedMember, setSelectedMember] = useState<MemberWellness | null>(null)
  const [loggingFor, setLoggingFor] = useState<MemberWellness | null>(null)

  const members = board?.members ?? []

  const visibleMembers = useMemo(() => {
    let result = [...members]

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
  }, [members, searchQuery, sortBy, filterBy])

  if (isLoading) {
    return (
      <PageLayout>
        <PageLoading text="Working out this week's scores..." />
      </PageLayout>
    )
  }

  if (error || !board) {
    return (
      <PageLayout>
        <PageError
          title="Could not load wellness data"
          message="The scores are built from tracked hours. Check the connection and try again."
          onRetry={refresh}
        />
      </PageLayout>
    )
  }

  return (
    <PageLayout>
      <WellnessHeader
        generatedAt={board.generatedAt}
        refreshing={isRefreshing}
        onRefresh={refresh}
      />
      <WellnessOverviewCards stats={board.stats} />

      <SearchFilterBar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        filterBy={filterBy}
        onFilterChange={setFilterBy}
        sortBy={sortBy}
        onSortChange={setSortBy}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        <div className="lg:col-span-2">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
            {visibleMembers.map(member => (
              <WellnessCard
                key={member.id}
                member={member}
                onClick={() => setSelectedMember(member)}
                onLogHours={member.self ? undefined : () => setLoggingFor(member)}
              />
            ))}
          </div>

          {visibleMembers.length === 0 && members.length > 0 && (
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

          {members.length === 0 && (
            <PageEmpty
              icon={Users}
              title="No one to score yet"
              description="Add teammates on the Team Dashboard, then log their hours here to get a wellness score."
            />
          )}
        </div>

        <div>
          <RiskFactorsSidebar stats={board.stats} members={members} />
        </div>
      </div>

      <WellnessDetailModal
        member={selectedMember}
        open={!!selectedMember}
        onClose={() => setSelectedMember(null)}
        onLogHours={() => {
          if (selectedMember && !selectedMember.self) setLoggingFor(selectedMember)
          setSelectedMember(null)
        }}
      />

      <LogHoursDialog
        memberId={loggingFor?.id ?? null}
        memberName={loggingFor?.name ?? ''}
        open={!!loggingFor}
        onClose={() => setLoggingFor(null)}
        onSaved={refresh}
      />
    </PageLayout>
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
