import { fetchGet, fetchPost, fetchPut, fetchDelete } from '../fetchWithRetry'

const API_BASE = `${process.env.NEXT_PUBLIC_API_URL}/api/entry-templates`

export type WeekDay = 'MONDAY' | 'TUESDAY' | 'WEDNESDAY' | 'THURSDAY' | 'FRIDAY' | 'SATURDAY' | 'SUNDAY'

export interface EntryTemplate {
  id: number
  name: string
  category: string
  projectName?: string
  clientName?: string
  description?: string
  billable: boolean
  startTime: string
  endTime: string
  repeatDays: WeekDay[]
}

export type EntryTemplateInput = Omit<EntryTemplate, 'id'>

export function fetchTemplates() {
  return fetchGet<EntryTemplate[]>(API_BASE)
}

export function createTemplate(input: EntryTemplateInput) {
  return fetchPost<EntryTemplate>(API_BASE, input)
}

export function updateTemplate(id: number, input: EntryTemplateInput) {
  return fetchPut<EntryTemplate>(`${API_BASE}/${id}`, input)
}

export function deleteTemplate(id: number) {
  return fetchDelete<void>(`${API_BASE}/${id}`)
}

export function applyTemplate(id: number, date: string) {
  return fetchPost<{ activityId: number; entryDate: string }>(`${API_BASE}/${id}/apply?date=${date}`, {})
}

export function copyActivities(from: string, to: string, target: string) {
  const url = `${process.env.NEXT_PUBLIC_API_URL}/api/activities/copy?from=${from}&to=${to}&target=${target}`
  return fetchPost<{ copied: number }>(url, {})
}
