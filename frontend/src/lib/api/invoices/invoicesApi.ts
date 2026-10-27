import { fetchGet, fetchPost, fetchPut, fetchDelete } from '../fetchWithRetry'
import type { Expense } from '../expenses/expensesApi'

const API_BASE = `${process.env.NEXT_PUBLIC_API_URL}/api/invoices`

export type InvoiceStatus = 'draft' | 'sent' | 'paid' | 'void'

export interface InvoiceLine {
  id: number
  description: string
  projectName?: string
  hours: number
  rate: number
  amount: number
  kind: 'time' | 'expense'
}

export interface ClientInvoice {
  id: number
  number: string
  clientName: string
  status: InvoiceStatus
  periodStart: string
  periodEnd: string
  issueDate: string
  dueDate?: string
  totalHours: number
  amount: number
  notes?: string
  sentTo?: string
  sentAt?: string
  paidAt?: string
  lines: InvoiceLine[]
}

export interface UnbilledGroup {
  projectName: string
  hours: number
  rate?: number
  amount: number
  entryCount: number
  entryIds: number[]
  missingRate: boolean
}

export interface UnbilledPreview {
  clientName?: string
  from: string
  to: string
  totalHours: number
  totalAmount: number
  groups: UnbilledGroup[]
  expenses: Expense[]
  expensesTotal: number
  warnings: string[]
}

export interface GenerateInvoiceInput {
  clientName: string
  from: string
  to: string
  notes?: string
  dueInDays?: number
  entryIds?: number[]
}

export async function fetchInvoices(status?: string): Promise<ClientInvoice[]> {
  const query = status && status !== 'all' ? `?status=${encodeURIComponent(status)}` : ''
  return fetchGet<ClientInvoice[]>(`${API_BASE}${query}`)
}

export async function fetchUnbilled(client?: string, from?: string, to?: string): Promise<UnbilledPreview> {
  const params = new URLSearchParams()
  if (client) params.set('client', client)
  if (from) params.set('from', from)
  if (to) params.set('to', to)

  const query = params.toString()
  return fetchGet<UnbilledPreview>(`${API_BASE}/unbilled${query ? `?${query}` : ''}`)
}

export async function generateInvoice(input: GenerateInvoiceInput): Promise<ClientInvoice> {
  return fetchPost<ClientInvoice>(API_BASE, input)
}

export async function updateInvoiceStatus(id: number, status: InvoiceStatus): Promise<ClientInvoice> {
  return fetchPut<ClientInvoice>(`${API_BASE}/${id}/status`, { status })
}

export async function sendInvoice(id: number, email: string, message?: string): Promise<ClientInvoice> {
  return fetchPost<ClientInvoice>(`${API_BASE}/${id}/send`, { email, message })
}

export async function voidInvoice(id: number): Promise<ClientInvoice> {
  return fetchPost<ClientInvoice>(`${API_BASE}/${id}/void`, {})
}

export async function deleteInvoice(id: number): Promise<{ message: string }> {
  return fetchDelete<{ message: string }>(`${API_BASE}/${id}`)
}
