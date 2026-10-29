import { fetchGet, fetchPost, fetchDelete } from '../fetchWithRetry'

const API_BASE = `${process.env.NEXT_PUBLIC_API_URL}/api/calendar-feeds`

export interface CalendarFeed {
  id: number
  name: string
  source?: string
}

export interface ExternalEvent {
  uid: string
  title: string
  date: string
  startTime: string
  endTime: string
  calendar: string
}

export function fetchCalendarFeeds() {
  return fetchGet<CalendarFeed[]>(API_BASE)
}

export function addCalendarFeed(name: string, url: string) {
  return fetchPost<CalendarFeed>(API_BASE, { name, url })
}

export function removeCalendarFeed(id: number) {
  return fetchDelete<void>(`${API_BASE}/${id}`)
}

export function fetchExternalEvents(from: string, to: string) {
  return fetchGet<{ events: ExternalEvent[]; failed: string[] }>(
    `${API_BASE}/events?from=${from}&to=${to}`,
    { showToast: false }
  )
}
