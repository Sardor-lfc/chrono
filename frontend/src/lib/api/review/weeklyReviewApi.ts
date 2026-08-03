import { fetchGet, fetchPost } from '../fetchWithRetry'
import type { TimeSuggestion } from '../timeSuggestionsApi'

const API_BASE = `${process.env.NEXT_PUBLIC_API_URL}/api/weekly-review`

export type DayFlag = 'empty' | 'short' | 'untagged'

export interface DayReview {
  date: string
  dayName: string
  weekend: boolean
  future: boolean
  hours: number
  billableHours: number
  billableAmount: number
  entryCount: number
  untaggedCount: number
  flags: DayFlag[]
  suggestions: TimeSuggestion[]
}

export interface WeekReview {
  weekStart: string
  weekEnd: string
  targetHoursPerDay: number
  totalHours: number
  billableHours: number
  billableAmount: number
  billablePercent: number
  entryCount: number
  untaggedCount: number
  emptyWeekdays: number
  shortWeekdays: number
  days: DayReview[]
  highlights: string[]
}

export async function fetchWeeklyReview(weekStart?: string): Promise<WeekReview> {
  const query = weekStart ? `?weekStart=${weekStart}` : ''
  return fetchGet<WeekReview>(`${API_BASE}${query}`)
}

export async function fillGap(date: string, suggestion: TimeSuggestion): Promise<{ activityId: number; message: string }> {
  return fetchPost(`${API_BASE}/fill`, { date, suggestion })
}
