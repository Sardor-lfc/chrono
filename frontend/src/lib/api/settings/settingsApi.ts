import { getSession } from "next-auth/react";
import { NotificationSettings, BackupSettings, DataPrivacySettings, TeamSettings } from '@/app/Settings/types';

// Helper function to get auth headers
async function getAuthHeaders() {
  const session = await getSession();

  if (!session?.accessToken) {
    throw new Error('No authentication token found. Please login first.');
  }

  return {
    'Authorization': `Bearer ${session.accessToken}`,
    'Content-Type': 'application/json',
  };
}

// Transform backend notification data to frontend format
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

// Transform frontend notification data to backend format
function transformNotificationToBackend(settings: NotificationSettings): any {
  return {
    emailProjectUpdates: settings.emailNotifications.projectUpdates,
    emailTimeReminders: settings.emailNotifications.timeReminders,
    emailTeamInvitations: settings.emailNotifications.teamInvitations,
    emailWeeklyReports: settings.emailNotifications.weeklyReports,
    emailSecurity: settings.emailNotifications.security,
    pushTimerAlerts: settings.pushNotifications.timerAlerts,
    pushBreakReminders: settings.pushNotifications.breakReminders,
    pushTaskDeadlines: settings.pushNotifications.taskDeadlines,
    pushTeamMessages: settings.pushNotifications.teamMessages,
    inAppMentions: settings.inAppNotifications.mentions,
    inAppComments: settings.inAppNotifications.comments,
    inAppApprovals: settings.inAppNotifications.approvals,
    inAppMilestones: settings.inAppNotifications.milestones,
    frequency: settings.frequency,
  };
}

export const settingsApi = {
  // --- Notification Settings ---
  async getNotificationSettings(): Promise<NotificationSettings> {
    const headers = await getAuthHeaders();

    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/settings/notifications`, {
      method: 'GET',
      headers,
    });

    if (!response.ok) {
      if (response.status === 401) {
        throw new Error('Authentication expired. Please login again.');
      }
      throw new Error('Failed to fetch notification settings');
    }

    const data = await response.json();
    return transformNotificationData(data);
  },

  async updateNotificationSettings(settings: Partial<NotificationSettings>): Promise<void> {
    const headers = await getAuthHeaders();

    // Convert partial settings to backend format
    const backendData: any = {};

    if (settings.emailNotifications) {
      backendData.emailProjectUpdates = settings.emailNotifications.projectUpdates;
      backendData.emailTimeReminders = settings.emailNotifications.timeReminders;
      backendData.emailTeamInvitations = settings.emailNotifications.teamInvitations;
      backendData.emailWeeklyReports = settings.emailNotifications.weeklyReports;
      backendData.emailSecurity = settings.emailNotifications.security;
    }

    if (settings.pushNotifications) {
      backendData.pushTimerAlerts = settings.pushNotifications.timerAlerts;
      backendData.pushBreakReminders = settings.pushNotifications.breakReminders;
      backendData.pushTaskDeadlines = settings.pushNotifications.taskDeadlines;
      backendData.pushTeamMessages = settings.pushNotifications.teamMessages;
    }

    if (settings.inAppNotifications) {
      backendData.inAppMentions = settings.inAppNotifications.mentions;
      backendData.inAppComments = settings.inAppNotifications.comments;
      backendData.inAppApprovals = settings.inAppNotifications.approvals;
      backendData.inAppMilestones = settings.inAppNotifications.milestones;
    }

    if (settings.frequency) {
      backendData.frequency = settings.frequency;
    }

    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/settings/notifications`, {
      method: 'PUT',
      headers,
      body: JSON.stringify(backendData),
    });

    if (!response.ok) {
      if (response.status === 401) {
        throw new Error('Authentication expired. Please login again.');
      }
      const errorText = await response.text();
      throw new Error(errorText || 'Failed to update notification settings');
    }
  },

  // --- Backup Settings ---
  async getBackupSettings(): Promise<BackupSettings> {
    const headers = await getAuthHeaders();

    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/settings/backup`, {
      method: 'GET',
      headers,
    });

    if (!response.ok) {
      if (response.status === 401) {
        throw new Error('Authentication expired. Please login again.');
      }
      throw new Error('Failed to fetch backup settings');
    }

    const data = await response.json();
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

    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/settings/backup`, {
      method: 'PUT',
      headers,
      body: JSON.stringify(settings),
    });

    if (!response.ok) {
      if (response.status === 401) {
        throw new Error('Authentication expired. Please login again.');
      }
      const errorText = await response.text();
      throw new Error(errorText || 'Failed to update backup settings');
    }
  },

  // --- Data Privacy Settings ---
  async getDataPrivacySettings(): Promise<DataPrivacySettings> {
    const headers = await getAuthHeaders();

    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/settings/privacy`, {
      method: 'GET',
      headers,
    });

    if (!response.ok) {
      if (response.status === 401) {
        throw new Error('Authentication expired. Please login again.');
      }
      throw new Error('Failed to fetch privacy settings');
    }

    const data = await response.json();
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

    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/settings/privacy`, {
      method: 'PUT',
      headers,
      body: JSON.stringify(settings),
    });

    if (!response.ok) {
      if (response.status === 401) {
        throw new Error('Authentication expired. Please login again.');
      }
      const errorText = await response.text();
      throw new Error(errorText || 'Failed to update privacy settings');
    }
  },

  // --- Team Settings ---
  async getTeamSettings(): Promise<Partial<TeamSettings>> {
    const headers = await getAuthHeaders();

    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/settings/team`, {
      method: 'GET',
      headers,
    });

    if (!response.ok) {
      if (response.status === 401) {
        throw new Error('Authentication expired. Please login again.');
      }
      throw new Error('Failed to fetch team settings');
    }

    const data = await response.json();
    return {
      isAdmin: data.isAdmin ?? false,
      permissions: {
        addMembers: data.permAddMembers ?? false,
        removeMembers: data.permRemoveMembers ?? false,
        manageProjects: data.permManageProjects ?? false,
        viewReports: data.permViewReports ?? false,
        manageSettings: data.permManageSettings ?? false,
      },
      // teamSize and invitations are not persisted in these settings
      // they should come from actual team data
    };
  },

  async updateTeamSettings(settings: Partial<TeamSettings>): Promise<void> {
    const headers = await getAuthHeaders();

    const backendData: any = {
      isAdmin: settings.isAdmin,
    };

    if (settings.permissions) {
      backendData.permAddMembers = settings.permissions.addMembers;
      backendData.permRemoveMembers = settings.permissions.removeMembers;
      backendData.permManageProjects = settings.permissions.manageProjects;
      backendData.permViewReports = settings.permissions.viewReports;
      backendData.permManageSettings = settings.permissions.manageSettings;
    }

    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/settings/team`, {
      method: 'PUT',
      headers,
      body: JSON.stringify(backendData),
    });

    if (!response.ok) {
      if (response.status === 401) {
        throw new Error('Authentication expired. Please login again.');
      }
      const errorText = await response.text();
      throw new Error(errorText || 'Failed to update team settings');
    }
  },
};
