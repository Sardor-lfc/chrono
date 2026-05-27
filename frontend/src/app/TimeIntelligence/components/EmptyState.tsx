import { ChevronRight, Brain } from 'lucide-react'

export function EmptyState({ themeColors }: { themeColors: any }) {
  return (
    <div className="rounded-xl p-8 sm:p-12 text-center" style={{ backgroundColor: themeColors.cardBg, border: `1px solid ${themeColors.border}` }}>
      <div className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4" style={{ backgroundColor: themeColors.primary + '10' }}>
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
