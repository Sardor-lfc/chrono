import React from 'react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { CheckCircle, Clock, AlertTriangle, Edit2, Trash2, Calendar, RotateCcw } from 'lucide-react'
import type { Milestone, MilestoneStatus } from '@/types/milestone'
import { getStatusBadgeClass, getStatusCircleClass, formatDate, getDaysLabel } from './milestoneUtils'
import { useTranslation } from '@/app/Personalization/i18n/TranslationContext'

interface Props {
  milestone: Milestone
  textColor: string
  subtextColor: string
  onComplete: () => void
  onReopen: () => void
  onEdit: () => void
  onDelete: () => void
}

function StatusIcon({ status }: { status: MilestoneStatus }) {
  switch (status) {
    case 'COMPLETED':
      return <CheckCircle className="h-4 w-4 text-green-500" />
    case 'PENDING':
      return <Clock className="h-4 w-4 text-blue-500" />
    case 'OVERDUE':
      return <AlertTriangle className="h-4 w-4 text-red-500" />
    default:
      return <div className="w-2 h-2 bg-gray-300 rounded-full" />
  }
}

export default function MilestoneItem({
  milestone,
  textColor,
  subtextColor,
  onComplete,
  onReopen,
  onEdit,
  onDelete,
}: Props) {
  const { t } = useTranslation()
  const { status, title, description, dueDate, daysUntilDue } = milestone
  const showDays = daysUntilDue !== 0 && status !== 'COMPLETED'

  return (
    <div className="relative flex items-start gap-4 pb-6">
      <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center z-10 ${getStatusCircleClass(status)}`}>
        <StatusIcon status={status} />
      </div>

      <div className="flex-1">
        <div className="flex items-start justify-between">
          <div>
            <h4 className="font-medium" style={{ color: textColor }}>{title}</h4>
            {description && (
              <p className="text-sm mt-1" style={{ color: subtextColor }}>{description}</p>
            )}
            <div className="flex items-center gap-2 mt-2">
              <Calendar className="h-3 w-3" style={{ color: subtextColor }} />
              <span className="text-sm" style={{ color: subtextColor }}>{formatDate(dueDate)}</span>
              {showDays && (
                <span className={`text-xs ${daysUntilDue < 0 ? 'text-red-500' : 'text-gray-500'}`}>
                  {getDaysLabel(daysUntilDue)}
                </span>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Badge className={`${getStatusBadgeClass(status)} border`}>
              {status.toLowerCase()}
            </Badge>

            {status !== 'COMPLETED' ? (
              <Button size="sm" variant="ghost" onClick={onComplete} title={t.clientPortal.milestones.markComplete}>
                <CheckCircle className="h-4 w-4 text-green-500" />
              </Button>
            ) : (
              <Button size="sm" variant="ghost" onClick={onReopen} title={t.clientPortal.milestones.reopen}>
                <RotateCcw className="h-4 w-4 text-gray-500" />
              </Button>
            )}

            <Button size="sm" variant="ghost" onClick={onEdit}>
              <Edit2 className="h-4 w-4" style={{ color: subtextColor }} />
            </Button>

            <Button size="sm" variant="ghost" onClick={onDelete}>
              <Trash2 className="h-4 w-4 text-red-500" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
