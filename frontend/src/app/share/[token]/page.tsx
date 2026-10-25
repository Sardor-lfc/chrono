'use client'

import { Suspense, useEffect, useState } from 'react'
import { useParams, useSearchParams } from 'next/navigation'
import { CheckCircle2 } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { fetchPortal, type PortalData, type PortalTimesheet } from '@/lib/api/portal/portalApi'
import PortalInvoiceCard from './components/PortalInvoiceCard'
import PortalTimesheetCard from './components/PortalTimesheetCard'
import PortalMilestones from './components/PortalMilestones'

const NAME_KEY = 'chrono-portal-name'

function readName() {
  try {
    return localStorage.getItem(NAME_KEY) ?? ''
  } catch {
    return ''
  }
}

function SharedPortal() {
  const token = useParams<{ token: string }>()?.token ?? ''
  const searchParams = useSearchParams()
  const paidId = searchParams?.get('paid')
  const focusInvoice = Number(searchParams?.get('invoice') ?? paidId)

  const [data, setData] = useState<PortalData | null>(null)
  const [failed, setFailed] = useState(false)
  const [name, setName] = useState('')

  useEffect(() => {
    setName(readName())
    fetchPortal(token).then(setData).catch(() => setFailed(true))

    if (!paidId) return
    const timer = setTimeout(() => fetchPortal(token).then(setData).catch(() => {}), 5000)
    return () => clearTimeout(timer)
  }, [token, paidId])

  useEffect(() => {
    if (data && focusInvoice) {
      document.getElementById(`invoice-${focusInvoice}`)?.scrollIntoView({ behavior: 'smooth' })
    }
  }, [data, focusInvoice])

  const saveName = (value: string) => {
    setName(value)
    try {
      localStorage.setItem(NAME_KEY, value)
    } catch {}
  }

  const replaceTimesheet = (updated: PortalTimesheet) => {
    setData(prev => prev && {
      ...prev,
      timesheets: prev.timesheets.map(ts => (ts.id === updated.id ? updated : ts)),
    })
  }

  if (failed) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4 text-center">
        <div>
          <h1 className="text-xl font-semibold">This link doesn&apos;t work anymore</h1>
          <p className="text-gray-500 mt-2">Ask the person who sent it for a new one.</p>
        </div>
      </div>
    )
  }

  if (!data) {
    return <div className="min-h-screen flex items-center justify-center bg-gray-50 text-gray-500">Loading...</div>
  }

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <div className="max-w-3xl mx-auto px-4 py-8 space-y-8">
        <header>
          <p className="text-sm text-gray-500">Client portal from {data.from}</p>
          <h1 className="text-2xl sm:text-3xl font-bold">{data.clientName}</h1>
        </header>

        {paidId && (
          <div className="flex gap-2 rounded-xl border border-green-200 bg-green-50 p-4 text-green-800">
            <CheckCircle2 className="h-5 w-5 flex-shrink-0" />
            <p className="text-sm">Thanks, your payment went through. The invoice will show as paid in a minute.</p>
          </div>
        )}

        <section className="space-y-3">
          <h2 className="text-lg font-semibold">Invoices</h2>
          {data.invoices.length === 0 && <p className="text-sm text-gray-500">No invoices yet.</p>}
          {data.invoices.map(invoice => (
            <PortalInvoiceCard
              key={invoice.id}
              token={token}
              invoice={invoice}
              canPay={data.paymentsEnabled}
              highlighted={invoice.id === focusInvoice}
            />
          ))}
        </section>

        <section className="space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
            <h2 className="text-lg font-semibold">Timesheets</h2>
            <Input
              className="sm:w-60 bg-white"
              placeholder="Your name, shown on comments"
              value={name}
              onChange={e => saveName(e.target.value)}
            />
          </div>
          {data.timesheets.length === 0 && <p className="text-sm text-gray-500">No timesheets yet.</p>}
          {data.timesheets.map(ts => (
            <PortalTimesheetCard key={ts.id} token={token} timesheet={ts} authorName={name} onChange={replaceTimesheet} />
          ))}
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-semibold">Milestones</h2>
          <PortalMilestones milestones={data.milestones} />
        </section>
      </div>
    </div>
  )
}

export default function SharedPortalPage() {
  return (
    <Suspense fallback={null}>
      <SharedPortal />
    </Suspense>
  )
}
