'use client'

import { useState } from 'react'
import { CreditCard, Download } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { generateInvoicePdf } from '@/app/ClientPortal/utils/invoicePdf'
import { startPayment } from '@/lib/api/portal/portalApi'
import type { ClientInvoice } from '@/lib/api/invoices/invoicesApi'

interface PortalInvoiceCardProps {
  token: string
  invoice: ClientInvoice
  canPay: boolean
  highlighted: boolean
}

export default function PortalInvoiceCard({ token, invoice, canPay, highlighted }: PortalInvoiceCardProps) {
  const [redirecting, setRedirecting] = useState(false)

  const handlePay = async () => {
    setRedirecting(true)
    try {
      window.location.href = await startPayment(token, invoice.id)
    } catch {
      setRedirecting(false)
    }
  }

  return (
    <div
      id={`invoice-${invoice.id}`}
      className={`rounded-xl border bg-white p-4 sm:p-6 space-y-4 ${highlighted ? 'ring-2 ring-blue-500' : ''}`}
    >
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
        <div>
          <h3 className="text-lg font-semibold">{invoice.number}</h3>
          <p className="text-sm text-gray-500">
            {invoice.periodStart} to {invoice.periodEnd}
            {invoice.dueDate && ` · due ${invoice.dueDate}`}
          </p>
        </div>
        <div className="sm:text-right">
          <Badge variant={invoice.status === 'paid' ? 'default' : 'secondary'}>{invoice.status}</Badge>
          <p className="text-2xl font-bold mt-1">{invoice.amount.toLocaleString(undefined, { minimumFractionDigits: 2 })}</p>
        </div>
      </div>

      <div className="divide-y rounded-lg border">
        {invoice.lines.map(line => (
          <div key={line.id} className="flex items-center justify-between px-3 py-2 text-sm">
            <div className="min-w-0">
              <p className="font-medium truncate">{line.description}</p>
              <p className="text-xs text-gray-500">
                {line.kind === 'expense' ? 'Expense' : `${line.hours}h × ${line.rate}/hr`}
              </p>
            </div>
            <span className="font-medium ml-2">{line.amount.toLocaleString()}</span>
          </div>
        ))}
      </div>

      {invoice.notes && <p className="text-sm italic text-gray-500">{invoice.notes}</p>}

      <div className="flex flex-wrap gap-2">
        <Button variant="outline" size="sm" className="gap-1.5" onClick={() => generateInvoicePdf(invoice)}>
          <Download className="h-4 w-4" />
          Download PDF
        </Button>
        {invoice.status === 'sent' && canPay && (
          <Button size="sm" className="gap-1.5" onClick={handlePay} disabled={redirecting}>
            <CreditCard className="h-4 w-4" />
            {redirecting ? 'Opening checkout...' : 'Pay now'}
          </Button>
        )}
      </div>
    </div>
  )
}
