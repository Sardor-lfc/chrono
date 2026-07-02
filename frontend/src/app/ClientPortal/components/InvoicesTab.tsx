import React from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Clock, DollarSign, Eye, Download, ThumbsUp, MessageCircle, CreditCard } from 'lucide-react'
import { Invoice } from '../types'
import { getStatusColor, getStatusIcon } from '../utils/statusUtils'
import { useTheme } from '@/contexts/ThemeContext'
import { getTextColor, getSubtextColor, getBorderColor } from '@/app/Settings/utils/themeUtils'

interface InvoicesTabProps {
  invoices: Invoice[]
  onOpenCommentSystem: (type: 'invoice', id: string) => void
}

const InvoicesTab: React.FC<InvoicesTabProps> = ({ invoices, onOpenCommentSystem }) => {
  const { themeColors } = useTheme()
  const textColor = getTextColor(themeColors.background)
  const subtextColor = getSubtextColor(themeColors.background)

  const StatusIcon = (status: string) => {
    const IconComponent = getStatusIcon(status)
    return <IconComponent className="h-4 w-4" />
  }

  return (
    <div className="space-y-4 sm:space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <h2 className="text-xl sm:text-2xl font-bold" style={{ color: textColor }}>Invoices</h2>
        <div className="flex gap-2 flex-wrap">
          <Badge
            variant="outline"
            className="gap-1"
            style={{ borderColor: themeColors.accent, color: themeColors.accent }}
          >
            <Clock className="h-4 w-4" />
            {invoices.filter(i => i.status === 'sent').length} pending
          </Badge>
          <Badge
            variant="outline"
            className="gap-1"
            style={{ borderColor: themeColors.primary, color: themeColors.primary }}
          >
            <DollarSign className="h-4 w-4" />
            ${invoices.reduce((sum, inv) => sum + inv.amount, 0).toLocaleString()}
          </Badge>
        </div>
      </div>

      <div className="space-y-4">
        {invoices.map((invoice) => (
          <Card
            key={invoice.id}
            className="shadow-lg"
            style={{
              backgroundColor: themeColors.background,
              border: `1px solid ${getBorderColor(themeColors.accent, '30')}`
            }}
          >
            <CardHeader className="p-3 sm:p-6">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                <div>
                  <CardTitle className="text-base sm:text-lg" style={{ color: textColor }}>
                    {invoice.number}
                  </CardTitle>
                  <CardDescription className="text-xs sm:text-sm" style={{ color: subtextColor }}>
                    {invoice.projectName} • Due {invoice.dueDate}
                  </CardDescription>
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
                    ${invoice.amount.toLocaleString()}
                  </p>
                </div>
              </div>
            </CardHeader>

            <CardContent className="space-y-4 p-3 pt-0 sm:p-6 sm:pt-0">
              <div>
                <h4 className="font-medium mb-2 sm:mb-3 text-sm sm:text-base" style={{ color: textColor }}>
                  Invoice Items
                </h4>
                <div className="space-y-1.5 sm:space-y-2">
                  {(invoice.items || []).map((item, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-2 sm:p-3 rounded"
                      style={{ backgroundColor: getBorderColor(themeColors.secondary, '10') }}
                    >
                      <div className="min-w-0 flex-1">
                        <p className="font-medium text-sm sm:text-base truncate" style={{ color: textColor }}>
                          {item.description}
                        </p>
                        <p className="text-xs sm:text-sm" style={{ color: subtextColor }}>
                          {item.hours}h × ${item.rate}/hr
                        </p>
                      </div>
                      <p className="font-bold text-sm sm:text-base ml-2 flex-shrink-0" style={{ color: textColor }}>
                        ${item.amount.toLocaleString()}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div
                className="flex flex-wrap gap-2 pt-4"
                style={{ borderTop: `1px solid ${getBorderColor(themeColors.accent, '30')}` }}
              >
                <Button
                  variant="outline"
                  size="sm"
                  className="gap-1.5"
                  style={{ borderColor: themeColors.primary, color: themeColors.primary }}
                >
                  <Eye className="h-4 w-4" />
                  <span className="hidden sm:inline">View Details</span>
                  <span className="sm:hidden">View</span>
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className="gap-1.5"
                  style={{ borderColor: themeColors.primary, color: themeColors.primary }}
                >
                  <Download className="h-4 w-4" />
                  <span className="hidden sm:inline">Download PDF</span>
                  <span className="sm:hidden">PDF</span>
                </Button>

                {invoice.status === 'sent' && (
                  <>
                    <Button
                      size="sm"
                      className="gap-1.5"
                      style={{
                        backgroundColor: themeColors.primary,
                        color: getTextColor(themeColors.primary)
                      }}
                    >
                      <ThumbsUp className="h-4 w-4" />
                      Approve
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      className="gap-1.5"
                      onClick={() => onOpenCommentSystem('invoice', invoice.id)}
                      style={{ borderColor: themeColors.primary, color: themeColors.primary }}
                    >
                      <MessageCircle className="h-4 w-4" />
                      Discuss
                    </Button>
                  </>
                )}

                {invoice.status === 'approved' && (
                  <Button
                    size="sm"
                    className="gap-1.5"
                    style={{
                      backgroundColor: themeColors.primary,
                      color: getTextColor(themeColors.primary)
                    }}
                  >
                    <CreditCard className="h-4 w-4" />
                    Pay Now
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}

export default InvoicesTab 