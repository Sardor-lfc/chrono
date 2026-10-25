import jsPDF from 'jspdf'
import autoTable from 'jspdf-autotable'
import type { ClientInvoice } from '@/lib/api/invoices/invoicesApi'

const HEADER_FILL: [number, number, number] = [59, 130, 246]

function tableEndY(doc: jsPDF): number {
  return (doc as any).lastAutoTable.finalY
}

function money(value: number): string {
  return value.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
}

export function generateInvoicePdf(invoice: ClientInvoice) {
  const doc = new jsPDF()
  const pageWidth = doc.internal.pageSize.getWidth()
  let y = 20

  doc.setFontSize(22)
  doc.setFont('helvetica', 'bold')
  doc.text('INVOICE', 14, y)

  doc.setFontSize(11)
  doc.setFont('helvetica', 'normal')
  doc.text(invoice.number, pageWidth - 14, y, { align: 'right' })

  y += 12
  doc.setFontSize(10)
  doc.text(`Bill to: ${invoice.clientName}`, 14, y)
  doc.text(`Issued: ${invoice.issueDate}`, pageWidth - 14, y, { align: 'right' })

  y += 6
  doc.text(`Period: ${invoice.periodStart} to ${invoice.periodEnd}`, 14, y)
  if (invoice.dueDate) {
    doc.text(`Due: ${invoice.dueDate}`, pageWidth - 14, y, { align: 'right' })
  }

  y += 6
  doc.text(`Status: ${invoice.status.toUpperCase()}`, 14, y)

  y += 10
  autoTable(doc, {
    startY: y,
    head: [['Description', 'Hours', 'Rate', 'Amount']],
    body: invoice.lines.map(line => [
      line.description,
      line.kind === 'expense' ? '-' : line.hours.toFixed(2),
      line.kind === 'expense' ? '-' : money(line.rate),
      money(line.amount),
    ]),
    theme: 'striped',
    headStyles: { fillColor: HEADER_FILL },
    styles: { fontSize: 9 },
    columnStyles: {
      1: { halign: 'right' },
      2: { halign: 'right' },
      3: { halign: 'right' },
    },
    margin: { left: 14, right: 14 },
  })

  y = tableEndY(doc) + 10

  doc.setFontSize(11)
  doc.setFont('helvetica', 'bold')
  doc.text(`Total hours: ${invoice.totalHours.toFixed(2)}`, pageWidth - 14, y, { align: 'right' })
  y += 7
  doc.setFontSize(14)
  doc.text(`Total due: ${money(invoice.amount)}`, pageWidth - 14, y, { align: 'right' })

  if (invoice.notes) {
    y += 14
    doc.setFontSize(9)
    doc.setFont('helvetica', 'normal')
    doc.text(doc.splitTextToSize(invoice.notes, pageWidth - 28), 14, y)
  }

  doc.save(`${invoice.number}.pdf`)
}
