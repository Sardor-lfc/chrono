import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
  Calendar,
  Download,
  CheckCircle,
  AlertTriangle,
  Clock
} from 'lucide-react'
import { BillingInfo } from '../../types'
import { useTranslation } from '@/app/Personalization/i18n/TranslationContext'

interface ThemeColors {
  primary: string
  secondary: string
  background: string
  accent: string
}

export interface BillingHistoryProps {
  billingInfo: BillingInfo
  themeColors?: ThemeColors
}

 
const BillingHistory: React.FC<BillingHistoryProps> = ({ billingInfo }) => {
  const { t } = useTranslation()

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'paid': return 'bg-green-100 text-green-800'
      case 'pending': return 'bg-yellow-100 text-yellow-800'
      case 'overdue': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'paid': return <CheckCircle className="h-3 w-3" />
      case 'pending': return <Clock className="h-3 w-3" />
      case 'overdue': return <AlertTriangle className="h-3 w-3" />
      default: return null
    }
  }

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'paid': return t.settings.billing.paid
      case 'pending': return t.settings.billing.pending
      case 'overdue': return t.settings.billing.overdue
      default: return status
    }
  }

  return (
    <Card className="shadow-lg border-0">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Calendar className="h-5 w-5" />
          {t.settings.billing.billingHistory}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {billingInfo.invoiceHistory.map((invoice) => (
            <div key={invoice.id} className="flex items-center justify-between p-4 border rounded-lg">
              <div>
                <p className="font-medium">{invoice.description}</p>
                <p className="text-sm text-gray-600">{formatDate(invoice.date)}</p>
              </div>

              <div className="flex items-center gap-3">
                <Badge
                  variant="outline"
                  className={`${getStatusColor(invoice.status)} border-0`}
                >
                  <div className="flex items-center gap-1">
                    {getStatusIcon(invoice.status)}
                    <span>{getStatusLabel(invoice.status)}</span>
                  </div>
                </Badge>

                <span className="font-bold">${invoice.amount.toFixed(2)}</span>

                {invoice.downloadUrl && (
                  <Button variant="outline" size="sm">
                    <Download className="h-4 w-4 mr-1" />
                    {t.settings.billing.download}
                  </Button>
                )}
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

export default BillingHistory