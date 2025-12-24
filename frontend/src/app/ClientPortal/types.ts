// ClientPortal types - re-exported from shared types
// kept here for backward compatibility, new code should import from @/types

export type { ClientPortalProject as Project } from '@/types/project';

export type { Timesheet, Invoice } from '@/types/client';

export type { CommentContext } from '@/types/messaging';

// Client portal specific tab type
export type TabType = 'projects' | 'timesheets' | 'milestones' | 'invoices' | 'client-active' | 'client-archived'; 