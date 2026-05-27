import { PatternsResponse } from '@/lib/api/timeSuggestionsApi'
import { getConfidenceColor } from '../utils'

const ORDERED_DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']

export function DayPatterns({ patterns, themeColors }: { patterns: PatternsResponse | undefined, themeColors: any }) {
  if (!patterns) return null

  const today = new Date().toLocaleDateString('en-US', { weekday: 'long' })
  const allPatterns = patterns.patterns
  const sortedDays = ORDERED_DAYS.filter(d => (allPatterns[d]?.length || 0) > 0)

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
