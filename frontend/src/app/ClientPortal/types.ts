
// Kept as a local shim so existing imports keep working.

export type { ClientPortalProject as Project } from '@/types/project';

export type { Timesheet, Invoice } from '@/types/client';

export type { CommentContext } from '@/types/messaging';

export type TabType = 'projects' | 'timesheets' | 'milestones' | 'invoices' | 'expenses' | 'client-active' | 'client-archived';
