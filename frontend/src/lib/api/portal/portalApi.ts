import { fetchGet, fetchPost } from '../fetchWithRetry'
import type { ClientInvoice } from '../invoices/invoicesApi'

const API_BASE = `${process.env.NEXT_PUBLIC_API_URL}/api/public/portal`

export interface PortalComment {
  authorName: string
  content: string
  createdAt: string
}

export interface PortalTimesheet {
  id: number
  week: string
  projectName: string
  totalHours: number
  status: 'pending' | 'approved' | 'rejected'
  breakdown: { date: string; hours: number; task: string }[]
  comments: PortalComment[]
}

export interface PortalMilestone {
  id: number
  projectName: string
  title: string
  status: string
  dueDate?: string
  completedDate?: string
  overdue: boolean
}

export interface PortalData {
  clientName: string
  from: string
  paymentsEnabled: boolean
  invoices: ClientInvoice[]
  timesheets: PortalTimesheet[]
  milestones: PortalMilestone[]
}

const base = (token: string) => `${API_BASE}/${encodeURIComponent(token)}`

export function fetchPortal(token: string): Promise<PortalData> {
  return fetchGet<PortalData>(base(token), { showToast: false, maxRetries: 1 })
}

export function decideTimesheet(token: string, id: number, approve: boolean, name: string, note: string) {
  const action = approve ? 'approve' : 'reject'
  return fetchPost<PortalTimesheet>(`${base(token)}/timesheets/${id}/${action}`, { name, note })
}

export function commentOnTimesheet(token: string, id: number, name: string, content: string) {
  return fetchPost<PortalTimesheet>(`${base(token)}/timesheets/${id}/comments`, { name, content })
}

export async function startPayment(token: string, invoiceId: number): Promise<string> {
  const res = await fetchPost<{ url: string }>(`${base(token)}/invoices/${invoiceId}/pay`, {})
  return res.url
}
