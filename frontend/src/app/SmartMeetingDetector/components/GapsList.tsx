import { CheckCircle2 } from 'lucide-react'
import { DetectedGap } from '../types'
import GapCard from './GapCard'

interface GapsListProps {
  gaps: DetectedGap[]
  selectedGapId: number | null
  loggedEntries: number[]
  onSelectGap: (id: number) => void
  onLogEntry: (id: number) => void
  onDismiss: (id: number) => void
}

export default function GapsList({
  gaps,
  selectedGapId,
  loggedEntries,
  onSelectGap,
  onLogEntry,
  onDismiss
}: GapsListProps) {
  return (
    <div className="lg:col-span-2">
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <ListHeader pendingCount={gaps.length} />

        {gaps.length === 0 ? (
          <EmptyState />
        ) : (
          <div className="divide-y divide-slate-100">
            {gaps.map((gap) => (
              <GapCard
                key={gap.id}
                gap={gap}
                isSelected={selectedGapId === gap.id}
                isLogged={loggedEntries.includes(gap.id)}
                onSelect={() => onSelectGap(gap.id)}
                onLog={() => onLogEntry(gap.id)}
                onDismiss={() => onDismiss(gap.id)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

function ListHeader({ pendingCount }: { pendingCount: number }) {
  return (
    <div className="p-5 border-b border-slate-100">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-slate-800">Detected Gaps</h2>
        <span className="px-3 py-1 bg-orange-100 text-orange-600 rounded-full text-sm font-medium">
          {pendingCount} pending
        </span>
      </div>
    </div>
  )
}

function EmptyState() {
  return (
    <div className="p-12 text-center">
      <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
        <CheckCircle2 className="w-8 h-8 text-green-500" />
      </div>
      <h3 className="text-lg font-medium text-slate-800 mb-2">All caught up!</h3>
      <p className="text-slate-500">No missing time entries detected</p>
    </div>
  )
}
