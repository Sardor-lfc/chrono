import React from 'react'
import CurrentPlan from './CurrentPlan'
import UsageStats from './UsageStats'
import AvailablePlans from './AvailablePlans'
import PaymentMethod from './PaymentMethod'
import BillingHistory from './BillingHistory'
import { BillingInfo, SubscriptionPlan } from '../../types'

interface ThemeColors {
  primary: string
  secondary: string
  background: string
  accent: string
}

interface BillingSettingsProps {
  billingInfo: BillingInfo
  subscriptionPlans: SubscriptionPlan[]
  onPlanChange: (planId: string) => void
  themeColors: ThemeColors
}


const BillingSettings: React.FC<BillingSettingsProps> = ({
  billingInfo,
  subscriptionPlans,
  onPlanChange,
  themeColors
}) => {
  return (
    <div className="space-y-6">
      {/* Current Plan Section */}
      <div className="space-y-4">
        <CurrentPlan billingInfo={billingInfo} themeColors={themeColors} />
        <UsageStats billingInfo={billingInfo} themeColors={themeColors} />
      </div>

      {/* Available Plans Section */}
      <AvailablePlans
        subscriptionPlans={subscriptionPlans}
        onPlanChange={onPlanChange}
        themeColors={themeColors}
      />

      {/* Payment Method Section */}
      <PaymentMethod
        billingInfo={billingInfo}
        themeColors={themeColors}
      />

      {/* Billing History Section */}
      <BillingHistory billingInfo={billingInfo} themeColors={themeColors} />
    </div>
  )
}

export default BillingSettings