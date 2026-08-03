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

interface TimerContextValue {
  timer: RunningTimer | null
  elapsed: number
  loading: boolean
  start: (input: StartTimerInput) => Promise<void>
  stop: () => Promise<void>
  discard: () => Promise<void>
  update: (input: Partial<StartTimerInput>) => Promise<void>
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

  return (
    <TimerContext.Provider value={{ timer, elapsed, loading, start, stop, discard, update }}>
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
