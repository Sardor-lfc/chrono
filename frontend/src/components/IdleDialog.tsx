'use client'

import { format } from 'date-fns'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { useTimer } from '@/contexts/TimerContext'

function describeMinutes(minutes: number) {
  const h = Math.floor(minutes / 60)
  const m = minutes % 60
  if (h === 0) return `${m} min`
  return m === 0 ? `${h}h` : `${h}h ${m}m`
}

export function IdleDialog() {
  const { timer, idleSince, loading, resolveIdle } = useTimer()
  if (!timer || !idleSince) return null

  const awayMinutes = Math.max(1, Math.round((Date.now() - idleSince.getTime()) / 60_000))

  return (
    <Dialog open onOpenChange={open => !open && resolveIdle('keep')}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>You were away for {describeMinutes(awayMinutes)}</DialogTitle>
          <DialogDescription>
            Your timer on <b>{timer.category}</b> kept running since {format(idleSince, 'HH:mm')}.
            What should happen to that time?
          </DialogDescription>
        </DialogHeader>

        <DialogFooter className="flex-col gap-2 sm:flex-col sm:space-x-0">
          <Button disabled={loading} onClick={() => resolveIdle('trim')}>
            Remove idle time and keep tracking
          </Button>
          <Button disabled={loading} variant="outline" onClick={() => resolveIdle('trimAndStop')}>
            Remove idle time and stop
          </Button>
          <Button disabled={loading} variant="ghost" onClick={() => resolveIdle('keep')}>
            Keep it, I was working
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
