import { fetchGet, fetchPost } from './fetchWithRetry'

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080'

export interface TimeSuggestion {
  patternKey: string
  project?: string
  category: string
  suggestedStartTime: string
  suggestedEndTime: string
  avgDurationHours: number
  occurrences: number
  totalWeeksAnalyzed: number
  confidence: number
  dayOfWeek: string
  description: string
}

export interface TodaySuggestionsResponse {
  suggestions: TimeSuggestion[]
  date: string
  dayOfWeek: string
  weeksAnalyzed: number
  totalPatternsFound: number
}

export interface WeeklyPattern {
  category: string
  occurrences: number
  dayOfWeek: string
  suggestedStartTime?: string
  avgDurationHours?: number
  totalWeeksAnalyzed: number
  confidence: number
}

export interface PatternsResponse {
  weeklyHeatmap: Record<string, Record<string, number>>
  patterns: Record<string, WeeklyPattern[]>
  weeksAnalyzed: number
  totalActivities: number
}

export interface SuggestionStats {
  totalEntries: number
  uniqueCategories: number
  categoryBreakdown: Record<string, number>
  totalHoursTracked: number
  avgHoursPerDay: number
  dayDistribution: Record<string, number>
  weeksAnalyzed: number
  mostActiveDay: string
}

export async function fetchTodaySuggestions(): Promise<TodaySuggestionsResponse> {
  return fetchGet<TodaySuggestionsResponse>(`${API_BASE}/api/time-suggestions/today`)
}

export async function fetchWeeklyPatterns(): Promise<PatternsResponse> {
  return fetchGet<PatternsResponse>(`${API_BASE}/api/time-suggestions/patterns`)
}

export async function fetchSuggestionStats(): Promise<SuggestionStats> {
  return fetchGet<SuggestionStats>(`${API_BASE}/api/time-suggestions/stats`)
}

export async function acceptSuggestion(suggestion: TimeSuggestion): Promise<{ activityId: number; message: string }> {
  return fetchPost(`${API_BASE}/api/time-suggestions/accept`, suggestion)
}

export async function dismissSuggestion(patternKey: string): Promise<{ message: string }> {
  return fetchPost(`${API_BASE}/api/time-suggestions/dismiss`, { patternKey })
}
