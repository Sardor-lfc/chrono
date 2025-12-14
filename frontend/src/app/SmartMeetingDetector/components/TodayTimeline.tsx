import { TimelineEntry } from '../types'

interface TodayTimelineProps {
  entries: TimelineEntry[]
}

export default function TodayTimeline({ entries }: TodayTimelineProps) {
  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100">
      <h3 className="font-semibold text-slate-800 mb-4">Today&apos;s Timeline</h3>
      <div className="space-y-4">
        {entries.map((entry, index) => (
          <TimelineItem key={index} entry={entry} />
        ))}
      </div>
    </div>
  )
}

function TimelineItem({ entry }: { entry: TimelineEntry }) {
  const dotColor = getStatusDotColor(entry.status)
  const labelColor = entry.status === 'missing' ? 'text-orange-500 font-medium' : 'text-slate-500'
  const labelSuffix = getStatusSuffix(entry.status)

  return (
    <div className="flex gap-3">
      <div className="flex flex-col items-center">
        <div className={`w-3 h-3 ${dotColor} rounded-full ${entry.status === 'missing' ? 'ring-4 ring-orange-100' : ''}`} />
        {!entry.isLast && <div className="w-0.5 h-12 bg-slate-200" />}
      </div>
      <div>
        <p className="text-sm font-medium text-slate-700">{entry.time}</p>
        <p className={`text-xs ${labelColor}`}>
          {entry.label}{labelSuffix}
        </p>
      </div>
    </div>
  )
}

function getStatusDotColor(status: TimelineEntry['status']): string {
  switch (status) {
    case 'logged': return 'bg-green-500'
    case 'missing': return 'bg-orange-500'
    case 'break': return 'bg-slate-300'
    default: return 'bg-slate-300'
  }
}

function getStatusSuffix(status: TimelineEntry['status']): string {
  switch (status) {
    case 'logged': return ' - Logged'
    case 'missing': return ' - Missing!'
    default: return ''
  }
}
