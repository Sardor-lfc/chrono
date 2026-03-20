"use client"

import React, { useState, useCallback } from 'react'
import { useSession } from 'next-auth/react'
import useSWR, { mutate } from 'swr'
import ProtectedRoute from '@/components/auth/ProtectedRoute'
import { TranslationProvider, useTranslation } from '@/app/Personalization/i18n/TranslationContext'
import { useTheme } from '@/contexts/ThemeContext'
import {
  Sparkles, Clock, Check, X, TrendingUp, Calendar, Zap,
  BarChart3, ChevronRight, RefreshCw, Brain
} from 'lucide-react'
import {
  fetchTodaySuggestions, fetchWeeklyPatterns, fetchSuggestionStats,
  acceptSuggestion, dismissSuggestion,
  TimeSuggestion, TodaySuggestionsResponse, PatternsResponse, SuggestionStats
} from '@/lib/api/timeSuggestionsApi'
import { toast } from 'sonner'

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080'

function getConfidenceColor(confidence: number, themeColors?: any) {
  if (confidence >= 0.75) return { bg: themeColors?.accent || '#10b981', text: themeColors?.primary || '#065f46', label: 'Strong' }
  if (confidence >= 0.5) return { bg: '#f59e0b', text: '#92400e', label: 'Moderate' }
  return { bg: themeColors?.secondary || '#6b7280', text: themeColors?.primary || '#374151', label: 'Emerging' }
}

function formatTimeRange(start: string, end: string) {
  const fmt = (t: string) => {
    const [h, m] = t.split(':').map(Number)
    const ampm = h >= 12 ? 'PM' : 'AM'
    const hour = h % 12 || 12
    return `${hour}:${m.toString().padStart(2, '0')} ${ampm}`
  }
  return `${fmt(start)} - ${fmt(end)}`
}

function SuggestionCard({ suggestion, onAccept, onDismiss, themeColors, accepting }: {
  suggestion: TimeSuggestion
  onAccept: (s: TimeSuggestion) => void
  onDismiss: (key: string) => void
  themeColors: any
  accepting: string | null
}) {
  const conf = getConfidenceColor(suggestion.confidence)
  const isAccepting = accepting === suggestion.patternKey

  return (
    <div
      className="rounded-xl p-4 sm:p-5 transition-all duration-200 hover:shadow-md"
      style={{
        backgroundColor: themeColors.cardBg,
        border: `1px solid ${themeColors.border}`
      }}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-2">
            <div
              className="w-2 h-2 rounded-full shrink-0"
              style={{ backgroundColor: conf.bg }}
            />
            <h3 className="font-semibold text-sm sm:text-base truncate" style={{ color: themeColors.primary }}>
              {suggestion.category}
            </h3>
            <span
              className="text-[10px] font-medium px-1.5 py-0.5 rounded-full shrink-0"
              style={{ backgroundColor: conf.bg + '20', color: conf.bg }}
            >
              {conf.label}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs sm:text-sm" style={{ color: themeColors.secondary }}>
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              {formatTimeRange(suggestion.suggestedStartTime, suggestion.suggestedEndTime)}
            </span>
            <span className="flex items-center gap-1">
              <TrendingUp className="w-3.5 h-3.5" />
              {suggestion.avgDurationHours}h avg
            </span>
            <span className="flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5" />
              {suggestion.occurrences}x in {suggestion.totalWeeksAnalyzed} weeks
            </span>
          </div>

          <p className="text-xs mt-2" style={{ color: themeColors.secondary + 'aa' }}>
            {suggestion.description}
          </p>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            onClick={() => onAccept(suggestion)}
            disabled={isAccepting}
            className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium transition-all hover:opacity-90 disabled:opacity-50"
            style={{ backgroundColor: themeColors.accent || '#10b981', color: '#fff' }}
          >
            {isAccepting ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Check className="w-3.5 h-3.5" />}
            Accept
          </button>
          <button
            onClick={() => onDismiss(suggestion.patternKey)}
            className="p-1.5 rounded-lg transition-all hover:opacity-70"
            style={{ color: themeColors.secondary }}
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="mt-3">
        <div className="w-full rounded-full h-1.5" style={{ backgroundColor: themeColors.border }}>
          <div
            className="h-1.5 rounded-full transition-all duration-500"
            style={{ width: `${Math.round(suggestion.confidence * 100)}%`, backgroundColor: conf.bg }}
          />
        </div>
        <p className="text-[10px] mt-1" style={{ color: themeColors.secondary + '88' }}>
          {Math.round(suggestion.confidence * 100)}% pattern confidence
        </p>
      </div>
    </div>
  )
}

function StatCard({ icon: Icon, label, value, sub, themeColors }: {
  icon: any, label: string, value: string | number, sub?: string, themeColors: any
}) {
  return (
    <div
      className="rounded-xl p-3 sm:p-4"
      style={{ backgroundColor: themeColors.cardBg, border: `1px solid ${themeColors.border}` }}
    >
      <div className="flex items-center gap-2 mb-1">
        <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: themeColors.primary + '15' }}>
          <Icon className="w-4 h-4" style={{ color: themeColors.primary }} />
        </div>
        <span className="text-xs" style={{ color: themeColors.secondary }}>{label}</span>
      </div>
      <p className="text-xl sm:text-2xl font-bold" style={{ color: themeColors.primary }}>{value}</p>
      {sub && <p className="text-[11px] mt-0.5" style={{ color: themeColors.secondary + 'aa' }}>{sub}</p>}
    </div>
  )
}

function WeeklyHeatmap({ patterns, themeColors }: { patterns: PatternsResponse | undefined, themeColors: any }) {
  if (!patterns) return null

  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
  const heatmap = patterns.weeklyHeatmap

  const allCategories = new Set<string>()
  Object.values(heatmap).forEach(cats => Object.keys(cats).forEach(c => allCategories.add(c)))
  const categories = Array.from(allCategories).slice(0, 8)

  if (categories.length === 0) {
    return (
      <div className="text-center py-8" style={{ color: themeColors.secondary }}>
        <BarChart3 className="w-10 h-10 mx-auto mb-2 opacity-30" />
        <p className="text-sm">Not enough data yet for patterns</p>
        <p className="text-xs mt-1 opacity-60">Keep tracking your time and patterns will appear here</p>
      </div>
    )
  }

  const maxVal = Math.max(1, ...Object.values(heatmap).flatMap(cats => Object.values(cats)))

  const catColors = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899', '#06b6d4', '#f97316']

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-xs">
        <thead>
          <tr>
            <th className="text-left p-1.5 font-medium" style={{ color: themeColors.secondary }}>Category</th>
            {days.map(d => (
              <th key={d} className="text-center p-1.5 font-medium" style={{ color: themeColors.secondary }}>{d}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {categories.map((cat, i) => (
            <tr key={cat}>
              <td className="p-1.5 font-medium truncate max-w-[120px]" style={{ color: themeColors.primary }}>
                {cat}
              </td>
              {days.map(day => {
                const val = heatmap[day]?.[cat] || 0
                const intensity = val / maxVal
                return (
                  <td key={day} className="p-1">
                    <div
                      className="w-full h-7 rounded flex items-center justify-center text-[10px] font-medium transition-all"
                      style={{
                        backgroundColor: val > 0 ? catColors[i % catColors.length] + Math.round(intensity * 60 + 15).toString(16).padStart(2, '0') : themeColors.border + '40',
                        color: val > 0 ? catColors[i % catColors.length] : 'transparent'
                      }}
                    >
                      {val > 0 ? val : ''}
                    </div>
                  </td>
                )
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function DayPatterns({ patterns, themeColors }: { patterns: PatternsResponse | undefined, themeColors: any }) {
  if (!patterns) return null

  const today = new Date().toLocaleDateString('en-US', { weekday: 'long' })
  const allPatterns = patterns.patterns

  const orderedDays = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']
  const sortedDays = orderedDays.filter(d => (allPatterns[d]?.length || 0) > 0)

  if (sortedDays.length === 0) {
    return (
      <div className="text-center py-6" style={{ color: themeColors.secondary }}>
        <p className="text-sm">No recurring patterns detected yet</p>
      </div>
    )
  }

  return (
    <div className="space-y-3">
      {sortedDays.map(day => (
        <div key={day}>
          <div className="flex items-center gap-2 mb-2">
            <h4 className="text-sm font-semibold" style={{ color: day === today ? themeColors.primary : themeColors.secondary }}>
              {day}
            </h4>
            {day === today && (
              <span className="text-[10px] px-1.5 py-0.5 rounded-full font-medium" style={{ backgroundColor: themeColors.primary + '20', color: themeColors.primary }}>
                Today
              </span>
            )}
          </div>
          <div className="flex flex-wrap gap-2">
            {allPatterns[day].map((p, i) => {
              const conf = getConfidenceColor(p.confidence)
              return (
                <div
                  key={i}
                  className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs"
                  style={{ backgroundColor: themeColors.border + '30', color: themeColors.primary }}
                >
                  <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: conf.bg }} />
                  <span className="font-medium">{p.category}</span>
                  {p.suggestedStartTime && <span style={{ color: themeColors.secondary }}>~{p.suggestedStartTime}</span>}
                  <span style={{ color: themeColors.secondary }}>{p.occurrences}x</span>
                </div>
              )
            })}
          </div>
        </div>
      ))}
    </div>
  )
}

function EmptyState({ themeColors }: { themeColors: any }) {
  return (
    <div
      className="rounded-xl p-8 sm:p-12 text-center"
      style={{ backgroundColor: themeColors.cardBg, border: `1px solid ${themeColors.border}` }}
    >
      <div
        className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4"
        style={{ backgroundColor: themeColors.primary + '10' }}
      >
        <Brain className="w-8 h-8" style={{ color: themeColors.primary }} />
      </div>
      <h3 className="text-lg font-semibold mb-2" style={{ color: themeColors.primary }}>
        Learning Your Patterns
      </h3>
      <p className="text-sm max-w-md mx-auto" style={{ color: themeColors.secondary }}>
        The system needs at least 2 weeks of time tracking data to start detecting your work patterns.
        Keep logging your activities and suggestions will appear here automatically.
      </p>
      <div className="flex items-center justify-center gap-4 mt-6">
        <div className="flex items-center gap-1.5 text-xs" style={{ color: themeColors.secondary }}>
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          Collecting data
        </div>
        <ChevronRight className="w-3 h-3" style={{ color: themeColors.secondary + '50' }} />
        <div className="flex items-center gap-1.5 text-xs" style={{ color: themeColors.secondary + '60' }}>
          <div className="w-2 h-2 rounded-full" style={{ backgroundColor: themeColors.border }} />
          Finding patterns
        </div>
        <ChevronRight className="w-3 h-3" style={{ color: themeColors.secondary + '50' }} />
        <div className="flex items-center gap-1.5 text-xs" style={{ color: themeColors.secondary + '60' }}>
          <div className="w-2 h-2 rounded-full" style={{ backgroundColor: themeColors.border }} />
          Smart suggestions
        </div>
      </div>
    </div>
  )
}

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
    try {
      await dismissSuggestion(patternKey)
      mutate(`${API_BASE}/api/time-suggestions/today`)
      toast.success('Suggestion dismissed for today')
    } catch (err) {
      toast.error('Failed to dismiss suggestion')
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

  return (
    <div className="min-h-screen p-3 sm:p-4 md:p-6" style={{ backgroundColor: themeColors.background }}>
      <div className="max-w-5xl mx-auto">
        <div className="mb-6">
          <div className="flex items-center gap-3 mb-1">
            <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ backgroundColor: themeColors.primary + '15' }}>
              <Zap className="w-5 h-5" style={{ color: themeColors.primary }} />
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-bold" style={{ color: themeColors.primary }}>
                {t.timeIntelligence?.title || 'Time Intelligence'}
              </h1>
              <p className="text-xs sm:text-sm" style={{ color: themeColors.secondary }}>
                {suggestionsData?.dayOfWeek && `${suggestionsData.dayOfWeek} — `}
                {suggestions.length > 0
                  ? `${suggestions.length} suggestion${suggestions.length > 1 ? 's' : ''} based on your patterns`
                  : (t.timeIntelligence?.subtitle || 'Auto-detected patterns from your tracked time')}
              </p>
            </div>
          </div>
        </div>

        <div className="flex gap-1 mb-5 p-1 rounded-xl" style={{ backgroundColor: themeColors.border + '30' }}>
          {tabs.map(t => (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className="flex items-center gap-1.5 px-3 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all flex-1 justify-center"
              style={tab === t.key
                ? { backgroundColor: themeColors.cardBg, color: themeColors.primary, boxShadow: '0 1px 3px rgba(0,0,0,0.08)' }
                : { color: themeColors.secondary }
              }
            >
              <t.icon className="w-3.5 h-3.5" />
              {t.label}
              {t.count !== undefined && t.count > 0 && (
                <span
                  className="text-[10px] px-1.5 py-0.5 rounded-full font-medium"
                  style={{ backgroundColor: themeColors.primary + '20', color: themeColors.primary }}
                >
                  {t.count}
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
                <div
                  className="rounded-xl p-4 sm:p-5"
                  style={{ backgroundColor: themeColors.cardBg, border: `1px solid ${themeColors.border}` }}
                >
                  <h3 className="text-sm font-semibold mb-3" style={{ color: themeColors.primary }}>
                    Weekly Activity Heatmap
                  </h3>
                  <WeeklyHeatmap patterns={patternsData} themeColors={themeColors} />
                </div>

                <div
                  className="rounded-xl p-4 sm:p-5"
                  style={{ backgroundColor: themeColors.cardBg, border: `1px solid ${themeColors.border}` }}
                >
                  <h3 className="text-sm font-semibold mb-3" style={{ color: themeColors.primary }}>
                    Recurring Patterns by Day
                  </h3>
                  <DayPatterns patterns={patternsData} themeColors={themeColors} />
                </div>
              </div>
            )}

            {tab === 'stats' && statsData && (
              <div className="space-y-4">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                  <StatCard
                    icon={Clock}
                    label="Hours Tracked"
                    value={`${statsData.totalHoursTracked}h`}
                    sub={`Last ${statsData.weeksAnalyzed} weeks`}
                    themeColors={themeColors}
                  />
                  <StatCard
                    icon={BarChart3}
                    label="Activities"
                    value={statsData.totalEntries}
                    sub={`${statsData.uniqueCategories} categories`}
                    themeColors={themeColors}
                  />
                  <StatCard
                    icon={TrendingUp}
                    label="Avg / Day"
                    value={`${statsData.avgHoursPerDay}h`}
                    sub="Across weekdays"
                    themeColors={themeColors}
                  />
                  <StatCard
                    icon={Zap}
                    label="Most Active"
                    value={statsData.mostActiveDay}
                    sub="Your busiest day"
                    themeColors={themeColors}
                  />
                </div>

                <div
                  className="rounded-xl p-4 sm:p-5"
                  style={{ backgroundColor: themeColors.cardBg, border: `1px solid ${themeColors.border}` }}
                >
                  <h3 className="text-sm font-semibold mb-3" style={{ color: themeColors.primary }}>
                    Category Breakdown
                  </h3>
                  <div className="space-y-2">
                    {Object.entries(statsData.categoryBreakdown)
                      .sort(([, a], [, b]) => b - a)
                      .map(([cat, count]) => {
                        const max = Math.max(...Object.values(statsData.categoryBreakdown))
                        const pct = Math.round((count / max) * 100)
                        return (
                          <div key={cat} className="flex items-center gap-3">
                            <span className="text-xs font-medium w-28 truncate" style={{ color: themeColors.primary }}>{cat}</span>
                            <div className="flex-1 h-5 rounded-md overflow-hidden" style={{ backgroundColor: themeColors.border + '30' }}>
                              <div
                                className="h-full rounded-md transition-all duration-500 flex items-center px-2"
                                style={{ width: `${pct}%`, backgroundColor: themeColors.primary + '25' }}
                              >
                                <span className="text-[10px] font-medium" style={{ color: themeColors.primary }}>{count}</span>
                              </div>
                            </div>
                          </div>
                        )
                      })}
                  </div>
                </div>

                <div
                  className="rounded-xl p-4 sm:p-5"
                  style={{ backgroundColor: themeColors.cardBg, border: `1px solid ${themeColors.border}` }}
                >
                  <h3 className="text-sm font-semibold mb-3" style={{ color: themeColors.primary }}>
                    Day Distribution
                  </h3>
                  <div className="flex items-end gap-2 h-32">
                    {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(day => {
                      const count = statsData.dayDistribution[day] || 0
                      const max = Math.max(1, ...Object.values(statsData.dayDistribution))
                      const height = Math.max(4, (count / max) * 100)
                      const today = new Date().toLocaleDateString('en-US', { weekday: 'short' })
                      const isToday = day === today

                      return (
                        <div key={day} className="flex-1 flex flex-col items-center gap-1">
                          <span className="text-[10px] font-medium" style={{ color: themeColors.secondary }}>{count}</span>
                          <div
                            className="w-full rounded-t-md transition-all duration-500"
                            style={{
                              height: `${height}%`,
                              backgroundColor: isToday ? themeColors.primary : themeColors.primary + '30'
                            }}
                          />
                          <span
                            className="text-[10px] font-medium"
                            style={{ color: isToday ? themeColors.primary : themeColors.secondary }}
                          >
                            {day}
                          </span>
                        </div>
                      )
                    })}
                  </div>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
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
