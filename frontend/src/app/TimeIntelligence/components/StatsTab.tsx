import { Clock, TrendingUp, Zap, BarChart3 } from 'lucide-react'
import { SuggestionStats } from '@/lib/api/timeSuggestionsApi'
import { StatCard } from './StatCard'

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

export function StatsTab({ stats, themeColors }: { stats: SuggestionStats, themeColors: any }) {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <StatCard icon={Clock} label="Hours Tracked" value={`${stats.totalHoursTracked}h`} sub={`Last ${stats.weeksAnalyzed} weeks`} themeColors={themeColors} />
        <StatCard icon={BarChart3} label="Activities" value={stats.totalEntries} sub={`${stats.uniqueCategories} categories`} themeColors={themeColors} />
        <StatCard icon={TrendingUp} label="Avg / Day" value={`${stats.avgHoursPerDay}h`} sub="Across weekdays" themeColors={themeColors} />
        <StatCard icon={Zap} label="Most Active" value={stats.mostActiveDay} sub="Your busiest day" themeColors={themeColors} />
      </div>

      <div className="rounded-xl p-4 sm:p-5" style={{ backgroundColor: themeColors.cardBg, border: `1px solid ${themeColors.border}` }}>
        <h3 className="text-sm font-semibold mb-3" style={{ color: themeColors.primary }}>Category Breakdown</h3>
        <div className="space-y-2">
          {Object.entries(stats.categoryBreakdown)
            .sort(([, a], [, b]) => b - a)
            .map(([cat, count]) => {
              const max = Math.max(...Object.values(stats.categoryBreakdown))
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

      <div className="rounded-xl p-4 sm:p-5" style={{ backgroundColor: themeColors.cardBg, border: `1px solid ${themeColors.border}` }}>
        <h3 className="text-sm font-semibold mb-3" style={{ color: themeColors.primary }}>Day Distribution</h3>
        <div className="flex items-end gap-2 h-32">
          {DAYS.map(day => {
            const count = stats.dayDistribution[day] || 0
            const max = Math.max(1, ...Object.values(stats.dayDistribution))
            const height = Math.max(4, (count / max) * 100)
            const today = new Date().toLocaleDateString('en-US', { weekday: 'short' })
            const isToday = day === today

            return (
              <div key={day} className="flex-1 flex flex-col items-center gap-1">
                <span className="text-[10px] font-medium" style={{ color: themeColors.secondary }}>{count}</span>
                <div
                  className="w-full rounded-t-md transition-all duration-500"
                  style={{ height: `${height}%`, backgroundColor: isToday ? themeColors.primary : themeColors.primary + '30' }}
                />
                <span className="text-[10px] font-medium" style={{ color: isToday ? themeColors.primary : themeColors.secondary }}>
                  {day}
                </span>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
