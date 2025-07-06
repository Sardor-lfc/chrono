import React from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Clock, DollarSign, Eye, Download, ThumbsUp, MessageCircle, CreditCard } from 'lucide-react'
import { Invoice } from '../types'
import { getStatusColor, getStatusIcon } from '../utils/statusUtils'

interface InvoicesTabProps {
  invoices: Invoice[]
  onOpenCommentSystem: (type: 'invoice', id: string) => void
}

const InvoicesTab: React.FC<InvoicesTabProps> = ({ invoices, onOpenCommentSystem }) => {
  const StatusIcon = (status: string) => {
    const IconComponent = getStatusIcon(status)
    return <IconComponent className="h-4 w-4" />
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Invoices</h2>
        <div className="flex gap-2">
          <Badge variant="outline" className="gap-1">
            <Clock className="h-4 w-4" />
            {invoices.filter(i => i.status === 'sent').length} pending approval
          </Badge>
          <Badge variant="outline" className="gap-1">
            <DollarSign className="h-4 w-4" />
            ${invoices.reduce((sum, inv) => sum + inv.amount, 0).toLocaleString()} total
          </Badge>
        </div>
      </div>

      <div className="space-y-4">
        {invoices.map((invoice) => (
          <Card key={invoice.id} className="shadow-lg border-0">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-lg">{invoice.number}</CardTitle>
                  <CardDescription>
                    {invoice.projectName} • Due {invoice.dueDate}
                  </CardDescription>
                </div>
                <div className="text-right">
                  <Badge className={`${getStatusColor(invoice.status)} border gap-1 mb-2`}>
                    {StatusIcon(invoice.status)}
                    {invoice.status}
                  </Badge>
                  <p className="text-2xl font-bold">${invoice.amount.toLocaleString()}</p>
                </div>
              </div>
            </CardHeader>

            <CardContent className="space-y-4">
              {/* Invoice Items */}
              <div>
                <h4 className="font-medium mb-3">Invoice Items</h4>
                <div className="space-y-2">
                  {invoice.items.map((item, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded">
                      <div>
                        <p className="font-medium">{item.description}</p>
                        <p className="text-sm text-gray-600">
                          {item.hours} hours × ${item.rate}/hr
                        </p>
                      </div>
                      <p className="font-bold">${item.amount.toLocaleString()}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-2 pt-4 border-t">
                <Button variant="outline" className="gap-2">
                  <Eye className="h-4 w-4" />
                  View Details
                </Button>
                <Button variant="outline" className="gap-2">
                  <Download className="h-4 w-4" />
                  Download PDF
                </Button>
                
                {invoice.status === 'sent' && (
                  <>
                    <Button className="gap-2">
                      <ThumbsUp className="h-4 w-4" />
                      Approve
                    </Button>
                    <Button variant="outline" className="gap-2" onClick={() => onOpenCommentSystem('invoice', invoice.id)}>
                      <MessageCircle className="h-4 w-4" />
                      Discuss
                    </Button>
                  </>
                )}
                
                {invoice.status === 'approved' && (
                  <Button className="gap-2">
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