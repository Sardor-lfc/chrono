// Initial billing data without mock payment methods
import { BillingInfo, SubscriptionPlan } from '../types'

export const subscriptionPlans: SubscriptionPlan[] = [
  {
    id: 'starter',
    name: 'Starter',
    price: 9,
    period: 'monthly',
    features: [
      '5 Projects',
      '3 Team Members',
      '10GB Storage',
      'Basic Analytics',
      'Email Support'
    ],
    isActive: false,
    isPopular: false
  },
  {
    id: 'professional',
    name: 'Professional',
    price: 29,
    period: 'monthly',
    features: [
      'Unlimited Projects',
      '10 Team Members',
      '100GB Storage',
      'Advanced Analytics',
      'Priority Support',
      'API Access'
    ],
    isActive: true,
    renewalDate: '2024-09-15',
    isPopular: true
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    price: 99,
    period: 'monthly',
    features: [
      'Unlimited Projects',
      'Unlimited Team Members',
      '1TB Storage',
      'Custom Analytics',
      '24/7 Support',
      'API Access',
      'SSO Integration',
      'Custom Integrations'
    ],
    isActive: false,
    isPopular: false
  }
]

export const initialBillingInfo: BillingInfo = {
  currentPlan: subscriptionPlans.find(plan => plan.isActive) || subscriptionPlans[1],
  usageStats: {
    projectsUsed: 0, // Will be updated from API
    projectsLimit: -1, // Unlimited for professional plan
    teamMembersUsed: 0, // Will be updated from API
    teamMembersLimit: 10,
    storageUsed: 15,
    storageLimit: 100
  },
  invoiceHistory: [
    {
      id: 'inv_001',
      date: '2024-07-15',
      amount: 29.00,
      status: 'paid',
      description: 'Professional Plan - July 2024',
      downloadUrl: '/invoices/inv_001.pdf'
    },
    {
      id: 'inv_002',
      date: '2024-06-15',
      amount: 29.00,
      status: 'paid',
      description: 'Professional Plan - June 2024',
      downloadUrl: '/invoices/inv_002.pdf'
    },
    {
      id: 'inv_003',
      date: '2024-05-15',
      amount: 29.00,
      status: 'paid',
      description: 'Professional Plan - May 2024',
      downloadUrl: '/invoices/inv_003.pdf'
    }
  ]
}