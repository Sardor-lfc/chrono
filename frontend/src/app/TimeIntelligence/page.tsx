"use client"

import { useState, useCallback } from 'react'
import { useSession } from 'next-auth/react'
import useSWR, { mutate } from 'swr'
import ProtectedRoute from '@/components/auth/ProtectedRoute'
import { TranslationProvider, useTranslation } from '@/app/Personalization/i18n/TranslationContext'
import { useTheme } from '@/contexts/ThemeContext'
import { Sparkles, TrendingUp, Zap, BarChart3 } from 'lucide-react'
import {
  fetchTodaySuggestions, fetchWeeklyPatterns, fetchSuggestionStats,
  acceptSuggestion, dismissSuggestion,
  TimeSuggestion, TodaySuggestionsResponse, PatternsResponse, SuggestionStats
} from '@/lib/api/timeSuggestionsApi'
import { toast } from 'sonner'
import { PageLayout, PageHeader } from '@/components/layout'
import { SuggestionCard } from './components/SuggestionCard'
import { WeeklyHeatmap } from './components/WeeklyHeatmap'
import { DayPatterns } from './components/DayPatterns'
import { EmptyState } from './components/EmptyState'
import { StatsTab } from './components/StatsTab'

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080'

function TimeIntelligenceContent() {
  const { themeColors } = useTheme()
  const { t } = useTranslation()
  const [tab, setTab] = useState<'suggestions' | 'patterns' | 'stats'>('suggestions')
  const [accepting, setAccepting] = useState<string | null>(null)

  const { data: suggestionsData, isLoading: loadingSuggestions } = useSWR<TodaySuggestionsResponse>(
    `${API_BASE}/api/time-suggestions/today`,
    () => fetchTodaySuggestions(),
    { revalidateOnFocus: false }
  )

  const { data: patternsData, isLoading: loadingPatterns } = useSWR<PatternsResponse>(
    `${API_BASE}/api/time-suggestions/patterns`,
    () => fetchWeeklyPatterns(),
    { revalidateOnFocus: false }
  )

  const { data: statsData, isLoading: loadingStats } = useSWR<SuggestionStats>(
    `${API_BASE}/api/time-suggestions/stats`,
    () => fetchSuggestionStats(),
    { revalidateOnFocus: false }
  )

  const handleAccept = useCallback(async (suggestion: TimeSuggestion) => {
    setAccepting(suggestion.patternKey)
    try {
      await acceptSuggestion(suggestion)
      toast.success(`Added "${suggestion.category}" to today's activities`)
      mutate(`${API_BASE}/api/time-suggestions/today`)
      mutate(`${API_BASE}/api/activities`)
    } catch (err) {
      toast.error('Failed to create activity')
    } finally {
      setAccepting(null)
    }
  }, [])

  const handleDismiss = useCallback(async (patternKey: string) => {
    const key = `${API_BASE}/api/time-suggestions/today`
    // drop the card right away, revalidate handles the rollback if it fails
    mutate(
      key,
      (current: TodaySuggestionsResponse | undefined) =>
        current
          ? { ...current, suggestions: current.suggestions.filter(s => s.patternKey !== patternKey) }
          : current,
      { revalidate: false }
    )
    try {
      await dismissSuggestion(patternKey)
      toast.success('Suggestion dismissed for today')
    } catch (err) {
      toast.error('Failed to dismiss suggestion')
      mutate(key) // pull the real list back
    }
  }, [])

  const isLoading = loadingSuggestions || loadingPatterns || loadingStats
  const suggestions = suggestionsData?.suggestions || []
  const hasData = (statsData?.totalEntries || 0) > 0

  const tabs = [
    { key: 'suggestions' as const, label: t.timeIntelligence?.tabs?.suggestions || 'Suggestions', icon: Sparkles, count: suggestions.length },
    { key: 'patterns' as const, label: t.timeIntelligence?.tabs?.patterns || 'Patterns', icon: BarChart3 },
    { key: 'stats' as const, label: t.timeIntelligence?.tabs?.stats || 'Insights', icon: TrendingUp },
  ]

  const subtitleText = suggestionsData?.dayOfWeek
    ? `${suggestionsData.dayOfWeek} — ${suggestions.length > 0
        ? `${suggestions.length} suggestion${suggestions.length > 1 ? 's' : ''} based on your patterns`
        : (t.timeIntelligence?.subtitle || 'Auto-detected patterns from your tracked time')}`
    : (t.timeIntelligence?.subtitle || 'Auto-detected patterns from your tracked time')

  return (
    <PageLayout maxWidth="5xl">
      <PageHeader
        title={t.timeIntelligence?.title || 'Time Intelligence'}
        subtitle={subtitleText}
        icon={Zap}
      />

      <div className="flex gap-1 mb-5 p-1 rounded-xl" style={{ backgroundColor: themeColors.border + '30' }}>
        {tabs.map(item => (
          <button
            key={item.key}
            onClick={() => setTab(item.key)}
            className="flex items-center gap-1.5 px-3 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all flex-1 justify-center"
            style={tab === item.key
              ? { backgroundColor: themeColors.cardBg, color: themeColors.primary, boxShadow: '0 1px 3px rgba(0,0,0,0.08)' }
              : { color: themeColors.secondary }
            }
          >
            <item.icon className="w-3.5 h-3.5" />
            {item.label}
            {item.count !== undefined && item.count > 0 && (
              <span
                className="text-[10px] px-1.5 py-0.5 rounded-full font-medium"
                style={{ backgroundColor: themeColors.primary + '20', color: themeColors.primary }}
              >
                {item.count}
              </span>
            )}
          </button>
        ))}
      </div>

      {isLoading ? (
        <div className="space-y-3">
          {[1, 2, 3].map(i => (
            <div
              key={i}
              className="rounded-xl p-5 animate-pulse"
              style={{ backgroundColor: themeColors.cardBg, border: `1px solid ${themeColors.border}` }}
            >
              <div className="flex gap-3">
                <div className="w-2 h-2 rounded-full mt-2" style={{ backgroundColor: themeColors.border }} />
                <div className="flex-1 space-y-2">
                  <div className="h-4 rounded w-1/3" style={{ backgroundColor: themeColors.border }} />
                  <div className="h-3 rounded w-2/3" style={{ backgroundColor: themeColors.border + '60' }} />
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : !hasData ? (
        <EmptyState themeColors={themeColors} />
      ) : (
        <>
          {tab === 'suggestions' && (
            <div className="space-y-3">
              {suggestions.length > 0 ? (
                suggestions.map(s => (
                  <SuggestionCard
                    key={s.patternKey}
                    suggestion={s}
                    onAccept={handleAccept}
                    onDismiss={handleDismiss}
                    themeColors={themeColors}
                    accepting={accepting}
                  />
                ))
              ) : (
                <div
                  className="rounded-xl p-8 text-center"
                  style={{ backgroundColor: themeColors.cardBg, border: `1px solid ${themeColors.border}` }}
                >
                  <Sparkles className="w-10 h-10 mx-auto mb-3 opacity-20" style={{ color: themeColors.secondary }} />
                  <p className="text-sm font-medium" style={{ color: themeColors.primary }}>All caught up</p>
                  <p className="text-xs mt-1" style={{ color: themeColors.secondary }}>
                    No suggestions for today — you've handled them all or no patterns match this day
                  </p>
                </div>
              )}
            </div>
          )}

          {tab === 'patterns' && (
            <div className="space-y-4">
              <div className="rounded-xl p-4 sm:p-5" style={{ backgroundColor: themeColors.cardBg, border: `1px solid ${themeColors.border}` }}>
                <h3 className="text-sm font-semibold mb-3" style={{ color: themeColors.primary }}>Weekly Activity Heatmap</h3>
                <WeeklyHeatmap patterns={patternsData} themeColors={themeColors} />
              </div>

              <div className="rounded-xl p-4 sm:p-5" style={{ backgroundColor: themeColors.cardBg, border: `1px solid ${themeColors.border}` }}>
                <h3 className="text-sm font-semibold mb-3" style={{ color: themeColors.primary }}>Recurring Patterns by Day</h3>
                <DayPatterns patterns={patternsData} themeColors={themeColors} />
              </div>
            </div>
          )}

          {tab === 'stats' && statsData && (
            <StatsTab stats={statsData} themeColors={themeColors} />
          )}
        </>
      )}
    </PageLayout>
  )
}

export default function TimeIntelligencePage() {
  const { data: session } = useSession()

  return (
    <ProtectedRoute>
      <TranslationProvider userEmail={session?.user?.email || undefined}>
        <TimeIntelligenceContent />
      </TranslationProvider>
    </ProtectedRoute>
  )
}
