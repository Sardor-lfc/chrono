import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { 
  CreditCard, 
  Download, 
  Crown,
  Users,
  FolderKanban,
  HardDrive,
  Calendar,
  CheckCircle,
  AlertTriangle,
  Clock
} from 'lucide-react'
import { BillingInfo, SubscriptionPlan } from '../types'

interface BillingSettingsProps {
  billingInfo: BillingInfo
  subscriptionPlans: SubscriptionPlan[]
  onPlanChange: (planId: string) => void
  onUpdatePayment: () => void
}

const BillingSettings: React.FC<BillingSettingsProps> = ({ 
  billingInfo, 
  subscriptionPlans,
  onPlanChange,
  onUpdatePayment
}) => {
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

  const getUsagePercentage = (used: number, limit: number) => {
    if (limit === -1) return 0
    return Math.round((used / limit) * 100)
  }

  return (
    <div className="space-y-6">
      <Card className="shadow-lg border-0">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Crown className="h-5 w-5" />
            Current Plan
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-xl font-bold">{billingInfo.currentPlan.name}</h3>
              <p className="text-gray-600">
                ${billingInfo.currentPlan.price}/{billingInfo.currentPlan.period}
              </p>
              {billingInfo.currentPlan.renewalDate && (
                <p className="text-sm text-gray-500">
                  Renews on {formatDate(billingInfo.currentPlan.renewalDate)}
                </p>
              )}
            </div>
            
            <div className="text-right">
              <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                Current Plan
              </Badge>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <FolderKanban className="h-4 w-4 text-gray-600" />
                <span className="font-medium">Projects</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-2xl font-bold">
                  {billingInfo.usageStats.projectsUsed}
                </span>
                <span className="text-sm text-gray-500">
                  {billingInfo.usageStats.projectsLimit === -1 
                    ? 'Unlimited' 
                    : `/ ${billingInfo.usageStats.projectsLimit}`}
                </span>
              </div>
              {billingInfo.usageStats.projectsLimit !== -1 && (
                <Progress 
                  value={getUsagePercentage(billingInfo.usageStats.projectsUsed, billingInfo.usageStats.projectsLimit)} 
                  className="mt-2"
                />
              )}
            </div>
            
            <div className="p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <Users className="h-4 w-4 text-gray-600" />
                <span className="font-medium">Team Members</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-2xl font-bold">
                  {billingInfo.usageStats.teamMembersUsed}
                </span>
                <span className="text-sm text-gray-500">
                  / {billingInfo.usageStats.teamMembersLimit}
                </span>
              </div>
              <Progress 
                value={getUsagePercentage(billingInfo.usageStats.teamMembersUsed, billingInfo.usageStats.teamMembersLimit)} 
                className="mt-2"
              />
            </div>
            
            <div className="p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <HardDrive className="h-4 w-4 text-gray-600" />
                <span className="font-medium">Storage</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-2xl font-bold">
                  {billingInfo.usageStats.storageUsed}GB
                </span>
                <span className="text-sm text-gray-500">
                  / {billingInfo.usageStats.storageLimit}GB
                </span>
              </div>
              <Progress 
                value={getUsagePercentage(billingInfo.usageStats.storageUsed, billingInfo.usageStats.storageLimit)} 
                className="mt-2"
              />
            </div>
          </div>
        </CardContent>
      </Card>
      
      <Card className="shadow-lg border-0">
        <CardHeader>
          <CardTitle>Available Plans</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {subscriptionPlans.map((plan) => (
              <div
                key={plan.id}
                className={`p-6 rounded-lg border-2 transition-all ${
                  plan.isActive
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-200 hover:border-gray-300'
                } ${plan.isPopular ? 'ring-2 ring-blue-500 ring-offset-2' : ''}`}
              >
                <div className="text-center">
                  {plan.isPopular && (
                    <Badge className="mb-2 bg-blue-500 text-white">Most Popular</Badge>
                  )}
                  <h3 className="text-xl font-bold">{plan.name}</h3>
                  <div className="mt-2 mb-4">
                    <span className="text-3xl font-bold">${plan.price}</span>
                    <span className="text-gray-600">/{plan.period}</span>
                  </div>
                  
                  <ul className="space-y-2 text-sm text-gray-600 mb-6">
                    {plan.features.map((feature, index) => (
                      <li key={index} className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-green-500" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  
                  <Button
                    variant={plan.isActive ? "outline" : "default"}
                    className="w-full"
                    onClick={() => onPlanChange(plan.id)}
                    disabled={plan.isActive}
                  >
                    {plan.isActive ? 'Current Plan' : 'Select Plan'}
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
      
      <Card className="shadow-lg border-0">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CreditCard className="h-5 w-5" />
            Payment Method
          </CardTitle>
        </CardHeader>
        <CardContent>
          {billingInfo.paymentMethod ? (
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
            <div className="text-center p-6">
              <p className="text-gray-600 mb-4">No payment method on file</p>
              <Button onClick={onUpdatePayment}>Add Payment Method</Button>
            </div>
          )}
        </CardContent>
      </Card>
      
      <Card className="shadow-lg border-0">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="h-5 w-5" />
            Billing History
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
                      <span className="capitalize">{invoice.status}</span>
                    </div>
                  </Badge>
                  
                  <span className="font-bold">${invoice.amount.toFixed(2)}</span>
                  
                  {invoice.downloadUrl && (
                    <Button variant="outline" size="sm">
                      <Download className="h-4 w-4 mr-1" />
                      Download
                    </Button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default BillingSettings 