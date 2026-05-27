import { Clock, Check, X, TrendingUp, Calendar, RefreshCw } from 'lucide-react'
import { TimeSuggestion } from '@/lib/api/timeSuggestionsApi'
import { getConfidenceColor, formatTimeRange } from '../utils'

interface SuggestionCardProps {
  suggestion: TimeSuggestion
  onAccept: (s: TimeSuggestion) => void
  onDismiss: (key: string) => void
  themeColors: any
  accepting: string | null
}

export function SuggestionCard({ suggestion, onAccept, onDismiss, themeColors, accepting }: SuggestionCardProps) {
  const conf = getConfidenceColor(suggestion.confidence)
  const isAccepting = accepting === suggestion.patternKey

  return (
    <div
      className="rounded-xl p-4 sm:p-5 transition-all duration-200 hover:shadow-md"
      style={{ backgroundColor: themeColors.cardBg, border: `1px solid ${themeColors.border}` }}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: conf.bg }} />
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
