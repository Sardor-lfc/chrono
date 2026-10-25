'use client'

import { useEffect, useState } from 'react'
import { AlertTriangle, FileText, Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import type { UnbilledPreview } from '@/lib/api/invoices/invoicesApi'

interface GenerateInvoiceDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  clients: string[]
  defaults: { from: string; to: string }
  preview: UnbilledPreview | null
  previewLoading: boolean
  onPreview: (client: string, from: string, to: string) => Promise<unknown>
  onGenerate: (client: string, from: string, to: string, notes?: string) => Promise<unknown>
}

export function GenerateInvoiceDialog({
  open,
  onOpenChange,
  clients,
  defaults,
  preview,
  previewLoading,
  onPreview,
  onGenerate,
}: GenerateInvoiceDialogProps) {
  const [client, setClient] = useState('')
  const [from, setFrom] = useState(defaults.from)
  const [to, setTo] = useState(defaults.to)
  const [notes, setNotes] = useState('')
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    if (!open) return
    setClient(clients[0] ?? '')
    setFrom(defaults.from)
    setTo(defaults.to)
    setNotes('')
  }, [open, clients, defaults.from, defaults.to])

  // onPreview isn't memoised, leaving it in the deps would re-run this every render
  useEffect(() => {
    if (!open || !client) return
    onPreview(client, from, to).catch(() => {})
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, client, from, to])

  const handleGenerate = async () => {
    setSaving(true)
    try {
      await onGenerate(client, from, to, notes.trim() || undefined)
      onOpenChange(false)
    } finally {
      setSaving(false)
    }
  }

  const nothingToBill = !preview || (preview.groups.length === 0 && preview.expenses.length === 0)

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[85vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>New invoice from tracked hours</DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="space-y-1.5">
              <Label>Client</Label>
              <select
                className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 text-sm"
                value={client}
                onChange={e => setClient(e.target.value)}
              >
                {clients.length === 0 && <option value="">No clients yet</option>}
                {clients.map(name => (
                  <option key={name} value={name}>{name}</option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <Label>From</Label>
              <Input type="date" value={from} onChange={e => setFrom(e.target.value)} />
            </div>

            <div className="space-y-1.5">
              <Label>To</Label>
              <Input type="date" value={to} onChange={e => setTo(e.target.value)} />
            </div>
          </div>

          <div className="rounded-lg border">
            <div className="flex items-center justify-between px-4 py-2.5 border-b text-sm font-medium">
              <span>Unbilled hours and expenses</span>
              {previewLoading && <Loader2 className="h-4 w-4 animate-spin" />}
            </div>

            {nothingToBill ? (
              <div className="px-4 py-8 text-center text-sm opacity-70">
                {previewLoading
                  ? 'Checking...'
                  : 'Nothing billable and uninvoiced in this period. Entries and expenses need to be marked billable to show up here.'}
              </div>
            ) : (
              <div className="divide-y">
                {preview!.groups.map(group => (
                  <div key={group.projectName} className="flex items-center justify-between px-4 py-2.5 text-sm">
                    <div>
                      <div className="font-medium">{group.projectName}</div>
                      <div className="text-xs opacity-60">
                        {group.entryCount} {group.entryCount === 1 ? 'entry' : 'entries'}
                        {group.rate ? ` at ${group.rate}/h` : ' with no rate'}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-medium">{group.hours}h</div>
                      <div className="text-xs opacity-60">{group.amount.toLocaleString()}</div>
                    </div>
                  </div>
                ))}

                {preview!.expenses.map(expense => (
                  <div key={`expense-${expense.id}`} className="flex items-center justify-between px-4 py-2.5 text-sm">
                    <div>
                      <div className="font-medium">{expense.description}</div>
                      <div className="text-xs opacity-60">Expense on {expense.expenseDate}</div>
                    </div>
                    <div className="font-medium">{expense.amount.toLocaleString()}</div>
                  </div>
                ))}

                <div className="flex items-center justify-between px-4 py-3 font-semibold">
                  <span>Total</span>
                  <span>{preview!.totalHours}h &middot; {preview!.totalAmount.toLocaleString()}</span>
                </div>
              </div>
            )}
          </div>

          {preview?.warnings.map(warning => (
            <div key={warning} className="flex gap-2 text-xs text-amber-600">
              <AlertTriangle className="h-4 w-4 flex-shrink-0" />
              <span>{warning}</span>
            </div>
          ))}

          <div className="space-y-1.5">
            <Label>Notes (optional)</Label>
            <Textarea
              rows={2}
              placeholder="Payment terms, PO number, anything the client needs to see"
              value={notes}
              onChange={e => setNotes(e.target.value)}
            />
          </div>

          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
            <Button onClick={handleGenerate} disabled={saving || nothingToBill || !client} className="gap-2">
              <FileText className="h-4 w-4" />
              {saving ? 'Creating...' : 'Create draft'}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
