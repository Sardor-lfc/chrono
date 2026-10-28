'use client'

import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react'
import { useSession } from 'next-auth/react'
import { toast } from 'sonner'
import {
  fetchCurrentTimer,
  startTimer as startTimerApi,
  stopTimer as stopTimerApi,
  discardTimer as discardTimerApi,
  updateTimer as updateTimerApi,
  type RunningTimer,
  type StartTimerInput,
} from '@/lib/api/timer/timerApi'
import { useIdleWatch } from '@/hooks/useIdleWatch'

export type IdleChoice = 'keep' | 'trim' | 'trimAndStop'

interface TimerContextValue {
  timer: RunningTimer | null
  elapsed: number
  loading: boolean
  start: (input: StartTimerInput) => Promise<void>
  stop: () => Promise<void>
  discard: () => Promise<void>
  update: (input: Partial<StartTimerInput>) => Promise<void>
  idleSince: Date | null
  idleMinutes: number
  setIdleMinutes: (minutes: number) => void
  resolveIdle: (choice: IdleChoice) => Promise<void>
}

const IDLE_KEY = 'chrono.idleMinutes'
const DEFAULT_IDLE_MINUTES = 10

function readIdleMinutes() {
  try {
    const saved = localStorage.getItem(IDLE_KEY)
    return saved === null ? DEFAULT_IDLE_MINUTES : Number(saved) || 0
  } catch {
    return DEFAULT_IDLE_MINUTES
  }
}

const TimerContext = createContext<TimerContextValue | null>(null)

// the server owns the clock, we just re-sync now and then in case another device
// started or stopped something
const SYNC_INTERVAL = 60_000

export function TimerProvider({ children }: { children: React.ReactNode }) {
  const { status } = useSession()
  const [timer, setTimer] = useState<RunningTimer | null>(null)
  const [elapsed, setElapsed] = useState(0)
  const [loading, setLoading] = useState(false)
  const startedAtRef = useRef<number | null>(null)

  const applyTimer = useCallback((next: RunningTimer | null) => {
    setTimer(next)
    if (next) {
      startedAtRef.current = new Date(next.startedAt).getTime()
      setElapsed(next.elapsedSeconds)
    } else {
      startedAtRef.current = null
      setElapsed(0)
    }
  }, [])

  const refresh = useCallback(async () => {
    if (status !== 'authenticated') return
    try {
      applyTimer(await fetchCurrentTimer())
    } catch {
      // a failed poll shouldn't nag, the next one will pick it up
    }
  }, [status, applyTimer])

  useEffect(() => {
    if (status !== 'authenticated') {
      applyTimer(null)
      return
    }
    refresh()
    const id = setInterval(refresh, SYNC_INTERVAL)
    return () => clearInterval(id)
  }, [status, refresh, applyTimer])

  // ticking off the start timestamp rather than incrementing a counter, so the display
  // stays right after the tab has been backgrounded
  useEffect(() => {
    if (!timer) return
    const id = setInterval(() => {
      if (startedAtRef.current === null) return
      setElapsed(Math.max(0, Math.floor((Date.now() - startedAtRef.current) / 1000)))
    }, 1000)
    return () => clearInterval(id)
  }, [timer])

  const start = useCallback(async (input: StartTimerInput) => {
    setLoading(true)
    try {
      applyTimer(await startTimerApi(input))
      toast.success(`Tracking ${input.category}`)
    } finally {
      setLoading(false)
    }
  }, [applyTimer])

  const stop = useCallback(async () => {
    setLoading(true)
    try {
      const result = await stopTimerApi()
      applyTimer(null)
      toast.success(result.message)
    } finally {
      setLoading(false)
    }
  }, [applyTimer])

  const discard = useCallback(async () => {
    setLoading(true)
    try {
      await discardTimerApi()
      applyTimer(null)
      toast.success('Timer discarded, nothing was logged')
    } finally {
      setLoading(false)
    }
  }, [applyTimer])

  const update = useCallback(async (input: Partial<StartTimerInput>) => {
    applyTimer(await updateTimerApi(input))
  }, [applyTimer])

  const [idleSince, setIdleSince] = useState<Date | null>(null)
  const [idleMinutes, setIdleMinutesState] = useState(DEFAULT_IDLE_MINUTES)

  useEffect(() => {
    setIdleMinutesState(readIdleMinutes())
  }, [])

  const setIdleMinutes = useCallback((minutes: number) => {
    setIdleMinutesState(minutes)
    try {
      localStorage.setItem(IDLE_KEY, String(minutes))
    } catch {}
  }, [])

  useIdleWatch(!!timer && !idleSince, idleMinutes, since => {
    const started = startedAtRef.current ?? since.getTime()
    setIdleSince(new Date(Math.max(since.getTime(), started)))
  })

  useEffect(() => {
    if (!timer) setIdleSince(null)
  }, [timer])

  const resolveIdle = useCallback(async (choice: IdleChoice) => {
    const since = idleSince
    setIdleSince(null)
    if (!since || !timer || choice === 'keep') return

    const workedMs = since.getTime() - new Date(timer.startedAt).getTime()
    setLoading(true)
    try {
      if (workedMs >= 60_000) {
        const result = await stopTimerApi(since)
        toast.success(`${result.message}, idle time removed`)
      } else {
        await discardTimerApi()
        toast.success('Nothing was tracked before you went idle, so nothing was logged')
      }

      if (choice === 'trim') {
        applyTimer(await startTimerApi({
          category: timer.category,
          projectName: timer.projectName,
          clientName: timer.clientName,
          description: timer.description,
          billable: timer.billable,
        }))
      } else {
        applyTimer(null)
      }
    } catch {
      await refresh()
    } finally {
      setLoading(false)
    }
  }, [idleSince, timer, applyTimer, refresh])

  return (
    <TimerContext.Provider value={{
      timer, elapsed, loading, start, stop, discard, update,
      idleSince, idleMinutes, setIdleMinutes, resolveIdle,
    }}>
      {children}
    </TimerContext.Provider>
  )
}

export function useTimer() {
  const ctx = useContext(TimerContext)
  if (!ctx) throw new Error('useTimer must be used inside a TimerProvider')
  return ctx
}

export function formatElapsed(seconds: number): string {
  const h = Math.floor(seconds / 3600)
  const m = Math.floor((seconds % 3600) / 60)
  const s = seconds % 60
  const pad = (n: number) => String(n).padStart(2, '0')
  return h > 0 ? `${h}:${pad(m)}:${pad(s)}` : `${pad(m)}:${pad(s)}`
}
