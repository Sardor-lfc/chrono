'use client'

import { useEffect, useState } from 'react'
import { Send } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import type { ClientInvoice } from '@/lib/api/invoices/invoicesApi'

interface SendInvoiceDialogProps {
  invoice: ClientInvoice | null
  onClose: () => void
  onSend: (id: number, email: string, message?: string) => Promise<unknown>
}

export function SendInvoiceDialog({ invoice, onClose, onSend }: SendInvoiceDialogProps) {
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [sending, setSending] = useState(false)

  useEffect(() => {
    setEmail(invoice?.sentTo ?? '')
    setMessage('')
  }, [invoice])

  const handleSend = async () => {
    if (!invoice) return
    setSending(true)
    try {
      await onSend(invoice.id, email.trim(), message.trim() || undefined)
      onClose()
    } finally {
      setSending(false)
    }
  }

  return (
    <Dialog open={invoice !== null} onOpenChange={open => !open && onClose()}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Email {invoice?.number} to {invoice?.clientName}</DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          <div className="space-y-1.5">
            <Label>Client email</Label>
            <Input type="email" placeholder="billing@client.com" value={email} onChange={e => setEmail(e.target.value)} />
          </div>

          <div className="space-y-1.5">
            <Label>Message (optional)</Label>
            <Textarea
              rows={3}
              placeholder="Thanks for the work this month!"
              value={message}
              onChange={e => setMessage(e.target.value)}
            />
          </div>

          <p className="text-xs opacity-70">
            The email has a private link where your client can see the invoice, download the PDF and pay online.
          </p>

          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={onClose}>Cancel</Button>
            <Button onClick={handleSend} disabled={sending || !email.includes('@')} className="gap-2">
              <Send className="h-4 w-4" />
              {sending ? 'Sending...' : 'Send invoice'}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
