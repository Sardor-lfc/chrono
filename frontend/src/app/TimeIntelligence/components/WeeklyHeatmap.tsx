import { BarChart3 } from 'lucide-react'
import { PatternsResponse } from '@/lib/api/timeSuggestionsApi'

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
const CATEGORY_COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899', '#06b6d4', '#f97316']

export function WeeklyHeatmap({ patterns, themeColors }: { patterns: PatternsResponse | undefined, themeColors: any }) {
  if (!patterns) return null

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

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-xs">
        <thead>
          <tr>
            <th className="text-left p-1.5 font-medium" style={{ color: themeColors.secondary }}>Category</th>
            {DAYS.map(d => (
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
              {DAYS.map(day => {
                const val = heatmap[day]?.[cat] || 0
                const intensity = val / maxVal
                return (
                  <td key={day} className="p-1">
                    <div
                      className="w-full h-7 rounded flex items-center justify-center text-[10px] font-medium transition-all"
                      style={{
                        backgroundColor: val > 0 ? CATEGORY_COLORS[i % CATEGORY_COLORS.length] + Math.round(intensity * 60 + 15).toString(16).padStart(2, '0') : themeColors.border + '40',
                        color: val > 0 ? CATEGORY_COLORS[i % CATEGORY_COLORS.length] : 'transparent'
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
