import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { CreditCard, Plus } from 'lucide-react'
import { BillingInfo } from '../../types'

interface PaymentMethodProps {
  billingInfo: BillingInfo
  onUpdatePayment: () => void
}

 
const PaymentMethod: React.FC<PaymentMethodProps> = ({ 
  billingInfo, 
  onUpdatePayment 
}) => {
  return (
    <Card className="shadow-lg border-0">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <CreditCard className="h-5 w-5" />
            Payment Method
          </CardTitle>
          <Button variant="outline" size="sm" onClick={onUpdatePayment}>
            <Plus className="h-4 w-4 mr-2" />
            Add Card
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        {billingInfo.paymentMethod ? (
          // Display existing payment method
          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-white rounded-lg">
                <CreditCard className="h-5 w-5 text-gray-600" />
              </div>
              <div>
                <p className="font-medium">
                  {billingInfo.paymentMethod.brand} •••• {billingInfo.paymentMethod.last4}
                </p>
                <p className="text-sm text-gray-600">
                  Expires {billingInfo.paymentMethod.expiryDate}
                </p>
              </div>
            </div>
            <Button variant="outline" onClick={onUpdatePayment}>
              Update
            </Button>
          </div>
        ) : (
          // Display when no payment method exists
          <div className="text-center p-6">
            <p className="text-gray-600 mb-4">No payment method on file</p>
            <Button onClick={onUpdatePayment}>Add Payment Method</Button>
          </div>
        )}
      </CardContent>
    </Card>
  )
}

export default PaymentMethod