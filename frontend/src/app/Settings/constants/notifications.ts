// Available notification frequency options
export const NOTIFICATION_FREQUENCIES = [
  { value: 'immediate' as const, label: 'Immediate' },
  { value: 'daily' as const, label: 'Daily Digest' },
  { value: 'weekly' as const, label: 'Weekly Summary' },
  { value: 'never' as const, label: 'Never' }
] as const

// Default notification frequency for new users
export const DEFAULT_NOTIFICATION_FREQUENCY = 'immediate'
