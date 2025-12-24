// Settings types - re-exported from shared types
// kept here for backward compatibility, new code should import from @/types

export type {
  UserProfile,
  UserSession as Session,
} from '@/types/user';

export type {
  SecuritySettings,
  TimeTrackingPreferences,
  DataPrivacySettings,
  SubscriptionPlan,
  BillingInfo,
  BackupSettings,
  AppearanceSettings,
} from '@/types/settings';

export type { NotificationSettings } from '@/types/notification';

export type { Invoice } from '@/types/client';

export type { TeamSettings, TeamInvitation } from '@/types/team'; 