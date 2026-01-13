// MAIN API EXPORTS
// This file exports all API functions from different modules
// Use this for easy imports: import { fetchClients, fetchProjects } from '@/lib/api';

// CLIENTS PAGE APIs
export {
  fetchClients,
  createClient,
  updateClient,
  deleteClient
} from './clients/clientsApi';

// PROJECTS PAGE APIs
export {
  fetchProjects,
  createProject,
  updateProject,
  deleteProject,
  getProjectById
} from './projects/projectsApi';

// TEAM DASHBOARD APIs
export {
  fetchTeamMembers,
  createTeamMember,
  updateTeamMember,
  deleteTeamMember
} from './team/teamApi';

// ANALYTICS PAGE APIs
export {
  fetchActivities,
  createActivity,
  fetchTimeCategories,
  getDailyActivitySummary
} from './analytics/analyticsApi';

export {
  fetchCalendarData,
  fetchActivities as fetchCalendarActivities,
  fetchClients as fetchCalendarClients,
  fetchProjects as fetchCalendarProjects,
  fetchTasks as fetchCalendarTasks,
  fetchSessions as fetchCalendarSessions,
  createActivity as createCalendarActivity,
  createClientEntry as createCalendarClientEntry,
  createProjectEntry as createCalendarProjectEntry,
  createTaskEntry as createCalendarTaskEntry,
  createSession as createCalendarSession
} from './calendar/calendarApi';

// GAMIFICATION APIs
export {
  fetchUserStats,
  fetchAchievements,
  fetchChallenges,
  fetchLeaderboard,
} from './gamification/gamificationApi';

// AUTHENTICATION APIs
export {
  fetchWithAuth,
  checkAuth,
  getUserSession,
  logoutUser
} from './auth/authApi';

// SHARED TYPES
export type {
  ClientEntryDTO,
  TeamMemberDTO,
  ProjectEntryDTO,
  ActivityDTO,
  TimeCategoryDTO,
  TaskEntryDTO,
  SessionWithToken
} from './shared/types';

// TOAST NOTIFICATIONS

export {
  showApiError,
  showApiSuccess,
  showApiLoading,
  dismissToast
} from './apiToast';

// Re-export types from fetchWithRetry
export type {
  ApiError,
  ApiErrorData,
  FieldError,
  RetryConfig
} from './fetchWithRetry';

// Re-export fetch helpers for direct use
export {
  fetchWithRetry,
  fetchGet,
  fetchPost,
  fetchPut,
  fetchPatch,
  fetchDelete
} from './fetchWithRetry';

// ATTACHMENTS APIs
export {
  uploadAttachment,
  getAttachment,
  getProjectAttachments,
  getTaskAttachments,
  deleteAttachment,
  getDownloadUrl,
  formatFileSize,
  getFileIcon
} from './attachments/attachmentsApi';

// MESSAGING APIs
export {
  fetchConversations,
  createConversation,
  getConversation,
  deleteConversation,
  sendMessage,
  markConversationAsRead,
  getUnreadCount,
  fetchAvailableUsers
} from './messaging/messagingApi';

