'use client'

import { useState } from 'react'
import { Check, MessageCircle, X } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { commentOnTimesheet, decideTimesheet, type PortalTimesheet } from '@/lib/api/portal/portalApi'

interface PortalTimesheetCardProps {
  token: string
  timesheet: PortalTimesheet
  authorName: string
  onChange: (updated: PortalTimesheet) => void
}

export default function PortalTimesheetCard({ token, timesheet, authorName, onChange }: PortalTimesheetCardProps) {
  const [text, setText] = useState('')
  const [busy, setBusy] = useState(false)

  const run = async (action: () => Promise<PortalTimesheet>) => {
    setBusy(true)
    try {
      onChange(await action())
      setText('')
    } finally {
      setBusy(false)
    }
  }

  const approve = () => run(() => decideTimesheet(token, timesheet.id, true, authorName, text))
  const reject = () => run(() => decideTimesheet(token, timesheet.id, false, authorName, text))
  const comment = () => run(() => commentOnTimesheet(token, timesheet.id, authorName, text))

  return (
    <div className="rounded-xl border bg-white p-4 sm:p-6 space-y-4">
      <div className="flex items-start justify-between gap-2">
        <div>
          <h3 className="font-semibold">{timesheet.projectName}</h3>
          <p className="text-sm text-gray-500">Week {timesheet.week} · {timesheet.totalHours}h</p>
        </div>
        <Badge variant={timesheet.status === 'approved' ? 'default' : 'secondary'}>{timesheet.status}</Badge>
      </div>

      {timesheet.breakdown.length > 0 && (
        <div className="divide-y rounded-lg border text-sm">
          {timesheet.breakdown.map((row, i) => (
            <div key={i} className="flex justify-between px-3 py-2">
              <span className="truncate">{row.date} · {row.task}</span>
              <span className="ml-2">{row.hours}h</span>
            </div>
          ))}
        </div>
      )}

      {timesheet.comments.length > 0 && (
        <div className="space-y-2">
          {timesheet.comments.map((c, i) => (
            <div key={i} className="rounded-lg bg-gray-50 px-3 py-2 text-sm">
              <p className="font-medium">{c.authorName}</p>
              <p className="text-gray-700 whitespace-pre-wrap">{c.content}</p>
            </div>
          ))}
        </div>
      )}

      <Textarea
        rows={2}
        placeholder={timesheet.status === 'pending' ? 'Add a note (optional)' : 'Write a comment'}
        value={text}
        onChange={e => setText(e.target.value)}
      />

      <div className="flex flex-wrap gap-2">
        {timesheet.status === 'pending' && (
          <>
            <Button size="sm" className="gap-1.5" onClick={approve} disabled={busy}>
              <Check className="h-4 w-4" />
              Approve
            </Button>
            <Button size="sm" variant="outline" className="gap-1.5 text-red-600" onClick={reject} disabled={busy}>
              <X className="h-4 w-4" />
              Reject
            </Button>
          </>
        )}
        <Button size="sm" variant="outline" className="gap-1.5" onClick={comment} disabled={busy || !text.trim()}>
          <MessageCircle className="h-4 w-4" />
          Comment
        </Button>
      </div>
    </div>
  )
}
