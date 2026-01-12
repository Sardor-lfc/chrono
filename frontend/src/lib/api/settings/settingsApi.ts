import { getSession } from "next-auth/react";
import type { NotificationSettings, BackupSettings, DataPrivacySettings, TeamSettings } from '@/types';

// Re-export from smaller API modules
export { billingApi } from './billingApi';
export { teamApi } from './teamApi';

async function getAuthHeaders() {
  const session = await getSession();
  if (!session?.accessToken) {
    throw new Error('No authentication token found');
  }
  return {
    'Authorization': `Bearer ${session.accessToken}`,
    'Content-Type': 'application/json',
  };
}

function transformNotificationData(data: any): NotificationSettings {
  return {
    emailNotifications: {
      projectUpdates: data.emailProjectUpdates ?? true,
      timeReminders: data.emailTimeReminders ?? true,
      teamInvitations: data.emailTeamInvitations ?? true,
      weeklyReports: data.emailWeeklyReports ?? false,
      security: data.emailSecurity ?? true,
    },
    pushNotifications: {
      timerAlerts: data.pushTimerAlerts ?? true,
      breakReminders: data.pushBreakReminders ?? true,
      taskDeadlines: data.pushTaskDeadlines ?? true,
      teamMessages: data.pushTeamMessages ?? false,
    },
    inAppNotifications: {
      mentions: data.inAppMentions ?? true,
      comments: data.inAppComments ?? true,
      approvals: data.inAppApprovals ?? true,
      milestones: data.inAppMilestones ?? true,
    },
    frequency: data.frequency ?? 'immediate',
  };
}

export const settingsApi = {
  // Notification Settings
  async getNotificationSettings(): Promise<NotificationSettings> {
    const headers = await getAuthHeaders();
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/settings/notifications`, {
      method: 'GET', headers,
    });
    if (!res.ok) throw new Error('Failed to fetch notification settings');
    return transformNotificationData(await res.json());
  },

  async updateNotificationSettings(settings: Partial<NotificationSettings>): Promise<void> {
    const headers = await getAuthHeaders();
    const body: any = {};

    if (settings.emailNotifications) {
      body.emailProjectUpdates = settings.emailNotifications.projectUpdates;
      body.emailTimeReminders = settings.emailNotifications.timeReminders;
      body.emailTeamInvitations = settings.emailNotifications.teamInvitations;
      body.emailWeeklyReports = settings.emailNotifications.weeklyReports;
      body.emailSecurity = settings.emailNotifications.security;
    }
    if (settings.pushNotifications) {
      body.pushTimerAlerts = settings.pushNotifications.timerAlerts;
      body.pushBreakReminders = settings.pushNotifications.breakReminders;
      body.pushTaskDeadlines = settings.pushNotifications.taskDeadlines;
      body.pushTeamMessages = settings.pushNotifications.teamMessages;
    }
    if (settings.inAppNotifications) {
      body.inAppMentions = settings.inAppNotifications.mentions;
      body.inAppComments = settings.inAppNotifications.comments;
      body.inAppApprovals = settings.inAppNotifications.approvals;
      body.inAppMilestones = settings.inAppNotifications.milestones;
    }
    if (settings.frequency) body.frequency = settings.frequency;

    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/settings/notifications`, {
      method: 'PUT', headers, body: JSON.stringify(body),
    });
    if (!res.ok) throw new Error('Failed to update notification settings');
  },

  // Backup Settings
  async getBackupSettings(): Promise<BackupSettings> {
    const headers = await getAuthHeaders();
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/settings/backup`, {
      method: 'GET', headers,
    });
    if (!res.ok) throw new Error('Failed to fetch backup settings');
    const data = await res.json();
    return {
      autoBackup: data.autoBackup ?? true,
      backupFrequency: data.backupFrequency ?? 'weekly',
      cloudSync: data.cloudSync ?? true,
      lastBackup: data.lastBackup,
      backupSize: data.backupSize ?? '0 MB',
      retentionPeriod: data.retentionPeriod ?? 90,
    };
  },

  async updateBackupSettings(settings: Partial<BackupSettings>): Promise<void> {
    const headers = await getAuthHeaders();
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/settings/backup`, {
      method: 'PUT', headers, body: JSON.stringify(settings),
    });
    if (!res.ok) throw new Error('Failed to update backup settings');
  },

  // Privacy Settings
  async getDataPrivacySettings(): Promise<DataPrivacySettings> {
    const headers = await getAuthHeaders();
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/settings/privacy`, {
      method: 'GET', headers,
    });
    if (!res.ok) throw new Error('Failed to fetch privacy settings');
    const data = await res.json();
    return {
      dataRetention: data.dataRetention ?? 365,
      autoDelete: data.autoDelete ?? false,
      analytics: data.analytics ?? true,
      crashReports: data.crashReports ?? true,
      usageData: data.usageData ?? true,
      marketingEmails: data.marketingEmails ?? false,
      dataDownloadAvailable: data.dataDownloadAvailable ?? true,
      lastBackup: data.lastBackup,
    };
  },

  async updateDataPrivacySettings(settings: Partial<DataPrivacySettings>): Promise<void> {
    const headers = await getAuthHeaders();
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/settings/privacy`, {
      method: 'PUT', headers, body: JSON.stringify(settings),
    });
    if (!res.ok) throw new Error('Failed to update privacy settings');
  },

  // Team Settings (permissions only, invitations in teamApi)
  async getTeamSettings(): Promise<Partial<TeamSettings>> {
    const headers = await getAuthHeaders();
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/settings/team`, {
      method: 'GET', headers,
    });
    if (!res.ok) throw new Error('Failed to fetch team settings');
    const data = await res.json();
    return {
      isAdmin: data.isAdmin ?? false,
      permissions: {
        addMembers: data.permAddMembers ?? false,
        removeMembers: data.permRemoveMembers ?? false,
        manageProjects: data.permManageProjects ?? false,
        viewReports: data.permViewReports ?? false,
        manageSettings: data.permManageSettings ?? false,
      },
    };
  },

  async updateTeamSettings(settings: Partial<TeamSettings>): Promise<void> {
    const headers = await getAuthHeaders();
    const body: any = { isAdmin: settings.isAdmin };
    if (settings.permissions) {
      body.permAddMembers = settings.permissions.addMembers;
      body.permRemoveMembers = settings.permissions.removeMembers;
      body.permManageProjects = settings.permissions.manageProjects;
      body.permViewReports = settings.permissions.viewReports;
      body.permManageSettings = settings.permissions.manageSettings;
    }
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/settings/team`, {
      method: 'PUT', headers, body: JSON.stringify(body),
    });
    if (!res.ok) throw new Error('Failed to update team settings');
  },

  // Delegated to smaller APIs for backward compatibility
  getTeamInvitations: () => import('./teamApi').then(m => m.teamApi.getInvitations()),
  createTeamInvitation: (email: string, role: string) => import('./teamApi').then(m => m.teamApi.createInvitation(email, role)),
  cancelTeamInvitation: (id: string) => import('./teamApi').then(m => m.teamApi.cancelInvitation(id)),
  getTeamSize: () => import('./teamApi').then(m => m.teamApi.getSize()),
  getSubscriptionPlans: () => import('./billingApi').then(m => m.billingApi.getPlans()),
  getCurrentSubscription: () => import('./billingApi').then(m => m.billingApi.getSubscription()),
  updateSubscription: (planId: string) => import('./billingApi').then(m => m.billingApi.updateSubscription(planId)),
  getUsageStats: () => import('./billingApi').then(m => m.billingApi.getUsage()),
  getInvoices: () => import('./billingApi').then(m => m.billingApi.getInvoices()),
};
