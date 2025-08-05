import React from 'react'
import CurrentPlan from './CurrentPlan'
import UsageStats from './UsageStats'
import AvailablePlans from './AvailablePlans'
import PaymentMethod from './PaymentMethod'
import BillingHistory from './BillingHistory'
import { BillingInfo, SubscriptionPlan } from '../../types'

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
  return (
    <div className="space-y-6">
      {/* Current Plan Section */}
      <div className="space-y-4">
        <CurrentPlan billingInfo={billingInfo} />
        <UsageStats billingInfo={billingInfo} />
      </div>
      
      {/* Available Plans Section */}
      <AvailablePlans 
        subscriptionPlans={subscriptionPlans}
        onPlanChange={onPlanChange}
      />
      
      {/* Payment Method Section */}
      <PaymentMethod 
        billingInfo={billingInfo}
        onUpdatePayment={onUpdatePayment}
      />
      
      {/* Billing History Section */}
      <BillingHistory billingInfo={billingInfo} />
    </div>
  )
}

export default BillingSettings