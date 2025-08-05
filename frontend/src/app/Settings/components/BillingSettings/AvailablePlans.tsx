import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { CheckCircle } from 'lucide-react'
import { SubscriptionPlan } from '../../types'

interface AvailablePlansProps {
  subscriptionPlans: SubscriptionPlan[]
  onPlanChange: (planId: string) => void
}

/**
 * AvailablePlans Component
 * 
 * This component displays all available subscription plans that users can choose from.
 * It shows:
 * - Plan name, price, and billing period
 * - List of features included in each plan
 * - "Most Popular" badge for recommended plans
 * - Select/Current Plan buttons
 * 
 * Used by: BillingSettings main component
 */
const AvailablePlans: React.FC<AvailablePlansProps> = ({ 
  subscriptionPlans, 
  onPlanChange 
}) => {
  return (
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
                {/* Popular Badge */}
                {plan.isPopular && (
                  <Badge className="mb-2 bg-blue-500 text-white">Most Popular</Badge>
                )}
                
                {/* Plan Name and Price */}
                <h3 className="text-xl font-bold">{plan.name}</h3>
                <div className="mt-2 mb-4">
                  <span className="text-3xl font-bold">${plan.price}</span>
                  <span className="text-gray-600">/{plan.period}</span>
                </div>
                
                {/* Features List */}
                <ul className="space-y-2 text-sm text-gray-600 mb-6">
                  {plan.features.map((feature, index) => (
                    <li key={index} className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      {feature}
                    </li>
                  ))}
                </ul>
                
                {/* Action Button */}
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
  )
}

export default AvailablePlans