import { fetchGet, fetchPost, fetchPut, fetchDelete, authFetch } from '../fetchWithRetry'

const API_BASE = `${process.env.NEXT_PUBLIC_API_URL}/api/expenses`

export interface Expense {
  id: number
  clientName?: string
  projectName?: string
  description: string
  category?: string
  amount: number
  expenseDate: string
  billable: boolean
  receiptAttachmentId?: number
  invoiceId?: number
}

export interface ExpenseInput {
  clientName?: string
  projectName?: string
  description: string
  category?: string
  amount: number
  expenseDate: string
  billable: boolean
}

export function fetchExpenses(): Promise<Expense[]> {
  return fetchGet<Expense[]>(API_BASE)
}

export function createExpense(input: ExpenseInput): Promise<Expense> {
  return fetchPost<Expense>(API_BASE, input)
}

export function updateExpense(id: number, input: ExpenseInput): Promise<Expense> {
  return fetchPut<Expense>(`${API_BASE}/${id}`, input)
}

export function deleteExpense(id: number): Promise<void> {
  return fetchDelete<void>(`${API_BASE}/${id}`)
}

export async function uploadReceipt(id: number, file: File): Promise<Expense> {
  const formData = new FormData()
  formData.append('file', file)

  const res = await authFetch(`${API_BASE}/${id}/receipt`, { method: 'POST', body: formData })
  if (!res.ok) {
    const err = await res.json().catch(() => ({}))
    throw new Error(err.message || 'Receipt upload failed')
  }
  return res.json()
}
