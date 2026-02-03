import { useState, useCallback } from 'react'
import {
  fetchPlanContext,
  generatePlan,
  savePlan,
  fetchTodaysPlan,
  deletePlan,
  type DailyPlan,
  type DailyPlanBlock
} from '@/lib/api/dailyPlan/dailyPlanApi'

export function useDailyPlan() {
  const [plan, setPlan] = useState<DailyPlan | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const generate = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const context = await fetchPlanContext()
      const generated = await generatePlan(context)
      generated.planDate = new Date().toISOString().split('T')[0]
      generated.status = 'generated'
      setPlan(generated)
      return generated
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Failed to generate plan'
      setError(msg)
      return null
    } finally {
      setLoading(false)
    }
  }, [])

  const accept = useCallback(async () => {
    if (!plan) return null
    setLoading(true)
    try {
      const toSave = { ...plan, status: 'accepted' }
      const saved = await savePlan(toSave)
      setPlan(saved)
      return saved
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Failed to save plan'
      setError(msg)
      return null
    } finally {
      setLoading(false)
    }
  }, [plan])

  const removeBlock = useCallback((index: number) => {
    if (!plan) return
    const updated = {
      ...plan,
      blocks: plan.blocks.filter((_, i) => i !== index),
      totalPlannedHours: plan.blocks
        .filter((_, i) => i !== index)
        .reduce((sum, b) => sum + (b.estimatedHours || 0), 0)
    }
    setPlan(updated)
  }, [plan])

  const dismiss = useCallback(() => {
    setPlan(null)
    setError(null)
  }, [])

  const loadExisting = useCallback(async (date: string) => {
    try {
      const existing = await fetchTodaysPlan(date)
      if (existing) setPlan(existing)
      return existing
    } catch {
      return null
    }
  }, [])

  return { plan, loading, error, generate, accept, removeBlock, dismiss, loadExisting }
}
