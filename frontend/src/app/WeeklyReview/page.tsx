"use client"

import { useCallback, useState } from 'react'
import useSWR from 'swr'
import { toast } from 'sonner'
import { ChevronLeft, ChevronRight, ClipboardCheck, Lightbulb } from 'lucide-react'
import ProtectedRoute from '@/components/auth/ProtectedRoute'
import { PageLayout, PageHeader, PageLoading } from '@/components/layout'
import { Button } from '@/components/ui/button'
import { useTheme } from '@/contexts/ThemeContext'
import { fetchWeeklyReview, fillGap, type WeekReview } from '@/lib/api/review/weeklyReviewApi'
import type { TimeSuggestion } from '@/lib/api/timeSuggestionsApi'
import { DayCard } from './components/DayCard'

function shiftWeek(weekStart: string, weeks: number): string {
  const date = new Date(`${weekStart}T00:00:00`)
  date.setDate(date.getDate() + weeks * 7)
  return date.toISOString().split('T')[0]
}

function Stat({ label, value, hint }: { label: string; value: string; hint?: string }) {
  const { themeColors } = useTheme()
  return (
    <div
      className="rounded-lg border p-4"
      style={{ borderColor: themeColors.secondary + '30', backgroundColor: themeColors.background }}
    >
      <div className="text-xs uppercase tracking-wide opacity-60">{label}</div>
      <div className="text-2xl font-semibold mt-1" style={{ color: themeColors.primary }}>{value}</div>
      {hint && <div className="text-xs opacity-60 mt-0.5">{hint}</div>}
    </div>
  )
}

function WeeklyReviewContent() {
  const { themeColors } = useTheme()
  const [weekStart, setWeekStart] = useState<string | undefined>(undefined)

  const { data, isLoading, mutate } = useSWR<WeekReview>(
    ['weekly-review', weekStart],
    () => fetchWeeklyReview(weekStart),
    { revalidateOnFocus: false }
  )

  const handleFill = useCallback(async (date: string, suggestion: TimeSuggestion) => {
    try {
      await fillGap(date, suggestion)
      toast.success(`Added "${suggestion.category}" to ${date}`)
      mutate()
    } catch {
      toast.error('Could not add that entry')
    }
  }, [mutate])

  if (isLoading || !data) {
    return (
      <PageLayout maxWidth="5xl">
        <PageHeader title="Weekly Review" icon={ClipboardCheck} />
        <PageLoading />
      </PageLayout>
    )
  }

  const isCurrentWeek = !weekStart

  return (
    <PageLayout maxWidth="5xl">
      <PageHeader
        title="Weekly Review"
        subtitle={`${data.weekStart} to ${data.weekEnd}`}
        icon={ClipboardCheck}
        actions={
          <div className="flex items-center gap-1">
            <Button variant="outline" size="icon" onClick={() => setWeekStart(shiftWeek(data.weekStart, -1))}>
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="sm" onClick={() => setWeekStart(undefined)} disabled={isCurrentWeek}>
              This week
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={() => setWeekStart(shiftWeek(data.weekStart, 1))}
              disabled={isCurrentWeek}
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        }
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-5">
        <Stat label="Tracked" value={`${data.totalHours}h`} hint={`${data.entryCount} entries`} />
        <Stat
          label="Billable"
          value={`${data.billableHours}h`}
          hint={`${data.billablePercent}% of your week`}
        />
        <Stat label="Worth" value={data.billableAmount.toLocaleString()} hint="at current rates" />
        <Stat
          label="Gaps"
          value={`${data.emptyWeekdays + data.shortWeekdays}`}
          hint={`${data.emptyWeekdays} empty, ${data.shortWeekdays} short`}
        />
      </div>

      {data.highlights.length > 0 && (
        <div
          className="rounded-lg border p-4 mb-5 space-y-1.5"
          style={{ borderColor: themeColors.secondary + '30', backgroundColor: themeColors.secondary + '0A' }}
        >
          <div className="flex items-center gap-2 text-sm font-medium" style={{ color: themeColors.primary }}>
            <Lightbulb className="h-4 w-4" />
            Worth a look
          </div>
          {data.highlights.map(highlight => (
            <div key={highlight} className="text-sm opacity-80">{highlight}</div>
          ))}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
        {data.days.map(day => (
          <DayCard
            key={day.date}
            day={day}
            targetHours={data.targetHoursPerDay}
            onFill={handleFill}
          />
        ))}
      </div>
    </PageLayout>
  )
}

export default function WeeklyReviewPage() {
  return (
    <ProtectedRoute>
      <WeeklyReviewContent />
    </ProtectedRoute>
  )
}
