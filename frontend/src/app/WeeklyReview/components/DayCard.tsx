'use client'

import { useState } from 'react'
import { AlertCircle, CalendarOff, Check, Plus, Tag } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { useTheme } from '@/contexts/ThemeContext'
import type { DayReview } from '@/lib/api/review/weeklyReviewApi'
import type { TimeSuggestion } from '@/lib/api/timeSuggestionsApi'

const FLAG_META = {
  empty: { label: 'Nothing logged', icon: CalendarOff, tone: 'text-red-600 bg-red-50 border-red-200' },
  short: { label: 'Below target', icon: AlertCircle, tone: 'text-amber-600 bg-amber-50 border-amber-200' },
  untagged: { label: 'Not billable', icon: Tag, tone: 'text-slate-600 bg-slate-50 border-slate-200' },
} as const

interface DayCardProps {
  day: DayReview
  targetHours: number
  onFill: (date: string, suggestion: TimeSuggestion) => Promise<void>
}

export function DayCard({ day, targetHours, onFill }: DayCardProps) {
  const { themeColors } = useTheme()
  const [filling, setFilling] = useState<string | null>(null)
  const [filled, setFilled] = useState<string[]>([])

  const handleFill = async (suggestion: TimeSuggestion) => {
    setFilling(suggestion.patternKey)
    try {
      await onFill(day.date, suggestion)
      setFilled(prev => [...prev, suggestion.patternKey])
    } finally {
      setFilling(null)
    }
  }

  const progress = targetHours > 0 ? Math.min(100, (day.hours / targetHours) * 100) : 0
  const dim = day.weekend || day.future

  return (
    <div
      className="rounded-lg border p-4 space-y-3"
      style={{
        borderColor: themeColors.secondary + '30',
        backgroundColor: themeColors.background,
        opacity: dim && day.hours === 0 ? 0.6 : 1,
      }}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="font-medium" style={{ color: themeColors.primary }}>{day.dayName}</div>
          <div className="text-xs opacity-60">{day.date}</div>
        </div>

        <div className="text-right">
          <div className="text-xl font-semibold tabular-nums" style={{ color: themeColors.primary }}>
            {day.hours}h
          </div>
          {day.billableHours > 0 && (
            <div className="text-xs opacity-70">{day.billableHours}h billable</div>
          )}
        </div>
      </div>

      {!day.future && !day.weekend && (
        <div className="h-1.5 w-full rounded-full" style={{ backgroundColor: themeColors.secondary + '20' }}>
          <div
            className="h-1.5 rounded-full transition-all"
            style={{ width: `${progress}%`, backgroundColor: themeColors.primary }}
          />
        </div>
      )}

      {day.flags.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {day.flags.map(flag => {
            const meta = FLAG_META[flag]
            const Icon = meta.icon
            return (
              <Badge key={flag} className={`${meta.tone} border gap-1 text-xs font-normal`}>
                <Icon className="h-3 w-3" />
                {meta.label}
                {flag === 'untagged' && ` (${day.untaggedCount})`}
              </Badge>
            )
          })}
        </div>
      )}

      {day.suggestions.length > 0 && (
        <div className="space-y-1.5 pt-1">
          <div className="text-xs opacity-60">You usually track this on a {day.dayName}:</div>
          {day.suggestions.slice(0, 3).map(suggestion => {
            const done = filled.includes(suggestion.patternKey)
            return (
              <div
                key={suggestion.patternKey}
                className="flex items-center justify-between gap-2 rounded-md px-2 py-1.5 text-sm"
                style={{ backgroundColor: themeColors.secondary + '12' }}
              >
                <div className="min-w-0">
                  <div className="truncate">{suggestion.category}</div>
                  <div className="text-xs opacity-60">
                    {suggestion.suggestedStartTime} to {suggestion.suggestedEndTime}
                    {' · '}{suggestion.occurrences} of the last {suggestion.totalWeeksAnalyzed} weeks
                  </div>
                </div>

                <Button
                  size="sm"
                  variant={done ? 'ghost' : 'outline'}
                  className="gap-1 flex-shrink-0 h-7 px-2"
                  disabled={done || filling === suggestion.patternKey}
                  onClick={() => handleFill(suggestion)}
                >
                  {done ? <Check className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
                  {done ? 'Added' : 'Add'}
                </Button>
              </div>
            )
          })}
        </div>
      )}

      {day.entryCount > 0 && day.flags.length === 0 && (
        <div className="text-xs opacity-60">
          {day.entryCount} {day.entryCount === 1 ? 'entry' : 'entries'}, nothing missing
        </div>
      )}
    </div>
  )
}
