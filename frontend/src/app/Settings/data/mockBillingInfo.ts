import { BillingInfo, SubscriptionPlan } from '../types'

export const subscriptionPlans: SubscriptionPlan[] = [
  {
    id: 'starter',
    name: 'Starter',
    price: 0,
    period: 'monthly',
    features: [
      'Up to 3 projects',
      'Basic time tracking',
      'Simple reporting',
      'Mobile app access'
    ],
    isActive: false
  },
  {
    id: 'professional',
    name: 'Professional',
    price: 19,
    period: 'monthly',
    features: [
      'Unlimited projects',
      'Advanced time tracking',
      'Team collaboration',
      'Advanced reporting',
      'Integrations',
      'Priority support'
    ],
    isActive: true,
    isPopular: true,
    renewalDate: '2024-02-15'
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    price: 49,
    period: 'monthly',
    features: [
      'Everything in Professional',
      'Custom integrations',
      'Advanced security',
      'Dedicated support',
      'Custom branding',
      'API access'
    ],
    isActive: false
  }
]

export const mockBillingInfo: BillingInfo = {
  currentPlan: subscriptionPlans[1],
  usageStats: {
    projectsUsed: 12,
    projectsLimit: -1,
    teamMembersUsed: 8,
    teamMembersLimit: 25,
    storageUsed: 2.4,
    storageLimit: 10
  },
  invoiceHistory: [
    {
      id: 'inv-001',
      date: '2024-01-15',
      amount: 19.00,
      status: 'paid',
      description: 'Professional Plan - January 2024',
      downloadUrl: '/api/invoices/inv-001'
    },
    {
      id: 'inv-002',
      date: '2023-12-15',
      amount: 19.00,
      status: 'paid',
      description: 'Professional Plan - December 2023',
      downloadUrl: '/api/invoices/inv-002'
    },
    {
      id: 'inv-003',
      date: '2023-11-15',
      amount: 19.00,
      status: 'paid',
      description: 'Professional Plan - November 2023',
      downloadUrl: '/api/invoices/inv-003'
    }
  ],
  paymentMethod: {
    id: 'pm-001',
    type: 'card',
    last4: '4242',
    brand: 'Visa',
    expiryDate: '12/25'
  }
} 