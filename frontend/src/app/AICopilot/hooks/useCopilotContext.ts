'use client'

import { useState, useCallback, useEffect, useRef } from 'react'
import { fetchCopilotContext, CopilotContext } from '@/lib/api/copilot/copilotApi'

const REFRESH_INTERVAL = 30_000

// single shared hook so we don't hammer the same 3 endpoints
// from multiple components independently
export function useCopilotContext() {
  const [context, setContext] = useState<CopilotContext | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const cancelledRef = useRef(false)

  const load = useCallback(async () => {
    try {
      const ctx = await fetchCopilotContext()
      if (cancelledRef.current) return ctx
      setContext(ctx)
      setError(ctx.warnings.length > 0 ? ctx.warnings.join(', ') : null)
      setIsLoading(false)
      return ctx
    } catch (err) {
      if (cancelledRef.current) return null
      const msg = err instanceof Error ? err.message : 'Failed to load data'
      setError(msg)
      setIsLoading(false)
      return null
    }
  }, [])

  useEffect(() => {
    cancelledRef.current = false
    load()

    const interval = setInterval(load, REFRESH_INTERVAL)
    return () => {
      cancelledRef.current = true
      clearInterval(interval)
    }
  }, [load])

  // lets callers force a fresh fetch (e.g. before sending a chat message)
  const refresh = useCallback(async () => {
    const ctx = await load()
    if (!ctx) throw new Error('Failed to load project context')
    return ctx
  }, [load])

  return { context, error, isLoading, refresh }
}
