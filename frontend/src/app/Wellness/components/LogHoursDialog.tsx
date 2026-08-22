"use client"

import React, { useEffect, useState } from 'react'
import { toast } from 'sonner'
import { Trash2 } from 'lucide-react'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useTheme } from '@/contexts/ThemeContext'
import { getTextColor, getSubtextColor } from '@/app/Settings/utils/themeUtils'
import { addWorkLog, deleteWorkLog, fetchWorkLogs, type WorkLog } from '@/lib/api/wellness/wellnessApi'

interface LogHoursDialogProps {
  memberId: string | null
  memberName: string
  open: boolean
  onClose: () => void
  onSaved: () => void
}

const today = () => new Date().toISOString().split('T')[0]

export default function LogHoursDialog({ memberId, memberName, open, onClose, onSaved }: LogHoursDialogProps) {
  const { themeColors } = useTheme()
  const [workDate, setWorkDate] = useState(today)
  const [startTime, setStartTime] = useState('09:00')
  const [endTime, setEndTime] = useState('17:00')
  const [projectName, setProjectName] = useState('')
  const [logs, setLogs] = useState<WorkLog[]>([])
  const [saving, setSaving] = useState(false)
  const [loadingLogs, setLoadingLogs] = useState(false)

  useEffect(() => {
    if (!open || !memberId) return

    setWorkDate(today())
    setLoadingLogs(true)
    fetchWorkLogs(memberId)
      .then(setLogs)
      .catch(() => setLogs([]))
      .finally(() => setLoadingLogs(false))
  }, [open, memberId])

  const handleSave = async () => {
    if (!memberId) return
    if (startTime === endTime) {
      toast.error('Start and end time are the same')
      return
    }

    setSaving(true)
    try {
      const saved = await addWorkLog(memberId, {
        workDate,
        startTime,
        endTime,
        projectName: projectName.trim() || undefined,
      })
      setLogs([saved, ...logs])
      setProjectName('')
      toast.success(`Logged ${saved.hours}h for ${memberName}`)
      onSaved()
    } catch {
      // fetchWithRetry already showed the reason
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async (logId: number) => {
    if (!memberId) return
    try {
      await deleteWorkLog(memberId, logId)
      setLogs(logs.filter(l => l.id !== logId))
      onSaved()
    } catch {
      // same here, the api layer already told the user
    }
  }

  const subtext = getSubtextColor(themeColors.background)
  const border = `${themeColors.secondary}30`

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent
        className="max-w-lg"
        style={{ backgroundColor: themeColors.background, borderColor: border }}
      >
        <DialogHeader>
          <DialogTitle style={{ color: getTextColor(themeColors.background) }}>
            Log hours for {memberName}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4 mt-2">
          <div>
            <Label htmlFor="work-date" style={{ color: subtext }}>Date</Label>
            <Input
              id="work-date"
              type="date"
              value={workDate}
              max={today()}
              onChange={(e) => setWorkDate(e.target.value)}
              style={{ backgroundColor: 'transparent', borderColor: border }}
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <Label htmlFor="start-time" style={{ color: subtext }}>Start</Label>
              <Input
                id="start-time"
                type="time"
                value={startTime}
                onChange={(e) => setStartTime(e.target.value)}
                style={{ backgroundColor: 'transparent', borderColor: border }}
              />
            </div>
            <div>
              <Label htmlFor="end-time" style={{ color: subtext }}>End</Label>
              <Input
                id="end-time"
                type="time"
                value={endTime}
                onChange={(e) => setEndTime(e.target.value)}
                style={{ backgroundColor: 'transparent', borderColor: border }}
              />
            </div>
          </div>

          <div>
            <Label htmlFor="project" style={{ color: subtext }}>Project (optional)</Label>
            <Input
              id="project"
              value={projectName}
              onChange={(e) => setProjectName(e.target.value)}
              placeholder="Used to spot context switching"
              style={{ backgroundColor: 'transparent', borderColor: border }}
            />
          </div>

          <Button
            onClick={handleSave}
            disabled={saving}
            className="w-full"
            style={{ backgroundColor: themeColors.primary, color: getTextColor(themeColors.primary) }}
          >
            {saving ? 'Saving...' : 'Add entry'}
          </Button>
        </div>

        <div className="mt-4 pt-4 border-t" style={{ borderColor: border }}>
          <p className="text-xs font-medium mb-2" style={{ color: subtext }}>
            Last 30 days
          </p>

          {loadingLogs && <p className="text-xs" style={{ color: subtext }}>Loading...</p>}

          {!loadingLogs && logs.length === 0 && (
            <p className="text-xs" style={{ color: subtext }}>
              Nothing logged yet, so this member has no score.
            </p>
          )}

          <div className="space-y-1 max-h-48 overflow-y-auto">
            {logs.map(log => (
              <div
                key={log.id}
                className="flex items-center justify-between text-xs py-1.5 px-2 rounded"
                style={{ backgroundColor: `${themeColors.secondary}10` }}
              >
                <span style={{ color: getTextColor(themeColors.background) }}>
                  {log.workDate} &middot; {log.startTime}-{log.endTime} &middot; {log.hours}h
                  {log.projectName && ` · ${log.projectName}`}
                </span>
                <button
                  onClick={() => handleDelete(log.id)}
                  className="p-1 rounded hover:bg-red-500/10"
                  aria-label="Delete entry"
                >
                  <Trash2 className="h-3 w-3 text-red-500" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
