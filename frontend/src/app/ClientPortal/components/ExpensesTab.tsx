'use client'

import React, { useState } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Paperclip, Plus, Receipt, Trash2 } from 'lucide-react'
import { useTheme } from '@/contexts/ThemeContext'
import { getTextColor, getSubtextColor, getBorderColor } from '@/app/Settings/utils/themeUtils'
import { useExpenses } from '../hooks/useExpenses'

interface ExpensesTabProps {
  clients: string[]
}

const today = () => new Date().toISOString().split('T')[0]

const emptyForm = () => ({
  description: '',
  amount: '',
  expenseDate: today(),
  category: '',
  clientName: '',
  projectName: '',
  billable: true,
})

const ExpensesTab: React.FC<ExpensesTabProps> = ({ clients }) => {
  const { themeColors } = useTheme()
  const textColor = getTextColor(themeColors.background)
  const subtextColor = getSubtextColor(themeColors.background)
  const border = `1px solid ${getBorderColor(themeColors.accent, '30')}`

  const { expenses, loading, add, toggleBillable, attachReceipt, openReceipt, remove } = useExpenses()
  const [form, setForm] = useState(emptyForm)
  const [receipt, setReceipt] = useState<File | null>(null)
  const [saving, setSaving] = useState(false)

  const unbilledTotal = expenses
    .filter(e => e.billable && !e.invoiceId)
    .reduce((sum, e) => sum + e.amount, 0)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.description.trim() || !(Number(form.amount) > 0)) return

    setSaving(true)
    try {
      await add({ ...form, amount: Number(form.amount) }, receipt ?? undefined)
      setForm(emptyForm())
      setReceipt(null)
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="space-y-4 sm:space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <h2 className="text-xl sm:text-2xl font-bold" style={{ color: textColor }}>Expenses</h2>
        <Badge variant="outline" style={{ borderColor: themeColors.primary, color: themeColors.primary }}>
          {unbilledTotal.toLocaleString()} not invoiced yet
        </Badge>
      </div>

      <Card style={{ backgroundColor: themeColors.background, border }}>
        <CardContent className="p-4">
          <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="space-y-1.5 sm:col-span-2">
              <Label>What was it for</Label>
              <Input
                placeholder="Figma license, train ticket..."
                value={form.description}
                onChange={e => setForm({ ...form, description: e.target.value })}
              />
            </div>
            <div className="space-y-1.5">
              <Label>Amount</Label>
              <Input
                type="number"
                min="0"
                step="0.01"
                value={form.amount}
                onChange={e => setForm({ ...form, amount: e.target.value })}
              />
            </div>
            <div className="space-y-1.5">
              <Label>Date</Label>
              <Input type="date" value={form.expenseDate} onChange={e => setForm({ ...form, expenseDate: e.target.value })} />
            </div>
            <div className="space-y-1.5">
              <Label>Client</Label>
              <select
                className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 text-sm"
                value={form.clientName}
                onChange={e => setForm({ ...form, clientName: e.target.value })}
              >
                <option value="">No client</option>
                {clients.map(name => <option key={name} value={name}>{name}</option>)}
              </select>
            </div>
            <div className="space-y-1.5">
              <Label>Project (optional)</Label>
              <Input value={form.projectName} onChange={e => setForm({ ...form, projectName: e.target.value })} />
            </div>
            <div className="space-y-1.5">
              <Label>Category (optional)</Label>
              <Input
                placeholder="Software, travel..."
                value={form.category}
                onChange={e => setForm({ ...form, category: e.target.value })}
              />
            </div>
            <div className="space-y-1.5">
              <Label>Receipt (optional)</Label>
              <Input type="file" accept="image/*,application/pdf" onChange={e => setReceipt(e.target.files?.[0] ?? null)} />
            </div>
            <div className="flex items-end justify-between gap-3">
              <label className="flex items-center gap-2 text-sm" style={{ color: textColor }}>
                <input
                  type="checkbox"
                  checked={form.billable}
                  onChange={e => setForm({ ...form, billable: e.target.checked })}
                />
                Bill to client
              </label>
              <Button type="submit" size="sm" className="gap-1.5" disabled={saving}>
                <Plus className="h-4 w-4" />
                {saving ? 'Saving...' : 'Add expense'}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      {loading && <p className="text-sm" style={{ color: subtextColor }}>Loading expenses...</p>}

      {!loading && expenses.length === 0 && (
        <p className="text-sm text-center py-6" style={{ color: subtextColor }}>
          No expenses yet. Billable ones show up on the next invoice for that client.
        </p>
      )}

      <div className="space-y-2">
        {expenses.map(expense => (
          <div
            key={expense.id}
            className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-3 rounded-lg"
            style={{ border, backgroundColor: themeColors.background }}
          >
            <div className="min-w-0">
              <p className="font-medium truncate" style={{ color: textColor }}>{expense.description}</p>
              <p className="text-xs" style={{ color: subtextColor }}>
                {expense.expenseDate}
                {expense.clientName && ` · ${expense.clientName}`}
                {expense.category && ` · ${expense.category}`}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="font-bold mr-2" style={{ color: textColor }}>{expense.amount.toLocaleString()}</span>

              {expense.invoiceId ? (
                <Badge variant="secondary">Invoiced</Badge>
              ) : (
                <Button variant="outline" size="sm" onClick={() => toggleBillable(expense)}>
                  {expense.billable ? 'Billable' : 'Not billable'}
                </Button>
              )}

              {expense.receiptAttachmentId ? (
                <Button variant="outline" size="sm" className="gap-1" onClick={() => openReceipt(expense.receiptAttachmentId!)}>
                  <Receipt className="h-4 w-4" />
                  Receipt
                </Button>
              ) : (
                <label className="inline-flex items-center gap-1 text-sm border rounded-md px-3 h-8 cursor-pointer">
                  <Paperclip className="h-4 w-4" />
                  Add receipt
                  <input
                    type="file"
                    accept="image/*,application/pdf"
                    className="hidden"
                    onChange={e => e.target.files?.[0] && attachReceipt(expense.id, e.target.files[0])}
                  />
                </label>
              )}

              {!expense.invoiceId && (
                <Button variant="ghost" size="sm" className="text-red-600" onClick={() => remove(expense.id)}>
                  <Trash2 className="h-4 w-4" />
                </Button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default ExpensesTab
