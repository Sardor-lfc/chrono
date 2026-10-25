import { Badge } from '@/components/ui/badge'
import type { PortalMilestone } from '@/lib/api/portal/portalApi'

export default function PortalMilestones({ milestones }: { milestones: PortalMilestone[] }) {
  if (milestones.length === 0) {
    return <p className="text-sm text-gray-500">No milestones yet.</p>
  }

  return (
    <div className="divide-y rounded-xl border bg-white">
      {milestones.map(m => (
        <div key={m.id} className="flex items-center justify-between gap-2 px-4 py-3">
          <div className="min-w-0">
            <p className="font-medium truncate">{m.title}</p>
            <p className={`text-xs ${m.overdue ? 'text-red-600' : 'text-gray-500'}`}>
              {m.projectName}
              {m.dueDate && ` · due ${m.dueDate}`}
              {m.overdue && ' · overdue'}
            </p>
          </div>
          <Badge variant={m.status === 'completed' ? 'default' : 'secondary'}>{m.status.replace('_', ' ')}</Badge>
        </div>
      ))}
    </div>
  )
}
