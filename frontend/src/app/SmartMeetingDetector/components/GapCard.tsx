import { Clock, Users, ChevronRight, CheckCircle2, X } from 'lucide-react'
import { DetectedGap } from '../types'
import { getColorClasses, formatAttendees } from '../utils'

interface GapCardProps {
  gap: DetectedGap
  isSelected: boolean
  isLogged: boolean
  onSelect: () => void
  onLog: () => void
  onDismiss: () => void
}

export default function GapCard({
  gap,
  isSelected,
  isLogged,
  onSelect,
  onLog,
  onDismiss
}: GapCardProps) {
  const IconComponent = gap.icon
  const colors = getColorClasses(gap.color)

  const handleLog = (e: React.MouseEvent) => {
    e.stopPropagation()
    onLog()
  }

  const handleDismiss = (e: React.MouseEvent) => {
    e.stopPropagation()
    onDismiss()
  }

  return (
    <div
      className={`p-5 hover:bg-slate-50 transition-all cursor-pointer ${
        isSelected ? 'bg-slate-50' : ''
      } ${isLogged ? 'opacity-50' : ''}`}
      onClick={onSelect}
    >
      <div className="flex items-start gap-4">
        <div className={`p-3 ${colors.light} rounded-xl`}>
          <IconComponent className={`w-5 h-5 ${colors.text}`} />
        </div>

        <div className="flex-1 min-w-0">
          <GapCardHeader gap={gap} colors={colors} />

          {gap.attendees.length > 0 && (
            <AttendeesList attendees={gap.attendees} />
          )}

          <AISuggestion project={gap.suggestedProject} task={gap.suggestedTask} />

          <ActionButtons onLog={handleLog} onDismiss={handleDismiss} />
        </div>
      </div>
    </div>
  )
}

interface GapCardHeaderProps {
  gap: DetectedGap
  colors: ReturnType<typeof getColorClasses>
}

function GapCardHeader({ gap, colors }: GapCardHeaderProps) {
  return (
    <div className="flex items-start justify-between">
      <div>
        <h3 className="font-medium text-slate-800 mb-1">{gap.title}</h3>
        <div className="flex items-center gap-3 text-sm text-slate-500">
          <span className="flex items-center gap-1">
            <Clock className="w-4 h-4" />
            {gap.calendarTime}
          </span>
          <span className="text-slate-300">|</span>
          <span>{gap.duration}</span>
        </div>
      </div>
      <span className={`px-2 py-1 ${colors.light} ${colors.text} rounded-lg text-xs font-medium`}>
        {gap.confidence}% match
      </span>
    </div>
  )
}

function AttendeesList({ attendees }: { attendees: string[] }) {
  return (
    <div className="mt-3 flex items-center gap-2">
      <Users className="w-4 h-4 text-slate-400" />
      <span className="text-sm text-slate-500">
        {formatAttendees(attendees)}
      </span>
    </div>
  )
}

interface AISuggestionProps {
  project: string
  task: string
}

function AISuggestion({ project, task }: AISuggestionProps) {
  return (
    <div className="mt-4 p-3 bg-slate-50 rounded-xl">
      <p className="text-xs text-slate-500 mb-2">AI Suggestion</p>
      <div className="flex items-center justify-between">
        <div>
          <p className="font-medium text-slate-700 text-sm">{project}</p>
          <p className="text-xs text-slate-500">{task}</p>
        </div>
        <ChevronRight className="w-4 h-4 text-slate-400" />
      </div>
    </div>
  )
}

interface ActionButtonsProps {
  onLog: (e: React.MouseEvent) => void
  onDismiss: (e: React.MouseEvent) => void
}

function ActionButtons({ onLog, onDismiss }: ActionButtonsProps) {
  return (
    <div className="mt-4 flex items-center gap-3">
      <button
        onClick={onLog}
        className="flex-1 px-4 py-2 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-xl text-sm font-medium hover:shadow-lg transition-all flex items-center justify-center gap-2"
      >
        <CheckCircle2 className="w-4 h-4" />
        Log This Entry
      </button>
      <button
        onClick={onDismiss}
        className="px-4 py-2 border border-slate-200 text-slate-600 rounded-xl text-sm font-medium hover:bg-slate-50 transition-all"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  )
}
