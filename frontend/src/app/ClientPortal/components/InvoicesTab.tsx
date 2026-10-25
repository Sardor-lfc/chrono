'use client'

import React, { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Clock, DollarSign, Download, MessageCircle, Plus, Send, CheckCircle, Ban, Trash2, Mail } from 'lucide-react'
import { useTheme } from '@/contexts/ThemeContext'
import { getTextColor, getSubtextColor, getBorderColor } from '@/app/Settings/utils/themeUtils'
import { getStatusColor, getStatusIcon } from '../utils/statusUtils'
import { generateInvoicePdf } from '../utils/invoicePdf'
import { useInvoices } from '../hooks/useInvoices'
import { GenerateInvoiceDialog } from './GenerateInvoiceDialog'
import { SendInvoiceDialog } from './SendInvoiceDialog'
import type { ClientInvoice } from '@/lib/api/invoices/invoicesApi'

interface InvoicesTabProps {
  clients: string[]
  onOpenCommentSystem: (type: 'invoice', id: string) => void
}

const InvoicesTab: React.FC<InvoicesTabProps> = ({ clients, onOpenCommentSystem }) => {
  const { themeColors } = useTheme()
  const textColor = getTextColor(themeColors.background)
  const subtextColor = getSubtextColor(themeColors.background)

  const {
    invoices, loading, preview, previewLoading,
    loadPreview, generate, setStatus, send, cancel, remove, defaults,
  } = useInvoices()

  const [dialogOpen, setDialogOpen] = useState(false)
  const [sendTarget, setSendTarget] = useState<ClientInvoice | null>(null)

  const StatusIcon = (status: string) => {
    const IconComponent = getStatusIcon(status)
    return <IconComponent className="h-4 w-4" />
  }

  const outstanding = invoices.filter(i => i.status === 'sent')
  const outstandingTotal = outstanding.reduce((sum, i) => sum + i.amount, 0)

  return (
    <div className="space-y-4 sm:space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <h2 className="text-xl sm:text-2xl font-bold" style={{ color: textColor }}>Invoices</h2>

        <div className="flex gap-2 flex-wrap items-center">
          <Badge
            variant="outline"
            className="gap-1"
            style={{ borderColor: themeColors.accent, color: themeColors.accent }}
          >
            <Clock className="h-4 w-4" />
            {outstanding.length} awaiting payment
          </Badge>
          <Badge
            variant="outline"
            className="gap-1"
            style={{ borderColor: themeColors.primary, color: themeColors.primary }}
          >
            <DollarSign className="h-4 w-4" />
            {outstandingTotal.toLocaleString()} outstanding
          </Badge>

          <Button size="sm" className="gap-1.5" onClick={() => setDialogOpen(true)}>
            <Plus className="h-4 w-4" />
            New invoice
          </Button>
        </div>
      </div>

      {loading && (
        <p className="text-sm" style={{ color: subtextColor }}>Loading invoices...</p>
      )}

      {!loading && invoices.length === 0 && (
        <Card
          className="shadow-sm"
          style={{
            backgroundColor: themeColors.background,
            border: `1px solid ${getBorderColor(themeColors.accent, '30')}`,
          }}
        >
          <CardContent className="py-10 text-center space-y-2">
            <p className="font-medium" style={{ color: textColor }}>No invoices yet</p>
            <p className="text-sm" style={{ color: subtextColor }}>
              Invoices are built from tracked hours that are marked billable and attached to a project.
            </p>
            <Button size="sm" className="gap-1.5 mt-2" onClick={() => setDialogOpen(true)}>
              <Plus className="h-4 w-4" />
              Create your first one
            </Button>
          </CardContent>
        </Card>
      )}

      <div className="space-y-4">
        {invoices.map((invoice) => (
          <Card
            key={invoice.id}
            className="shadow-lg"
            style={{
              backgroundColor: themeColors.background,
              border: `1px solid ${getBorderColor(themeColors.accent, '30')}`,
            }}
          >
            <CardHeader className="p-3 sm:p-6">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                <div>
                  <CardTitle className="text-base sm:text-lg" style={{ color: textColor }}>
                    {invoice.number}
                  </CardTitle>
                  <CardDescription className="text-xs sm:text-sm" style={{ color: subtextColor }}>
                    {invoice.clientName} &middot; {invoice.periodStart} to {invoice.periodEnd}
                    {invoice.dueDate && ` · due ${invoice.dueDate}`}
                  </CardDescription>
                  {invoice.sentTo && (
                    <p className="text-xs mt-1" style={{ color: subtextColor }}>
                      Emailed to {invoice.sentTo}
                      {invoice.paidAt && ` · paid online ${new Date(invoice.paidAt).toLocaleDateString()}`}
                    </p>
                  )}
                </div>
                <div className="flex sm:flex-col items-center sm:items-end gap-2 sm:gap-0">
                  <Badge className={`${getStatusColor(invoice.status)} border gap-1`}>
                    {StatusIcon(invoice.status)}
                    {invoice.status}
                  </Badge>
                  <p
                    className="text-lg sm:text-2xl font-bold sm:mt-1"
                    style={{ color: themeColors.primary }}
                  >
                    {invoice.amount.toLocaleString()}
                  </p>
                  <p className="text-xs" style={{ color: subtextColor }}>{invoice.totalHours}h</p>
                </div>
              </div>
            </CardHeader>

            <CardContent className="space-y-4 p-3 pt-0 sm:p-6 sm:pt-0">
              <div className="space-y-1.5 sm:space-y-2">
                {invoice.lines.map((line) => (
                  <div
                    key={line.id}
                    className="flex items-center justify-between p-2 sm:p-3 rounded"
                    style={{ backgroundColor: getBorderColor(themeColors.secondary, '10') }}
                  >
                    <div className="min-w-0 flex-1">
                      <p className="font-medium text-sm sm:text-base truncate" style={{ color: textColor }}>
                        {line.description}
                      </p>
                      <p className="text-xs sm:text-sm" style={{ color: subtextColor }}>
                        {line.kind === 'expense' ? 'Expense' : <>{line.hours}h &times; {line.rate}/hr</>}
                      </p>
                    </div>
                    <p className="font-bold text-sm sm:text-base ml-2 flex-shrink-0" style={{ color: textColor }}>
                      {line.amount.toLocaleString()}
                    </p>
                  </div>
                ))}
              </div>

              {invoice.notes && (
                <p className="text-xs sm:text-sm italic" style={{ color: subtextColor }}>{invoice.notes}</p>
              )}

              <div
                className="flex flex-wrap gap-2 pt-4"
                style={{ borderTop: `1px solid ${getBorderColor(themeColors.accent, '30')}` }}
              >
                <Button
                  variant="outline"
                  size="sm"
                  className="gap-1.5"
                  onClick={() => generateInvoicePdf(invoice)}
                  style={{ borderColor: themeColors.primary, color: themeColors.primary }}
                >
                  <Download className="h-4 w-4" />
                  <span className="hidden sm:inline">Download PDF</span>
                  <span className="sm:hidden">PDF</span>
                </Button>

                <Button
                  variant="outline"
                  size="sm"
                  className="gap-1.5"
                  onClick={() => onOpenCommentSystem('invoice', String(invoice.id))}
                  style={{ borderColor: themeColors.primary, color: themeColors.primary }}
                >
                  <MessageCircle className="h-4 w-4" />
                  Discuss
                </Button>

                {(invoice.status === 'draft' || invoice.status === 'sent') && (
                  <Button size="sm" className="gap-1.5" onClick={() => setSendTarget(invoice)}>
                    <Mail className="h-4 w-4" />
                    {invoice.sentTo ? 'Resend' : 'Email to client'}
                  </Button>
                )}

                {invoice.status === 'draft' && (
                  <Button variant="outline" size="sm" className="gap-1.5" onClick={() => setStatus(invoice.id, 'sent')}>
                    <Send className="h-4 w-4" />
                    Mark sent
                  </Button>
                )}

                {invoice.status === 'sent' && (
                  <Button size="sm" className="gap-1.5" onClick={() => setStatus(invoice.id, 'paid')}>
                    <CheckCircle className="h-4 w-4" />
                    Mark paid
                  </Button>
                )}

                {(invoice.status === 'draft' || invoice.status === 'sent') && (
                  <Button
                    variant="outline"
                    size="sm"
                    className="gap-1.5 text-red-600 border-red-200"
                    onClick={() => cancel(invoice.id)}
                    title="Releases the hours so they can be billed again"
                  >
                    <Ban className="h-4 w-4" />
                    Void
                  </Button>
                )}

                {(invoice.status === 'draft' || invoice.status === 'void') && (
                  <Button
                    variant="outline"
                    size="sm"
                    className="gap-1.5 text-red-600 border-red-200"
                    onClick={() => remove(invoice.id)}
                  >
                    <Trash2 className="h-4 w-4" />
                    Delete
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <GenerateInvoiceDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        clients={clients}
        defaults={defaults}
        preview={preview}
        previewLoading={previewLoading}
        onPreview={loadPreview}
        onGenerate={generate}
      />

      <SendInvoiceDialog invoice={sendTarget} onClose={() => setSendTarget(null)} onSend={send} />
    </div>
  )
}

export default InvoicesTab
